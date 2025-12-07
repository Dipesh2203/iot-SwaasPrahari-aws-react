import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Wind, Users, Target, Zap } from "lucide-react"

export default function AboutPage() {
  const contributors = [
    { name: "Dipesh Kumar", role: "Project Lead & IoT Engineer", avatar: "DK" },
    { name: "Arjun Lakshatwad", role: "UI/UX Designer", avatar: "AL" },
    { name: "Anshu Singh", role: "Data Scientist", avatar: "AS" },
    { name: "Harshita Mundra", role: "Full Stack Developer", avatar: "HM" },
  ]

  const features = [
    {
      icon: Wind,
      title: "Real-time Monitoring",
      description: "Continuous tracking of air quality parameters with 30-second refresh intervals",
    },
    {
      icon: Target,
      title: "Multi-location Coverage",
      description: "Monitor air quality across multiple locations simultaneously",
    },
    {
      icon: Zap,
      title: "Instant Alerts",
      description: "Get notified when air quality reaches unhealthy levels",
    },
    {
      icon: Users,
      title: "Data Export",
      description: "Export comprehensive reports in CSV, Excel, and PDF formats",
    },
  ]

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-balance">About SwaasPrahari</h1>
          <p className="text-muted-foreground">Air Quality Monitoring System</p>
        </div>

        {/* Project Overview */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Wind className="h-5 w-5 text-primary" />
              Project Overview
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-pretty leading-relaxed">
              SwaasPrahari (स्वास प्रहरी) is a comprehensive air quality monitoring system designed to provide real-time
              insights into environmental conditions. The name combines "Swaas" (breath) and "Prahari" (guardian),
              symbolizing our commitment to protecting air quality and public health.
            </p>
            <p className="text-pretty leading-relaxed">
              Our IoT-based solution monitors critical air quality parameters including AQI, PM2.5, temperature,
              humidity, and CO₂ levels across multiple locations. The system provides actionable insights through
              intuitive visualizations, helping communities make informed decisions about outdoor activities and health
              precautions.
            </p>
            <p className="text-pretty leading-relaxed">
              Built with modern web technologies and designed for scalability, SwaasPrahari serves as a vital tool for
              environmental monitoring, urban planning, and public health initiatives.
            </p>
          </CardContent>
        </Card>

        {/* Key Features */}
        <Card>
          <CardHeader>
            <CardTitle>Key Features</CardTitle>
            <CardDescription>What makes SwaasPrahari powerful</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2">
              {features.map((feature) => (
                <div key={feature.title} className="flex gap-4 rounded-lg border border-border p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <feature.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground text-pretty">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Technology Stack */}
        <Card>
          <CardHeader>
            <CardTitle>Technology Stack</CardTitle>
            <CardDescription>Built with modern, reliable technologies</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-lg border border-border p-4">
                <h3 className="font-semibold mb-2">Frontend</h3>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>• React & Next.js</li>
                  <li>• TailwindCSS</li>
                  <li>• Recharts</li>
                  <li>• shadcn/ui</li>
                </ul>
              </div>
              <div className="rounded-lg border border-border p-4">
                <h3 className="font-semibold mb-2">IoT Hardware</h3>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>• ESP32 Microcontrollers</li>
                  <li>• PM2.5 Sensors</li>
                  <li>• DHT22 Temp/Humidity</li>
                  <li>• MQ-135 CO₂ Sensors</li>
                </ul>
              </div>
              <div className="rounded-lg border border-border p-4">
                <h3 className="font-semibold mb-2">Deployment</h3>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>• Vercel Hosting</li>
                  <li>• REST API</li>
                  <li>• Real-time Updates</li>
                  <li>• Responsive Design</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Contributors */}
        <Card>
          <CardHeader>
            <CardTitle>Contributors</CardTitle>
            <CardDescription>The team behind SwaasPrahari</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {contributors.map((contributor) => (
                <div
                  key={contributor.name}
                  className="flex flex-col items-center text-center rounded-lg border border-border p-4"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground text-xl font-bold mb-3">
                    {contributor.avatar}
                  </div>
                  <h3 className="font-semibold">{contributor.name}</h3>
                  <p className="text-sm text-muted-foreground text-pretty">{contributor.role}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Contact & License */}
        <Card>
          <CardHeader>
            <CardTitle>Contact & License</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold mb-2">Get in Touch</h3>
              <p className="text-sm text-muted-foreground">
                For inquiries, support, or collaboration opportunities, reach out to us at{" "}
                <a href="mailto:contact@swaasprahari.com" className="text-primary hover:underline">
                  contact@swaasprahari.com
                </a>
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Open Source</h3>
              <p className="text-sm text-muted-foreground">
                SwaasPrahari is released under the MIT License. We believe in open collaboration for environmental
                monitoring solutions.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
