"use client"

import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle2, Gauge, FileCheck, Sparkles, Network, BarChart3 } from "lucide-react"
import { useState } from "react"

export function EnhancedFeatures() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  const features = [
    {
      icon: CheckCircle2,
      title: "AI-Powered Verification",
      description:
        "Advanced machine learning algorithms analyze information across multiple sources to provide accurate verification results.",
      bgColor: "bg-blue-50",
    },
    {
      icon: Gauge,
      title: "Real-Time Checking",
      description: "Get instant fact-checking results with our lightning-fast AI processing that works in real-time.",
      bgColor: "bg-yellow-50",
    },
    {
      icon: FileCheck,
      title: "Source Validation",
      description:
        "Comprehensive source checking that validates credibility and cross-references multiple reliable databases.",
      bgColor: "bg-green-50",
    },
    {
      icon: Sparkles,
      title: "Smart Analysis",
      description:
        "Our AI understands context, nuance, and complexity to provide detailed analysis beyond simple true/false.",
      bgColor: "bg-purple-50",
    },
    {
      icon: Network,
      title: "Global Coverage",
      description:
        "Access to worldwide databases and sources for comprehensive international fact-checking capabilities.",
      bgColor: "bg-indigo-50",
    },
    {
      icon: BarChart3,
      title: "Historical Tracking",
      description:
        "Track information changes over time and see how claims evolve with our historical analysis feature.",
      bgColor: "bg-gray-50",
    },
  ]

  return (
    <section id="features" className="py-24 px-6 relative overflow-hidden">
      {/* Animated background grid */}
      <div className="absolute inset-0 opacity-5">
        <div className="grid grid-cols-12 gap-4 h-full">
          {Array.from({ length: 144 }).map((_, i) => (
            <div
              key={i}
              className="border border-gray-300 animate-pulse"
              style={{ animationDelay: `${i * 50}ms`, animationDuration: "4s" }}
            ></div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-light mb-6 animate-slide-up">POWERFUL FEATURES</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: "200ms" }}>
            Discover the advanced capabilities that make Checkify the most trusted AI fact-checking platform
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card
              key={feature.title}
              className={`border-0 shadow-lg bg-white transition-all duration-300 cursor-pointer group ${
                hoveredIndex === index ? "shadow-xl" : "hover:shadow-xl"
              }`}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="p-8 relative overflow-hidden">
                {/* Subtle background effect */}
                <div
                  className={`absolute inset-0 ${feature.bgColor} opacity-0 transition-opacity duration-300 ${
                    hoveredIndex === index ? "opacity-30" : ""
                  }`}
                ></div>

                <div className="relative z-10">
                  <div className="mb-6 relative">
                    <feature.icon
                      className={`h-12 w-12 text-gray-700 transition-all duration-300 ${
                        hoveredIndex === index ? "text-black transform translate-y-[-4px]" : "group-hover:text-gray-900"
                      }`}
                      style={{
                        filter: hoveredIndex === index ? "drop-shadow(0 4px 8px rgba(0,0,0,0.1))" : "none",
                      }}
                    />
                    {/* Subtle glow effect on hover */}
                    <div
                      className={`absolute inset-0 rounded-full transition-all duration-300 ${
                        hoveredIndex === index ? "bg-black/5 scale-150 blur-xl" : "scale-100 opacity-0"
                      }`}
                    />
                  </div>

                  <h3
                    className={`text-xl font-semibold mb-4 transition-all duration-300 ${
                      hoveredIndex === index ? "text-black" : "text-gray-800 group-hover:text-gray-900"
                    }`}
                  >
                    {feature.title}
                  </h3>
                  <p
                    className={`leading-relaxed transition-all duration-300 ${
                      hoveredIndex === index ? "text-gray-700" : "text-gray-600 group-hover:text-gray-700"
                    }`}
                  >
                    {feature.description}
                  </p>

                  {/* Modern underline effect */}
                  <div className="mt-6 h-0.5 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full bg-black transition-all duration-500 ease-out ${
                        hoveredIndex === index ? "w-full" : "w-0"
                      }`}
                    ></div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
