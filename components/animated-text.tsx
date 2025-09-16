"use client"

import { useState, useEffect } from "react"

interface AnimatedTextProps {
  text: string
  className?: string
  delay?: number
  speed?: number
}

export function AnimatedText({ text, className = "", delay = 0, speed = 50 }: AnimatedTextProps) {
  const [displayedText, setDisplayedText] = useState("")
  const [currentIndex, setCurrentIndex] = useState(0)
  const [hasStarted, setHasStarted] = useState(false)

  useEffect(() => {
    // Start animation after initial delay
    const startTimeout = setTimeout(() => {
      setHasStarted(true)
    }, delay)

    return () => clearTimeout(startTimeout)
  }, [delay])

  useEffect(() => {
    if (!hasStarted) return

    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayedText((prev) => prev + text[currentIndex])
        setCurrentIndex((prev) => prev + 1)
      }, speed)

      return () => clearTimeout(timeout)
    }
  }, [currentIndex, text, hasStarted, speed])

  return (
    <span className={className}>
      {displayedText.split("\n").map((line, lineIndex) => (
        <span key={lineIndex}>
          {line}
          {lineIndex < displayedText.split("\n").length - 1 && <br />}
        </span>
      ))}
      {currentIndex < text.length && <span className="animate-pulse text-gray-400">|</span>}
    </span>
  )
}
