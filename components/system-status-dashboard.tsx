"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle, AlertTriangle, XCircle, Activity, Server, Database, Zap, Globe, Clock } from "lucide-react"

interface ServiceStatus {
  name: string
  status: "operational" | "degraded" | "outage"
  uptime: number
  responseTime: number
  lastIncident?: Date
  description: string
}

interface Incident {
  id: string
  title: string
  status: "investigating" | "identified" | "monitoring" | "resolved"
  severity: "minor" | "major" | "critical"
  date: Date
  updates: {
    time: Date
    message: string
    status: string
  }[]
}

export function SystemStatusDashboard() {
  const [services, setServices] = useState<ServiceStatus[]>([])
  const [incidents, setIncidents] = useState<Incident[]>([])
  const [overallStatus, setOverallStatus] = useState<"operational" | "degraded" | "outage">("operational")

  // Initialize services
  useEffect(() => {
    const initialServices: ServiceStatus[] = [
      {
        name: "API Gateway",
        status: "operational",
        uptime: 99.98,
        responseTime: 145,
        description: "Main API endpoint for fact-checking requests",
      },
      {
        name: "AI Processing Engine",
        status: "operational",
        uptime: 99.95,
        responseTime: 1850,
        description: "Core AI models for information verification",
      },
      {
        name: "Database Cluster",
        status: "operational",
        uptime: 99.99,
        responseTime: 12,
        description: "Primary database for storing verification results",
      },
      {
        name: "Authentication Service",
        status: "operational",
        uptime: 99.97,
        responseTime: 89,
        description: "User authentication and API key management",
      },
      {
        name: "Web Dashboard",
        status: "operational",
        uptime: 99.96,
        responseTime: 234,
        description: "Web interface and user dashboard",
      },
      {
        name: "Source Monitoring",
        status: "degraded",
        uptime: 98.45,
        responseTime: 3200,
        lastIncident: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
        description: "Real-time monitoring of information sources",
      },
    ]

    setServices(initialServices)

    // Determine overall status
    const hasOutage = initialServices.some((s) => s.status === "outage")
    const hasDegraded = initialServices.some((s) => s.status === "degraded")

    if (hasOutage) setOverallStatus("outage")
    else if (hasDegraded) setOverallStatus("degraded")
    else setOverallStatus("operational")
  }, [])

  // Initialize incidents
  useEffect(() => {
    const recentIncidents: Incident[] = [
      {
        id: "1",
        title: "Elevated response times for Source Monitoring",
        status: "monitoring",
        severity: "minor",
        date: new Date(Date.now() - 2 * 60 * 60 * 1000),
        updates: [
          {
            time: new Date(Date.now() - 30 * 60 * 1000),
            message: "We are monitoring the situation and response times are improving.",
            status: "monitoring",
          },
          {
            time: new Date(Date.now() - 90 * 60 * 1000),
            message: "We have identified the cause and are implementing a fix.",
            status: "identified",
          },
          {
            time: new Date(Date.now() - 2 * 60 * 60 * 1000),
            message: "We are investigating reports of slower response times.",
            status: "investigating",
          },
        ],
      },
    ]

    setIncidents(recentIncidents)
  }, [])

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setServices((prev) =>
        prev.map((service) => ({
          ...service,
          responseTime: service.responseTime + (Math.random() - 0.5) * 20,
          uptime: Math.min(99.99, service.uptime + Math.random() * 0.001),
        })),
      )
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "operational":
        return <CheckCircle className="h-5 w-5 text-green-600" />
      case "degraded":
        return <AlertTriangle className="h-5 w-5 text-yellow-600" />
      case "outage":
        return <XCircle className="h-5 w-5 text-red-600" />
      default:
        return <CheckCircle className="h-5 w-5 text-gray-400" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "operational":
        return "text-green-600 bg-green-50 border-green-200"
      case "degraded":
        return "text-yellow-600 bg-yellow-50 border-yellow-200"
      case "outage":
        return "text-red-600 bg-red-50 border-red-200"
      default:
        return "text-gray-600 bg-gray-50 border-gray-200"
    }
  }

  const getOverallStatusMessage = () => {
    switch (overallStatus) {
      case "operational":
        return "All systems operational"
      case "degraded":
        return "Some systems experiencing issues"
      case "outage":
        return "Service disruption detected"
      default:
        return "Status unknown"
    }
  }

  const formatUptime = (uptime: number) => {
    return `${uptime.toFixed(2)}%`
  }

  const formatResponseTime = (time: number) => {
    return `${Math.round(time)}ms`
  }

  const formatDate = (date: Date) => {
    return date.toLocaleString()
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical":
        return "bg-red-100 text-red-800"
      case "major":
        return "bg-orange-100 text-orange-800"
      case "minor":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="min-h-screen py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-light mb-6">SYSTEM STATUS</h1>
          <div
            className={`inline-flex items-center space-x-3 px-6 py-3 rounded-full border-2 ${getStatusColor(overallStatus)}`}
          >
            {getStatusIcon(overallStatus)}
            <span className="font-semibold text-lg">{getOverallStatusMessage()}</span>
          </div>
          <p className="text-gray-600 mt-4">
            Last updated: {new Date().toLocaleString()} • Auto-refresh every 30 seconds
          </p>
        </div>

        {/* Current Status */}
        <div className="grid gap-6 mb-12">
          <Card className="border-0 shadow-lg bg-white">
            <CardContent className="p-8">
              <h2 className="text-2xl font-semibold mb-6 flex items-center space-x-2">
                <Activity className="h-6 w-6" />
                <span>Service Status</span>
              </h2>

              <div className="space-y-4">
                {services.map((service, index) => (
                  <div
                    key={service.name}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-300"
                  >
                    <div className="flex items-center space-x-4">
                      {getStatusIcon(service.status)}
                      <div>
                        <h3 className="font-semibold">{service.name}</h3>
                        <p className="text-sm text-gray-600">{service.description}</p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-6 text-sm">
                      <div className="text-center">
                        <div className="font-semibold">{formatUptime(service.uptime)}</div>
                        <div className="text-gray-500">Uptime</div>
                      </div>
                      <div className="text-center">
                        <div className="font-semibold">{formatResponseTime(service.responseTime)}</div>
                        <div className="text-gray-500">Response</div>
                      </div>
                      <div className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(service.status)}`}>
                        {service.status.toUpperCase()}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Performance Metrics */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          {[
            { icon: Server, label: "API Requests", value: "2.4M", subtitle: "Last 24h", color: "blue" },
            { icon: Zap, label: "Avg Response", value: "1.2s", subtitle: "Processing time", color: "green" },
            { icon: Database, label: "Data Processed", value: "847GB", subtitle: "This month", color: "purple" },
            { icon: Globe, label: "Global Uptime", value: "99.97%", subtitle: "30-day average", color: "orange" },
          ].map((metric, index) => (
            <Card key={metric.label} className="border-0 shadow-lg bg-white">
              <CardContent className="p-6 text-center">
                <metric.icon className={`h-8 w-8 mx-auto mb-4 text-${metric.color}-600`} />
                <div className="text-2xl font-bold mb-1">{metric.value}</div>
                <div className="text-sm text-gray-600 mb-1">{metric.label}</div>
                <div className="text-xs text-gray-500">{metric.subtitle}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Recent Incidents */}
        {incidents.length > 0 && (
          <Card className="border-0 shadow-lg bg-white">
            <CardContent className="p-8">
              <h2 className="text-2xl font-semibold mb-6 flex items-center space-x-2">
                <Clock className="h-6 w-6" />
                <span>Recent Incidents</span>
              </h2>

              <div className="space-y-6">
                {incidents.map((incident) => (
                  <div key={incident.id} className="border border-gray-200 rounded-lg p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="font-semibold text-lg mb-2">{incident.title}</h3>
                        <div className="flex items-center space-x-3">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-medium ${getSeverityColor(incident.severity)}`}
                          >
                            {incident.severity.toUpperCase()}
                          </span>
                          <span className="text-sm text-gray-500">Started: {formatDate(incident.date)}</span>
                        </div>
                      </div>
                      <div
                        className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(incident.status === "resolved" ? "operational" : "degraded")}`}
                      >
                        {incident.status.toUpperCase()}
                      </div>
                    </div>

                    <div className="space-y-3">
                      {incident.updates.map((update, index) => (
                        <div key={index} className="flex items-start space-x-3 text-sm">
                          <div className="w-2 h-2 bg-gray-400 rounded-full mt-2 flex-shrink-0"></div>
                          <div>
                            <div className="text-gray-500">{formatDate(update.time)}</div>
                            <div className="text-gray-700">{update.message}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
