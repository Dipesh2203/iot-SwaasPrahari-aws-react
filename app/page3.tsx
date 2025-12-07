"use client"

import * as React from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { fetchSensorData, aggregateByMinute, fetchHistoricalData, getAQICategory, type SensorData, type HistoricalData } from "@/lib/api"
import { Activity, Droplets, Gauge, Thermometer, Wind } from "lucide-react"
import { Line, LineChart, Bar, BarChart, XAxis, YAxis, CartesianGrid, Legend, ResponsiveContainer } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { cn } from "@/lib/utils"

export default function DashboardPage() {
  const [sensorData, setSensorData] = React.useState<SensorData[]>([])
  const [historicalData, setHistoricalData] = React.useState<HistoricalData[]>([])
  const [loading, setLoading] = React.useState(true)

  const aggregatedHistoricalData = React.useMemo(
    () => aggregateByMinute(historicalData),
    [historicalData]
  )


  const loadData = React.useCallback(async () => {
    try {
      const [sensors, historical] = await Promise.all([fetchSensorData(), fetchHistoricalData()])
      setSensorData(sensors)
      setHistoricalData(historical)
    } catch (error) {
      console.error("[v0] Error loading data:", error)
    } finally {
      setLoading(false)
    }
  }, [])

  React.useEffect(() => {
    loadData()
    // Auto-refresh every 30 seconds
    const interval = setInterval(loadData, 300000)
    return () => clearInterval(interval)
  }, [loadData])

  const averageMetrics = React.useMemo(() => {
    if (sensorData.length === 0) return null
    console.log(Math.round(sensorData.reduce((sum, d) => sum + d.aqi, 0) / sensorData.length))
    return {
      aqi: Math.round(sensorData.reduce((sum, d) => sum + d.aqi, 0) / sensorData.length),
      pm2_5: Math.round(sensorData.reduce((sum, d) => sum + d.pm2_5, 0) / sensorData.length),
      temperature: Math.round(sensorData.reduce((sum, d) => sum + d.temperature, 0) / sensorData.length),
      humidity: Math.round(sensorData.reduce((sum, d) => sum + d.humidity, 0) / sensorData.length),
      co2: Math.round(sensorData.reduce((sum, d) => sum + (d.co2 ?? 0), 0) / sensorData.length),
    }
  }, [sensorData])

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex h-[50vh] items-center justify-center">
          <div className="text-center">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto mb-4" />
            <p className="text-muted-foreground">Loading dashboard data...</p>
          </div>
        </div>
      </DashboardLayout>
    )
  }

  const aqiCategory = averageMetrics ? getAQICategory(averageMetrics.aqi) : null

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-balance">Air Quality Dashboard</h1>
          <p className="text-muted-foreground">Real-time monitoring of environmental parameters</p>
        </div>

        {/* Key Metrics Cards */}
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
              <div className="text-2xl font-bold">{averageMetrics?.aqi}</div>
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
              <CardTitle className="text-sm font-medium">PM2.5</CardTitle>
              <Wind className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{averageMetrics?.pm2_5}</div>
              <p className="text-xs text-muted-foreground">μg/m³</p>
            </CardContent>
          </Card>

          <Card className="border-2 transition-all hover:shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Temperature</CardTitle>
              <Thermometer className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{averageMetrics?.temperature}°C</div>
              <p className="text-xs text-muted-foreground">Current temp</p>
            </CardContent>
          </Card>

          <Card className="border-2 transition-all hover:shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Humidity</CardTitle>
              <Droplets className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{averageMetrics?.humidity}%</div>
              <p className="text-xs text-muted-foreground">Relative humidity</p>
            </CardContent>
          </Card>

          <Card className="border-2 transition-all hover:shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">CO₂</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{averageMetrics?.co2}</div>
              <p className="text-xs text-muted-foreground">ppm</p>
            </CardContent>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid gap-4 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>AQI Trend (24 Hours)</CardTitle>
              <CardDescription>Air Quality Index over time</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={{
                  aqi: {
                    label: "AQI",
                    color: "hsl(var(--chart-1))",
                  },
                }}
                className="h-[300px]"
              >
                <ResponsiveContainer width="100%" height="100%">
                  {/* <LineChart data={historicalData}> */}
                  <LineChart data={aggregatedHistoricalData}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                    <XAxis
                      dataKey="timestamp"
                      tickFormatter={(value) => new Date(value).getHours() + ":00"}
                      className="text-xs"
                    />
                    <YAxis className="text-xs" />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Line type="monotone" dataKey="aqi" stroke="var(--color-chart-1)" strokeWidth={2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>PM2.5 Levels (24 Hours)</CardTitle>
              <CardDescription>Particulate matter concentration</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={{
                  pm2_5: {
                    label: "PM2.5",
                    color: "hsl(var(--chart-2))",
                  },
                }}
                className="h-[300px]"
              >
                <ResponsiveContainer width="100%" height="100%">
                  {/* <LineChart data={historicalData}> */}
                  <LineChart data={aggregatedHistoricalData}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                    <XAxis
                      dataKey="timestamp"
                      tickFormatter={(value) => new Date(value).getHours() + ":00"}
                      className="text-xs"
                    />
                    <YAxis className="text-xs" />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Line type="monotone" dataKey="pm2_5" stroke="var(--color-chart-2)" strokeWidth={2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Temperature & Humidity</CardTitle>
              <CardDescription>Environmental conditions over 24 hours</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={{
                  temperature: {
                    label: "Temperature (°C)",
                    color: "hsl(var(--chart-4))",
                  },
                  humidity: {
                    label: "Humidity (%)",
                    color: "hsl(var(--chart-2))",
                  },
                }}
                className="h-[300px]"
              >
                <ResponsiveContainer width="100%" height="100%">
                  {/* <LineChart data={historicalData}> */}
                  <LineChart data={aggregatedHistoricalData}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                    <XAxis
                      dataKey="timestamp"
                      tickFormatter={(value) => new Date(value).getHours() + ":00"}
                      className="text-xs"
                    />
                    <YAxis className="text-xs" />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="temperature"
                      stroke="var(--color-chart-4)"
                      strokeWidth={2}
                      dot={false}
                    />
                    <Line
                      type="monotone"
                      dataKey="humidity"
                      stroke="var(--color-chart-2)"
                      strokeWidth={2}
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>CO₂ Levels by Location</CardTitle>
              <CardDescription>Current readings from all sensors</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={{
                  co2: {
                    label: "CO₂ (ppm)",
                    color: "hsl(var(--chart-3))",
                  },
                }}
                className="h-[300px]"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={sensorData}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                    <XAxis dataKey="deviceName" className="text-xs" angle={-45} textAnchor="end" height={80} />
                    <YAxis className="text-xs" />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="co2" fill="var(--color-chart-3)" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>
        </div>

        {/* Raw Data Table */}
        <Card>
          <CardHeader>
            <CardTitle>Live Sensor Data</CardTitle>
            <CardDescription>Real-time readings from all monitoring stations</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="px-4 py-3 text-left font-medium">Device</th>
                    <th className="px-4 py-3 text-left font-medium">Location</th>
                    <th className="px-4 py-3 text-right font-medium">AQI</th>
                    <th className="px-4 py-3 text-right font-medium">PM2.5</th>
                    <th className="px-4 py-3 text-right font-medium">Temp</th>
                    <th className="px-4 py-3 text-right font-medium">Humidity</th>
                    <th className="px-4 py-3 text-right font-medium">CO₂</th>
                    <th className="px-4 py-3 text-left font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {sensorData.map((sensor) => {
                    const category = getAQICategory(sensor.aqi)
                    return (
                      <tr key={sensor.id} className="border-b border-border hover:bg-muted/50">
                        <td className="px-4 py-3 font-medium">{sensor.deviceName}</td>
                        <td className="px-4 py-3 text-muted-foreground">{sensor.location}</td>
                        <td className="px-4 py-3 text-right font-mono">{sensor.aqi}</td>
                        <td className="px-4 py-3 text-right font-mono">{sensor.pm2_5}</td>
                        <td className="px-4 py-3 text-right font-mono">{sensor.temperature}°C</td>
                        <td className="px-4 py-3 text-right font-mono">{sensor.humidity}%</td>
                        <td className="px-4 py-3 text-right font-mono">{sensor.co2}</td>
                        <td className="px-4 py-3">
                          <span
                            className={cn(
                              "inline-flex items-center rounded-full px-2 py-1 text-xs font-medium",
                              category.color === "success" && "bg-success/10 text-success",
                              category.color === "warning" && "bg-warning/10 text-warning",
                              category.color === "danger" && "bg-danger/10 text-danger",
                            )}
                          >
                            {category.label}
                          </span>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
