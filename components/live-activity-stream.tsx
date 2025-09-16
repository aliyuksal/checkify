"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle, XCircle, AlertTriangle, TrendingUp, Clock, Users } from "lucide-react"

interface VerifiedClaim {
  id: string
  text: string
  rating: "True" | "False" | "Partially True" | "Misleading"
  timestamp: Date
}

interface TrendingTopic {
  topic: string
  count: number
  trend: "up" | "down" | "stable"
}

export function LiveActivityStream() {
  const [activeUsers, setActiveUsers] = useState(23)
  const [recentClaims, setRecentClaims] = useState<VerifiedClaim[]>([])
  const [trendingTopics, setTrendingTopics] = useState<TrendingTopic[]>([])

  // Sample data for realistic simulation
  const sampleClaims = [
    {
      text: "Electric vehicles produce zero emissions during operation",
      rating: "True" as const,
    },
    {
      text: "Drinking 8 glasses of water daily is scientifically proven necessary",
      rating: "Partially True" as const,
    },
    {
      text: "Vaccines contain microchips for tracking",
      rating: "False" as const,
    },
    {
      text: "Regular exercise reduces risk of heart disease",
      rating: "True" as const,
    },
    {
      text: "5G networks cause coronavirus symptoms",
      rating: "False" as const,
    },
  ]

  const sampleTopics = [
    { topic: "Climate Change", count: 45, trend: "up" as const },
    { topic: "Health & Medicine", count: 38, trend: "up" as const },
    { topic: "Technology", count: 32, trend: "stable" as const },
    { topic: "Politics", count: 28, trend: "down" as const },
    { topic: "Science", count: 25, trend: "up" as const },
    { topic: "Economics", count: 19, trend: "stable" as const },
  ]

  // Initialize data
  useEffect(() => {
    const initialClaims = sampleClaims.slice(0, 3).map((claim, index) => ({
      id: `claim-${index}`,
      ...claim,
      timestamp: new Date(Date.now() - Math.random() * 3600000), // Random time within last hour
    }))
    setRecentClaims(initialClaims)
    setTrendingTopics(sampleTopics)
  }, [])

  // Update active users count
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveUsers((prev) => {
        const change = Math.floor(Math.random() * 7) - 3
        return Math.max(15, Math.min(50, prev + change))
      })
    }, 4000)

    return () => clearInterval(interval)
  }, [])

  // Add new verified claims periodically
  useEffect(() => {
    const interval = setInterval(() => {
      const randomClaim = sampleClaims[Math.floor(Math.random() * sampleClaims.length)]
      const newClaim: VerifiedClaim = {
        id: `claim-${Date.now()}`,
        ...randomClaim,
        timestamp: new Date(),
      }

      setRecentClaims((prev) => [newClaim, ...prev.slice(0, 2)])
    }, 8000) // Add new claim every 8 seconds

    return () => clearInterval(interval)
  }, [])

  // Update trending topics
  useEffect(() => {
    const interval = setInterval(() => {
      setTrendingTopics((prev) =>
        prev.map((topic) => ({
          ...topic,
          count: Math.max(10, topic.count + Math.floor(Math.random() * 5) - 2),
          trend: Math.random() > 0.7 ? (Math.random() > 0.5 ? "up" : "down") : topic.trend,
        })),
      )
    }, 10000)

    return () => clearInterval(interval)
  }, [])

  const getRatingIcon = (rating: string) => {
    switch (rating) {
      case "True":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "False":
        return <XCircle className="h-4 w-4 text-red-600" />
      case "Partially True":
        return <AlertTriangle className="h-4 w-4 text-yellow-600" />
      case "Misleading":
        return <AlertTriangle className="h-4 w-4 text-orange-600" />
      default:
        return null
    }
  }

  const getRatingColor = (rating: string) => {
    switch (rating) {
      case "True":
        return "text-green-600 bg-green-50 border-green-200"
      case "False":
        return "text-red-600 bg-red-50 border-red-200"
      case "Partially True":
        return "text-yellow-600 bg-yellow-50 border-yellow-200"
      case "Misleading":
        return "text-orange-600 bg-orange-50 border-orange-200"
      default:
        return "text-gray-600 bg-gray-50 border-gray-200"
    }
  }

  const formatTimeAgo = (timestamp: Date) => {
    const now = new Date()
    const diffInSeconds = Math.floor((now.getTime() - timestamp.getTime()) / 1000)

    if (diffInSeconds < 60) return `${diffInSeconds}s ago`
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`
    return `${Math.floor(diffInSeconds / 3600)}h ago`
  }

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up":
        return <TrendingUp className="h-3 w-3 text-green-500" />
      case "down":
        return <TrendingUp className="h-3 w-3 text-red-500 rotate-180" />
      default:
        return <div className="h-3 w-3 rounded-full bg-gray-400"></div>
    }
  }

  return (
    <section className="py-16 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Live Activity Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            <h2 className="text-3xl font-light">LIVE ACTIVITY</h2>
          </div>

          {/* Active Users Notification */}
          <div className="inline-flex items-center space-x-2 bg-white px-6 py-3 rounded-full shadow-lg border border-gray-200">
            <Users className="h-4 w-4 text-blue-600" />
            <span className="text-sm font-medium">
              <span className="text-blue-600 font-bold">{activeUsers}</span> people are fact-checking right now
            </span>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Recently Verified Claims */}
          <Card className="border-0 shadow-lg bg-white">
            <CardContent className="p-6">
              <div className="flex items-center space-x-2 mb-6">
                <Clock className="h-5 w-5 text-gray-600" />
                <h3 className="text-xl font-semibold">Recently Verified</h3>
                <div className="w-2 h-2 bg-green-500 rounded-full animate-ping"></div>
              </div>

              <div className="space-y-4">
                {recentClaims.map((claim) => (
                  <div
                    key={claim.id}
                    className={`p-4 rounded-lg border transition-all duration-300 hover:shadow-md ${getRatingColor(claim.rating)}`}
                  >
                    <div className="flex items-start space-x-3">
                      <div className="flex-shrink-0 mt-1">{getRatingIcon(claim.rating)}</div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium mb-2">{claim.text}</p>
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-medium">{claim.rating}</span>
                          <span className="text-gray-500">{formatTimeAgo(claim.timestamp)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Trending Topics */}
          <Card className="border-0 shadow-lg bg-white">
            <CardContent className="p-6">
              <div className="flex items-center space-x-2 mb-6">
                <TrendingUp className="h-5 w-5 text-gray-600" />
                <h3 className="text-xl font-semibold">Trending Topics</h3>
                <div className="w-2 h-2 bg-purple-500 rounded-full animate-ping"></div>
              </div>

              <div className="space-y-3">
                {trendingTopics.map((topic, index) => (
                  <div
                    key={topic.topic}
                    className="flex items-center justify-between p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-all duration-300 cursor-pointer group"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="flex items-center space-x-1">
                        {getTrendIcon(topic.trend)}
                        <span className="text-sm font-medium group-hover:text-gray-800 transition-colors duration-300">
                          {topic.topic}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-gray-600 transition-all duration-300 group-hover:font-medium">
                        {topic.count} checks
                      </span>
                      <div className="w-2 h-2 bg-gray-400 rounded-full group-hover:bg-blue-500 transition-colors duration-300"></div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-800">Most Active Hour</p>
                    <p className="text-xs text-gray-600">2:00 PM - 3:00 PM EST</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-blue-600">{Math.floor(Math.random() * 50) + 150}</p>
                    <p className="text-xs text-gray-600">verifications</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
