"use client"

import * as React from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { fetchSensorData, getAQICategory, type SensorData } from "@/lib/api"
import { MapPin } from "lucide-react"
import "leaflet/dist/leaflet.css"
import { cn } from "@/lib/utils"


let L: any = null

export default function MapViewPage() {
  const [sensorData, setSensorData] = React.useState<SensorData[]>([])
  const [selectedSensor, setSelectedSensor] = React.useState<SensorData | null>(null)
  const [loading, setLoading] = React.useState(true)

  const mapRef = React.useRef<HTMLDivElement>(null)
  const mapInstanceRef = React.useRef<any>(null)
  const markersRef = React.useRef<any[]>([])




  // Load Leaflet dynamically
  React.useEffect(() => {
    const loadLeaflet = async () => {
      const leafletModule = await import("leaflet")
      L = leafletModule
    }
    loadLeaflet()
  }, [])

  // Fetch sensor data
  const loadData = React.useCallback(async () => {
    try {
      const sensors = await fetchSensorData()
      setSensorData(sensors)
    } catch (error) {
      console.error("Error fetching sensor data:", error)
    } finally {
      setLoading(false)
    }
  }, [])

  React.useEffect(() => {
    loadData()
    const interval = setInterval(loadData, 30000)
    return () => clearInterval(interval)
  }, [loadData])

  // Initialize map when data is loaded
  React.useEffect(() => {
    if (!mapRef.current || !L || sensorData.length === 0) return

    // Prevent multiple initializations
    if (!mapInstanceRef.current) {
      mapInstanceRef.current = L.map(mapRef.current).setView([19.076, 72.8777], 11)

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; OpenStreetMap contributors',
      }).addTo(mapInstanceRef.current)
    }

    // Clear old markers
    markersRef.current.forEach((marker) => marker.remove())
    markersRef.current = []

    sensorData.forEach((sensor) => {
      if (sensor.thingAttributes) {
        sensor.lat = parseFloat(sensor.thingAttributes.latitude.toString());
        sensor.lng = parseFloat(sensor.thingAttributes.longitude.toString());
      }
    });

    sensorData.forEach((sensor) => {
      const category = getAQICategory(sensor.aqi);
      const colors = {
        success: "green",
        warning: "orange",
        danger: "red",
      };
      const color = colors[category.color as keyof typeof colors] || "green";

      // ✅ Use L.circle and correct coordinates
      const marker = L.circle([sensor.lat, sensor.lng], {
        radius: 80, // meters
        color,
        fillColor: color,
        fillOpacity: 0.5,
      }).addTo(mapInstanceRef.current);

      marker.bindPopup(`
        <b>${sensor.deviceName}</b><br/>
        📍 ${sensor.location}<br/>
        AQI: ${sensor.aqi}<br/>
        PM2.5: ${sensor.pm2_5} µg/m³<br/>
      `);

      marker.on("click", () => setSelectedSensor(sensor));
      markersRef.current.push(marker);
    });
  }, [sensorData])

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex h-[50vh] items-center justify-center">
          <div className="text-center">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto mb-4" />
            <p className="text-muted-foreground">Loading map data...</p>
          </div>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-balance">Map View</h1>
          <p className="text-muted-foreground">Device locations with real-time air quality status</p>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Sensor Locations</CardTitle>
              <CardDescription>Click markers for detailed view</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="relative h-[600px] rounded-lg border overflow-hidden bg-muted/20">
                <div ref={mapRef} className="w-full h-full" />
              </div>
            </CardContent>
          </Card>

          {/* Device Details */}
          <Card>
            <CardHeader>
              <CardTitle>Device Details</CardTitle>
              <CardDescription>
                {selectedSensor ? "Live sensor readings" : "Select a device on the map"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {selectedSensor ? (
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-lg">{selectedSensor.deviceName}</h3>
                    <p className="text-sm text-muted-foreground">{selectedSensor.location}</p>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between rounded-lg border border-border p-3">
                      <span className="text-sm font-medium">AQI</span>
                      <div className="text-right">
                        <div className="font-bold">{selectedSensor.aqi}</div>
                        <div
                          className={cn(
                            "text-xs font-medium",
                            getAQICategory(selectedSensor.aqi).color === "success" && "text-success",
                            getAQICategory(selectedSensor.aqi).color === "warning" && "text-warning",
                            getAQICategory(selectedSensor.aqi).color === "danger" && "text-danger",
                          )}
                        >
                          {getAQICategory(selectedSensor.aqi).label}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between rounded-lg border border-border p-3">
                      <span className="text-sm font-medium">PM2.5</span>
                      <div className="text-right">{selectedSensor.pm2_5}</div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex h-[400px] items-center justify-center text-center">
                  <div>
                    <MapPin className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">Click on a device marker to view details</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
