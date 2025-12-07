"use client"

import * as React from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { fetchSensorData, getAQICategory, type SensorData } from "@/lib/api"
import { MapPin } from "lucide-react"
import { cn } from "@/lib/utils"

export default function MapViewPage() {
  const [sensorData, setSensorData] = React.useState<SensorData[]>([])
  const [selectedSensor, setSelectedSensor] = React.useState<SensorData | null>(null)
  const [loading, setLoading] = React.useState(true)

  const loadData = React.useCallback(async () => {
    try {
      const sensors = await fetchSensorData()
      setSensorData(sensors)
    } catch (error) {
      console.error("[v0] Error loading sensor data:", error)
    } finally {
      setLoading(false)
    }
  }, [])

  React.useEffect(() => {
    loadData()
    const interval = setInterval(loadData, 30000)
    return () => clearInterval(interval)
  }, [loadData])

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
          {/* Map Placeholder */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Sensor Locations</CardTitle>
              <CardDescription>Click on a marker to view detailed information</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="relative h-[600px] rounded-lg border-2 border-dashed border-border bg-muted/20 overflow-hidden">
                {/* Simulated map with markers */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative w-full h-full">
                    {sensorData.map((sensor, index) => {
                      const category = getAQICategory(sensor.aqi)
                      const position = {
                        top: `${20 + index * 15}%`,
                        left: `${15 + index * 18}%`,
                      }
                      return (
                        <button
                          key={sensor.id}
                          onClick={() => setSelectedSensor(sensor)}
                          className={cn(
                            "absolute flex h-10 w-10 items-center justify-center rounded-full border-2 shadow-lg transition-all hover:scale-110",
                            category.color === "success" && "border-success bg-success/20",
                            category.color === "warning" && "border-warning bg-warning/20",
                            category.color === "danger" && "border-danger bg-danger/20",
                            selectedSensor?.id === sensor.id && "ring-4 ring-primary/50 scale-110",
                          )}
                          style={position}
                        >
                          <MapPin
                            className={cn(
                              "h-6 w-6",
                              category.color === "success" && "text-success",
                              category.color === "warning" && "text-warning",
                              category.color === "danger" && "text-danger",
                            )}
                          />
                        </button>
                      )
                    })}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <p className="text-sm text-muted-foreground bg-background/80 px-4 py-2 rounded-lg">
                        Interactive map with device locations
                      </p>
                    </div>
                  </div>
                </div>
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
                      <div className="text-right">
                        <div className="font-bold">{selectedSensor.pm2_5}</div>
                        <div className="text-xs text-muted-foreground">μg/m³</div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between rounded-lg border border-border p-3">
                      <span className="text-sm font-medium">Temperature</span>
                      <div className="text-right">
                        <div className="font-bold">{selectedSensor.temperature}°C</div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between rounded-lg border border-border p-3">
                      <span className="text-sm font-medium">Humidity</span>
                      <div className="text-right">
                        <div className="font-bold">{selectedSensor.humidity}%</div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between rounded-lg border border-border p-3">
                      <span className="text-sm font-medium">CO₂</span>
                      <div className="text-right">
                        <div className="font-bold">{selectedSensor.co2}</div>
                        <div className="text-xs text-muted-foreground">ppm</div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 text-xs text-muted-foreground">
                    Last updated: {new Date(selectedSensor.timestamp).toLocaleString()}
                  </div>
                </div>
              ) : (
                <div className="flex h-[400px] items-center justify-center text-center">
                  <div>
                    <MapPin className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">Click on a device marker to view its details</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Legend */}
        <Card>
          <CardHeader>
            <CardTitle>AQI Color Legend</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2">
                <div className="h-4 w-4 rounded-full bg-success" />
                <span className="text-sm">Good (0-50)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-4 w-4 rounded-full bg-warning" />
                <span className="text-sm">Moderate (51-100)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-4 w-4 rounded-full bg-danger" />
                <span className="text-sm">Unhealthy (101+)</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
