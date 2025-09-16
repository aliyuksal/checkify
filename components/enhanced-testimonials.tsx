"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"
import { useState, useEffect } from "react"

export function EnhancedTestimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const testimonials = [
    {
      rating: 5,
      text: "We've been using Checkify for 6 months now. It's saved our editorial team countless hours and helped us catch several misleading claims before publication.",
      name: "Sarah Johnson",
      title: "Senior Editor",
      company: "Digital News Today",
    },
    {
      rating: 5,
      text: "The API integration was straightforward, and the accuracy is impressive. We're processing about 500 fact-checks daily with 95%+ reliability.",
      name: "Dr. Michael Chen",
      title: "Data Scientist",
      company: "Research Institute",
    },
    {
      rating: 4,
      text: "Great tool for our social media monitoring. The real-time verification helps us respond quickly to misinformation trends. Support team is very responsive.",
      name: "Emma Rodriguez",
      title: "Social Media Manager",
      company: "Brand Communications",
    },
    {
      rating: 5,
      text: "As a freelance journalist, Checkify has become essential to my workflow. The source citations are detailed and the confidence scores help me make informed decisions.",
      name: "James Wilson",
      title: "Freelance Journalist",
      company: "Independent Media",
    },
    {
      rating: 4,
      text: "We implemented Checkify across our content team last quarter. The batch processing feature is particularly useful for reviewing large volumes of user-generated content.",
      name: "Lisa Park",
      title: "Content Operations Lead",
      company: "Social Platform",
    },
    {
      rating: 5,
      text: "The multi-language support has been game-changing for our international fact-checking initiatives. Spanish and French verification works just as well as English.",
      name: "Carlos Mendez",
      title: "International Editor",
      company: "Global News Network",
    },
    {
      rating: 4,
      text: "Checkify caught several false claims in our marketing materials before they went live. The business plan gives us the volume we need at a reasonable price point.",
      name: "Rachel Kim",
      title: "Marketing Director",
      company: "Tech Startup",
    },
    {
      rating: 5,
      text: "The webhook integration allows us to automatically flag suspicious content in our platform. Response times are consistently under 3 seconds, which is crucial for our use case.",
      name: "David Thompson",
      title: "Platform Engineer",
      company: "Content Management System",
    },
  ]

  // Auto-rotate testimonials every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 2) % testimonials.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [testimonials.length])

  // Get current pair of testimonials
  const getCurrentTestimonials = () => {
    const first = testimonials[currentIndex]
    const second = testimonials[(currentIndex + 1) % testimonials.length]
    return [first, second]
  }

  const currentTestimonials = getCurrentTestimonials()

  return (
    <section className="py-16 px-6 bg-gray-50">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-light mb-4">WHAT PEOPLE SAY</h2>
          <p className="text-gray-600 max-w-xl mx-auto">Real feedback from professionals using Checkify daily</p>
        </div>

        <div className="relative overflow-hidden">
          <div className="grid md:grid-cols-2 gap-8 transition-all duration-700 ease-in-out" key={currentIndex}>
            {currentTestimonials.map((testimonial, index) => (
              <Card
                key={`${currentIndex}-${index}`}
                className="border-0 shadow-lg bg-white animate-in slide-in-from-right duration-700"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <CardContent className="p-6">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>

                  <p className="text-gray-600 mb-4 leading-relaxed text-sm">"{testimonial.text}"</p>

                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-gray-300 rounded-full mr-3 flex items-center justify-center">
                      <span className="text-white font-semibold text-sm">
                        {testimonial.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </span>
                    </div>
                    <div>
                      <p className="font-semibold text-sm">{testimonial.name}</p>
                      <p className="text-xs text-gray-500">{testimonial.title}</p>
                      <p className="text-xs text-gray-400">{testimonial.company}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Progress indicators */}
        <div className="flex justify-center mt-8 space-x-2">
          {Array.from({ length: Math.ceil(testimonials.length / 2) }).map((_, index) => (
            <div
              key={index}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                Math.floor(currentIndex / 2) === index ? "bg-black" : "bg-gray-300"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
