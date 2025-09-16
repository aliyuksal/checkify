"use client"

import { useState } from "react"

export function WhatWeDo() {
  const [isExpanded, setIsExpanded] = useState(false)

  const handleToggle = () => {
    setIsExpanded(!isExpanded)
  }

  return (
    <div className="text-center">
      {/* What We Do Button */}
      <div className="flex items-center justify-center space-x-2 group cursor-pointer" onClick={handleToggle}>
        <span className="text-sm transition-all duration-300 group-hover:text-gray-600">WHAT WE DO</span>
        <span className="h-px w-12 bg-black transition-all duration-500 group-hover:w-16 group-hover:bg-gray-600"></span>
        <span className={`text-sm transition-all duration-300 ${isExpanded ? "rotate-180" : "rotate-0"}`}>
          {isExpanded ? "−" : "+"}
        </span>
      </div>

      {/* Expandable Explanation */}
      <div
        className={`overflow-hidden transition-all duration-500 ease-out ${
          isExpanded ? "max-h-96 opacity-100 mt-8" : "max-h-0 opacity-0 mt-0"
        }`}
      >
        <div className="max-w-xl mx-auto">
          <p className="text-sm leading-relaxed text-gray-600 animate-fade-in">
            Checkify uses advanced AI technology to verify facts, check sources, and validate information accuracy. We
            help individuals and organizations make informed decisions by providing reliable, AI-powered fact-checking
            services.
          </p>
        </div>
      </div>
    </div>
  )
}
