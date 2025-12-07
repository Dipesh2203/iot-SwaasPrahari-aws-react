import axios from "axios"

export interface SensorData {
  id: string
  deviceName: string
  location?: string
  lat?: number
  lng?: number
  aqi: number
  pm2_5: number
  temperature: number
  humidity: number
  co2: number
  timestamp: string
  thingAttributes: {
      latitude: number
      longitude: number
    }
}

// Example IoT attributes for location/lat/lng
const DEVICE_ATTRIBUTES: Record<string, { location: string; lat: number; lng: number }> = {
  iot_device: { location: "Connaught Place, Delhi", lat: 28.6139, lng: 77.209 },
  // add other devices if needed
}
export async function fetchSensorData(): Promise<SensorData[]> {
  try {
    const { data } = await axios.get(`${BASE_URL}/data`);
    console.log("Full API response:", data);  // 👈 ADD THIS LINE

    // Parse the body if it's a stringified JSON array
    // const liveSensors = typeof data.body === "string" ? JSON.parse(data.body) : data.body || [];
    const liveSensors = Array.isArray(data) ? data : JSON.parse(data.body || "[]")
    const sensors: SensorData[] = liveSensors.map((d: any) => {
      const attr = d.device_attributes || { lat: 0, lng: 0 };

      return {
        id: d.deviceId,
        deviceName: d.deviceId,
        location: "",
        lat: parseFloat(attr.latitude),
        lng: parseFloat(attr.longitude),
        aqi: d.avg_aqi,
        pm2_5: d.avg_pm2_5,
        temperature: d.avg_temperature,
        humidity: d.avg_humidity,
        co2: d.avg_co2,
        timestamp: new Date(d.timestamp * 1000).toISOString(),
        thingAttributes: {
          latitude: parseFloat(attr.latitude),
          longitude: parseFloat(attr.longitude),
        },
      };
    });

    console.log("Mapped sensors:", sensors);
    return sensors;
  } catch (error) {
    console.error("Error fetching sensor data:", error);
    return [];
  }
}



export function getAQICategory(aqi: number): { label: string; color: string } {
  if (aqi <= 50) return { label: "Good", color: "success" }
  if (aqi <= 100) return { label: "Moderate", color: "warning" }
  if (aqi <= 150) return { label: "Unhealthy for Sensitive", color: "warning" }
  if (aqi <= 200) return { label: "Unhealthy", color: "danger" }
  if (aqi <= 300) return { label: "Very Unhealthy", color: "danger" }
  return { label: "Hazardous", color: "danger" }
}

