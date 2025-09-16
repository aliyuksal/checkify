"use client"

import { useState, useEffect } from "react"
import { X, Sparkles, ArrowRight, Bell, Zap, Shield } from "lucide-react"
import Link from "next/link"

interface Announcement {
  id: string
  type: "feature" | "update" | "news" | "security" | "performance"
  title: string
  description: string
  link?: string
  linkText?: string
  isNew: boolean
  date: Date
}

export function AnnouncementBanner() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isVisible, setIsVisible] = useState(true)
  const [isPaused, setIsPaused] = useState(false)

  const announcements: Announcement[] = [
    {
      id: "1",
      type: "feature",
      title: "🚀 New Batch Verification API",
      description: "Process up to 100 claims simultaneously with our new batch endpoint",
      link: "/api-docs",
      linkText: "Learn More",
      isNew: true,
      date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    },
    {
      id: "2",
      type: "performance",
      title: "⚡ 40% Faster Processing",
      description: "Enhanced AI models now deliver results in under 2 seconds",
      isNew: true,
      date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    },
    {
      id: "3",
      type: "feature",
      title: "🌍 Multi-Language Support",
      description: "Now supporting Spanish, French, and German fact-checking",
      isNew: true,
      date: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
    },
    {
      id: "4",
      type: "security",
      title: "🔒 Enhanced Security",
      description: "New encryption protocols and improved data protection measures",
      isNew: false,
      date: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
    },
    {
      id: "5",
      type: "feature",
      title: "📊 Advanced Analytics Dashboard",
      description: "Track verification patterns and accuracy metrics in real-time",
      isNew: true,
      date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    },
    {
      id: "6",
      type: "update",
      title: "🎯 Improved Accuracy Engine",
      description: "Machine learning improvements boost verification accuracy to 97.2%",
      isNew: true,
      date: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000),
    },
    {
      id: "7",
      type: "feature",
      title: "🔗 Webhook Integration",
      description: "Real-time notifications for verification results via webhooks",
      link: "/api-docs",
      linkText: "View Docs",
      isNew: true,
      date: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000),
    },
    {
      id: "8",
      type: "performance",
      title: "🌐 Global CDN Deployment",
      description: "Reduced latency worldwide with new edge server locations",
      isNew: false,
      date: new Date(Date.now() - 18 * 24 * 60 * 60 * 1000),
    },
    {
      id: "9",
      type: "feature",
      title: "🤖 AI Source Credibility Scoring",
      description: "Automatic assessment of source reliability and bias detection",
      isNew: true,
      date: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000),
    },
    {
      id: "10",
      type: "update",
      title: "📱 Mobile App Beta",
      description: "Test our new mobile application for iOS and Android devices",
      link: "/contact",
      linkText: "Join Beta",
      isNew: true,
      date: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
    },
  ]

  // Auto-rotate announcements
  useEffect(() => {
    if (!isPaused && announcements.length > 1) {
      const interval = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % announcements.length)
      }, 5000)
      return () => clearInterval(interval)
    }
  }, [isPaused, announcements.length])

  if (!isVisible) return null

  const currentAnnouncement = announcements[currentIndex]

  const getTypeColor = (type: string) => {
    switch (type) {
      case "feature":
        return "bg-blue-600"
      case "update":
        return "bg-green-600"
      case "news":
        return "bg-purple-600"
      case "security":
        return "bg-red-600"
      case "performance":
        return "bg-orange-600"
      default:
        return "bg-gray-600"
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "feature":
        return <Sparkles className="h-4 w-4" />
      case "update":
        return <Bell className="h-4 w-4" />
      case "news":
        return <ArrowRight className="h-4 w-4" />
      case "security":
        return <Shield className="h-4 w-4" />
      case "performance":
        return <Zap className="h-4 w-4" />
      default:
        return <Bell className="h-4 w-4" />
    }
  }

  return (
    <div
      className={`relative bg-gradient-to-r from-gray-900 to-black text-white py-3 px-6 transition-all duration-500 ${
        isVisible ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"
      }`}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="grid grid-cols-12 gap-2 h-full">
          {Array.from({ length: 24 }).map((_, i) => (
            <div
              key={i}
              className="border border-white/20 animate-pulse"
              style={{ animationDelay: `${i * 200}ms`, animationDuration: "4s" }}
            ></div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4 flex-1">
            {/* Type indicator */}
            <div
              className={`flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-medium ${getTypeColor(currentAnnouncement.type)}`}
            >
              {getTypeIcon(currentAnnouncement.type)}
              <span className="uppercase">{currentAnnouncement.type}</span>
              {currentAnnouncement.isNew && (
                <span className="bg-white text-black px-2 py-0.5 rounded-full text-xs font-bold animate-pulse">
                  NEW
                </span>
              )}
            </div>

            {/* Content */}
            <div className="flex items-center space-x-4 flex-1">
              <div className="flex-1">
                <span className="font-semibold mr-2">{currentAnnouncement.title}</span>
                <span className="text-gray-300">{currentAnnouncement.description}</span>
              </div>

              {currentAnnouncement.link && (
                <Link
                  href={currentAnnouncement.link}
                  className="flex items-center space-x-1 bg-white/10 hover:bg-white/20 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105"
                >
                  <span>{currentAnnouncement.linkText}</span>
                  <ArrowRight className="h-3 w-3" />
                </Link>
              )}
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center space-x-4">
            {/* Pagination dots */}
            {announcements.length > 1 && (
              <div className="flex space-x-2">
                {announcements.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      index === currentIndex ? "bg-white scale-125" : "bg-white/40 hover:bg-white/60"
                    }`}
                  />
                ))}
              </div>
            )}

            {/* Close button */}
            <button
              onClick={() => setIsVisible(false)}
              className="p-1 hover:bg-white/10 rounded-full transition-colors duration-300"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Progress bar */}
      <div className="absolute bottom-0 left-0 w-full h-0.5 bg-white/20">
        <div
          className="h-full bg-white transition-all duration-100 ease-linear"
          style={{
            width: isPaused ? "100%" : "0%",
            animation: isPaused ? "none" : "progress 5s linear infinite",
          }}
        ></div>
      </div>

      <style jsx>{`
        @keyframes progress {
          from {
            width: 0%;
          }
          to {
            width: 100%;
          }
        }
      `}</style>
    </div>
  )
}
