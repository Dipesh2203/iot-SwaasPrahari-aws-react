"use client"

import * as React from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { fetchSensorData, fetchHistoricalData, type SensorData, type HistoricalData } from "@/lib/api"
import { Download, FileSpreadsheet, FileText } from "lucide-react"
import { Bar, BarChart, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

export default function ReportsPage() {
  const [sensorData, setSensorData] = React.useState<SensorData[]>([])
  const [historicalData, setHistoricalData] = React.useState<HistoricalData[]>([])
  const [loading, setLoading] = React.useState(true)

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
    const interval = setInterval(loadData, 30000)
    return () => clearInterval(interval)
  }, [loadData])

  const downloadCSV = () => {
    const headers = ["Device", "Location", "AQI", "PM2.5", "Temperature", "Humidity", "CO2", "Timestamp"]
    const rows = sensorData.map((sensor) => [
      sensor.deviceName,
      sensor.location,
      sensor.aqi,
      sensor.pm25,
      sensor.temperature,
      sensor.humidity,
      sensor.co2,
      new Date(sensor.timestamp).toLocaleString(),
    ])

    const csvContent = [headers.join(","), ...rows.map((row) => row.join(","))].join("\n")

    const blob = new Blob([csvContent], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `air-quality-report-${new Date().toISOString().split("T")[0]}.csv`
    a.click()
    window.URL.revokeObjectURL(url)
  }

  const downloadExcel = () => {
    // Simulate Excel download (in production, use a library like xlsx)
    alert("Excel export functionality would be implemented with a library like 'xlsx' in production")
  }

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex h-[50vh] items-center justify-center">
          <div className="text-center">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto mb-4" />
            <p className="text-muted-foreground">Loading reports...</p>
          </div>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-balance">Reports</h1>
          <p className="text-muted-foreground">Export data and compare device performance</p>
        </div>

        {/* Export Options */}
        <Card>
          <CardHeader>
            <CardTitle>Export Data</CardTitle>
            <CardDescription>Download current sensor data in various formats</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4">
              <Button onClick={downloadCSV} className="gap-2">
                <FileText className="h-4 w-4" />
                Download CSV
              </Button>
              <Button onClick={downloadExcel} variant="outline" className="gap-2 bg-transparent">
                <FileSpreadsheet className="h-4 w-4" />
                Download Excel
              </Button>
              <Button variant="outline" className="gap-2 bg-transparent">
                <Download className="h-4 w-4" />
                Download PDF Report
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Device Comparison Charts */}
        <Card>
          <CardHeader>
            <CardTitle>AQI Comparison by Device</CardTitle>
            <CardDescription>Compare air quality index across all monitoring stations</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                aqi: {
                  label: "AQI",
                  color: "hsl(var(--chart-1))",
                },
              }}
              className="h-[400px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={sensorData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="deviceName" className="text-xs" angle={-45} textAnchor="end" height={100} />
                  <YAxis className="text-xs" />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="aqi" fill="var(--color-chart-1)" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        <div className="grid gap-4 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>PM2.5 Comparison</CardTitle>
              <CardDescription>Particulate matter levels across devices</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={{
                  pm25: {
                    label: "PM2.5",
                    color: "hsl(var(--chart-2))",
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
                    <Bar dataKey="pm25" fill="var(--color-chart-2)" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Temperature Comparison</CardTitle>
              <CardDescription>Temperature readings across locations</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={{
                  temperature: {
                    label: "Temperature",
                    color: "hsl(var(--chart-4))",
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
                    <Bar dataKey="temperature" fill="var(--color-chart-4)" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>
        </div>

        {/* Summary Statistics */}
        <Card>
          <CardHeader>
            <CardTitle>Summary Statistics</CardTitle>
            <CardDescription>Overview of current monitoring data</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-lg border border-border p-4">
                <div className="text-sm font-medium text-muted-foreground">Total Devices</div>
                <div className="text-2xl font-bold">{sensorData.length}</div>
              </div>
              <div className="rounded-lg border border-border p-4">
                <div className="text-sm font-medium text-muted-foreground">Avg AQI</div>
                <div className="text-2xl font-bold">
                  {Math.round(sensorData.reduce((sum, d) => sum + d.aqi, 0) / sensorData.length)}
                </div>
              </div>
              <div className="rounded-lg border border-border p-4">
                <div className="text-sm font-medium text-muted-foreground">Avg PM2.5</div>
                <div className="text-2xl font-bold">
                  {Math.round(sensorData.reduce((sum, d) => sum + d.pm25, 0) / sensorData.length)}
                </div>
              </div>
              <div className="rounded-lg border border-border p-4">
                <div className="text-sm font-medium text-muted-foreground">Avg Temp</div>
                <div className="text-2xl font-bold">
                  {Math.round(sensorData.reduce((sum, d) => sum + d.temperature, 0) / sensorData.length)}°C
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
