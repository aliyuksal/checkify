"use client"

import { AnimatedCounter } from "./animated-counter"
import { useEffect, useState } from "react"

export function StatsSection() {
  const [activeUsers, setActiveUsers] = useState(127)

  // Simulate real-time active users updates
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveUsers((prev) => {
        const change = Math.floor(Math.random() * 7) - 3 // Random change between -3 and +3
        const newValue = Math.max(85, Math.min(250, prev + change)) // Keep between 85-250
        return newValue
      })
    }, 3000) // Update every 3 seconds

    return () => clearInterval(interval)
  }, [])

  const stats = [
    {
      number: 1736,
      suffix: "",
      label: "Facts Verified",
      description: "This month",
      animated: true,
    },
    {
      number: activeUsers,
      suffix: "",
      label: "Active Users",
      description: "Right now",
      isLive: true,
      animated: false,
    },
    {
      number: 95.7,
      suffix: "%",
      label: "Accuracy Rate",
      description: "Verified sources",
      animated: true,
    },
    {
      number: 24,
      suffix: "/7",
      label: "AI Monitoring",
      description: "Always active",
      animated: true,
    },
  ]

  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-light mb-16 text-center">TRUSTED BY PEOPLE</h2>
        <div className="grid md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="text-center group cursor-pointer transition-all duration-300 hover:scale-105"
            >
              <div className="relative">
                {/* Live indicator for Active Users */}
                {stat.isLive && (
                  <div className="absolute -top-2 -right-2 flex items-center space-x-1">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-xs text-green-600 font-medium">LIVE</span>
                  </div>
                )}

                <div className="text-5xl font-light mb-2 transition-all duration-300 group-hover:text-gray-600">
                  {stat.animated ? (
                    <AnimatedCounter
                      end={stat.number}
                      suffix={stat.suffix}
                      decimals={stat.label === "Accuracy Rate" ? 1 : 0}
                    />
                  ) : (
                    <span className="transition-all duration-300">
                      {stat.isLive ? activeUsers.toLocaleString() : stat.number.toLocaleString()}
                      {stat.suffix}
                    </span>
                  )}
                </div>
              </div>

              <p className="text-gray-800 font-medium transition-all duration-300 group-hover:text-black mb-1">
                {stat.label}
              </p>
              <p className="text-xs text-gray-500 transition-all duration-300 group-hover:text-gray-600">
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
