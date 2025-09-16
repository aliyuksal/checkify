"use client"

import type React from "react"

import { Card, CardContent } from "@/components/ui/card"
import { useState } from "react"

interface AnimatedCardProps {
  children: React.ReactNode
  className?: string
  hoverEffect?: "lift" | "glow" | "tilt" | "scale"
  delay?: number
}

export function AnimatedCard({ children, className = "", hoverEffect = "lift", delay = 0 }: AnimatedCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  const getHoverClass = () => {
    switch (hoverEffect) {
      case "lift":
        return "hover:-translate-y-2 hover:shadow-xl"
      case "glow":
        return "hover:shadow-2xl hover:shadow-blue-500/20"
      case "tilt":
        return "hover:rotate-1 hover:scale-105"
      case "scale":
        return "hover:scale-105"
      default:
        return "hover:-translate-y-2 hover:shadow-xl"
    }
  }

  return (
    <Card
      className={`border-0 shadow-lg bg-white transition-all duration-500 ease-out ${getHoverClass()} ${className} animate-in fade-in slide-in-from-bottom-4`}
      style={{ animationDelay: `${delay}ms` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <CardContent className="p-8 relative overflow-hidden">
        {/* Animated background effect */}
        <div
          className={`absolute inset-0 bg-gradient-to-r from-blue-50 to-purple-50 opacity-0 transition-opacity duration-500 ${
            isHovered ? "opacity-100" : ""
          }`}
        />
        <div className="relative z-10">{children}</div>
      </CardContent>
    </Card>
  )
}
