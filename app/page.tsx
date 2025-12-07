"use client"

import * as React from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { fetchSensorData, getAQICategory, type SensorData} from "@/lib/api"
import { Activity, Droplets, Gauge, Thermometer, Wind } from "lucide-react"
import { Line, LineChart, Bar, BarChart, XAxis, YAxis, CartesianGrid, Legend, ResponsiveContainer } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { cn } from "@/lib/utils"

export default function Dashboard() {
  const [sensorData, setSensorData] = React.useState<any[]>([])
  const [selectedSensorId, setSelectedSensorId] = React.useState<string>("")
  const [loading, setLoading] = React.useState<boolean>(true)
  const [selectedDate, setSelectedDate] = React.useState<string>("")
  // Extract unique sensors and dates
  const uniqueSensors = [...new Map(sensorData.map(s => [s.id, s])).values()]
  const uniqueDates = [...new Set(sensorData.map(s => 
  new Date(s.timestamp).toISOString().split("T")[0]
  ))]



  // Load data once on mount
  const loadData = React.useCallback(async () => {
    try {
      const [sensors] = await Promise.all([fetchSensorData()])
      setSensorData(sensors)
    } catch (error) {
      console.error("Error loading data:", error)
    } finally {
      setLoading(false)
    }
  }, [])

  React.useEffect(() => {
    loadData()
  }, [loadData])

  const filteredData = sensorData.filter(
  (s) =>
    (!selectedSensorId || s.id === selectedSensorId) &&
    (!selectedDate ||
      new Date(s.timestamp).toISOString().split("T")[0] === selectedDate)
)

  // Find selected sensor
  // const selectedSensor = React.useMemo(() => {
  //   return sensorData.find(sensor => sensor.id === selectedSensorId)
  // }, [selectedSensorId, sensorData])

  const selectedSensor = React.useMemo(() => {
  return sensorData.filter(
    (s) =>
      (!selectedSensorId || s.id === selectedSensorId) &&
      (!selectedDate ||
        new Date(s.timestamp).toISOString().split("T")[0] === selectedDate)
  )
}, [selectedSensorId, selectedDate, sensorData])

  if (loading) {
    return <div style={{ textAlign: "center", padding: "2rem" }}>Loading...</div>
  }

  // const aqiCategory = selectedSensor ? getAQICategory(selectedSensor[0].aqi) : null
  const aqiCategory = selectedSensor?.[0]
  ? getAQICategory(selectedSensor[0].avg_aqi)
  : null;


  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-balance">Air Quality Dashboard</h1>
          <p className="text-muted-foreground">Real-time monitoring of environmental parameters</p>
        </div>

      {/* Dropdown */}
      {/* <div style={{ margin: "1.5rem 0", textAlign: "center" }}>
        <label htmlFor="sensorSelect" style={{ marginRight: "1rem", fontWeight: "bold" }}>
          Select Sensor:
        </label>
        <select
          id="sensorSelect"
          value={selectedSensorId}
          onChange={(e) => setSelectedSensorId(e.target.value)}
          style={{
            padding: "0.5rem 1rem",
            borderRadius: "8px",
            border: "1px solid #ccc",
            fontSize: "1rem",
          }}
        >
          <option value="">-- Choose a Sensor --</option>
          {sensorData.map((sensor) => (
            <option key={sensor.id} value={sensor.id}>
              {sensor.id}
            </option>
          ))}
        </select>
      </div> */}

    {/* <select
      id="sensorSelect"
      value={selectedSensorId}
      onChange={(e) => setSelectedSensorId(e.target.value)}
      style={{
        padding: "0.5rem 1rem",
        borderRadius: "8px",
        border: "1px solid #ccc",
        fontSize: "1rem",
      }}
    >
      <option value="">-- Choose a Sensor & Date --</option>

    </select> */}

<span className="h-4 w-4 text-muted-foreground">
<select id="sensorSelector"  onChange={(e) => setSelectedSensorId(e.target.value)} >
  <option value="" >Select Sensor</option>
  {uniqueSensors.map(sensor => (
    <option key={sensor.id} value={sensor.id}>
      {sensor.deviceName}
    </option>
  ))}
</select>
</span>

<span className="h-4 w-4 text-muted-foreground">
<select id="dateSelector" onChange={(e) => setSelectedDate(e.target.value)}>
  <option value="">Select Date</option>
  {uniqueDates.map(date => (
    <option key={date} value={date}>
      {date}
    </option>
  ))}
</select>
</span>

    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          <Card
            className={cn(
              "border-2 transition-all hover:shadow-lg",
              aqiCategory?.color === "success" && "border-success/50 bg-success/5",
              aqiCategory?.color === "warning" && "border-warning/50 bg-warning/5",
              aqiCategory?.color === "danger" && "border-danger/50 bg-danger/5",
            )}
          >
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">AQI</CardTitle>
              <Gauge
                className={cn(
                  "h-4 w-4",
                  aqiCategory?.color === "success" && "text-success",
                  aqiCategory?.color === "warning" && "text-warning",
                  aqiCategory?.color === "danger" && "text-danger",
                )}
              />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{selectedSensor[0]?.aqi.toFixed(2)}</div>
              <p
                className={cn(
                  "text-xs font-medium",
                  aqiCategory?.color === "success" && "text-success",
                  aqiCategory?.color === "warning" && "text-warning",
                  aqiCategory?.color === "danger" && "text-danger",
                )}
              >
                {aqiCategory?.label}
              </p>
            </CardContent>
          </Card>
      
      <Card className="border-2 transition-all hover:shadow-lg">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Temperature</CardTitle>
          <Thermometer className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{selectedSensor[0]?.temperature.toFixed(2)}°C</div>
          <p className="text-xs text-muted-foreground">Current temp</p>
        </CardContent>
      </Card>

      <Card className="border-2 transition-all hover:shadow-lg">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Humidity</CardTitle>
          <Droplets className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{selectedSensor[0]?.humidity.toFixed(2)}%</div>
          <p className="text-xs text-muted-foreground">Relative humidity</p>
        </CardContent>
      </Card>

      <Card className="border-2 transition-all hover:shadow-lg">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">CO₂</CardTitle>
          <Activity className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{selectedSensor[0]?.co2.toFixed(2)}</div>
          <p className="text-xs text-muted-foreground">ppm</p>
        </CardContent>
      </Card>


      <Card className="border-2 transition-all hover:shadow-lg">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">PM2.5</CardTitle>
          <Wind className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{selectedSensor[0]?.pm2_5.toFixed(2)}</div>
          <p className="text-xs text-muted-foreground">μg/m³</p>
        </CardContent>
      </Card>
    </div>
    </div>
  </DashboardLayout>
  )
}
