"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Loader2,
  CheckCircle,
  XCircle,
  AlertTriangle,
  HelpCircle,
  RefreshCw,
  Link,
  Sparkles,
  FileText,
  BarChart,
} from "lucide-react"

interface Source {
  name: string
  url?: string
}

interface FactCheckResult {
  rating: "True" | "False" | "Partially True" | "Misleading" | "Unverifiable"
  confidence: number
  explanation: string
  sources: Source[]
}

export function FactChecker() {
  const [isOpen, setIsOpen] = useState(false)
  const [inputText, setInputText] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [result, setResult] = useState<FactCheckResult | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [isHovered, setIsHovered] = useState(false)

  const handleToggle = () => {
    setIsOpen(!isOpen)
    if (!isOpen) {
      setResult(null)
      setError(null)
      setInputText("")
    }
  }

  const handleCheck = async () => {
    if (!inputText.trim()) return

    setIsLoading(true)
    setError(null)
    setResult(null)

    const genericErrorMessage =
      "We're sorry, but we couldn't verify this information at the moment. Please try again in a few minutes."

    try {
      const response = await fetch("/api/fact-check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: inputText }),
      })

      if (!response.ok) {
        // Don't display server error details. Throw to trigger the generic catch block.
        throw new Error("Server error")
      }

      // Handle the stream
      const reader = response.body?.getReader()
      if (!reader) {
        throw new Error("Failed to read response stream.")
      }

      const decoder = new TextDecoder()
      let fullResponse = ""
      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        fullResponse += decoder.decode(value, { stream: true })
      }

      const finalResult = JSON.parse(fullResponse)
      setResult(finalResult)
    } catch (err: any) {
      // Set a generic, user-friendly error message for any failure.
      setError(genericErrorMessage)
    } finally {
      setIsLoading(false)
    }
  }

  const handleReset = () => {
    setInputText("")
    setResult(null)
    setError(null)
  }

  const getRatingConfig = (rating: FactCheckResult["rating"]) => {
    switch (rating) {
      case "True":
        return {
          color: "text-green-700 bg-green-100 border-green-300",
          icon: <CheckCircle className="h-6 w-6" />,
        }
      case "False":
        return {
          color: "text-red-700 bg-red-100 border-red-300",
          icon: <XCircle className="h-6 w-6" />,
        }
      case "Partially True":
        return {
          color: "text-yellow-700 bg-yellow-100 border-yellow-300",
          icon: <AlertTriangle className="h-6 w-6" />,
        }
      case "Misleading":
        return {
          color: "text-orange-700 bg-orange-100 border-orange-300",
          icon: <AlertTriangle className="h-6 w-6" />,
        }
      case "Unverifiable":
        return {
          color: "text-gray-700 bg-gray-100 border-gray-300",
          icon: <HelpCircle className="h-6 w-6" />,
        }
      default:
        return {
          color: "text-gray-700 bg-gray-100 border-gray-300",
          icon: <HelpCircle className="h-6 w-6" />,
        }
    }
  }

  return (
    <div className="w-full flex flex-col items-center">
      <div className="relative group" onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
        <Button
          variant="outline"
          className={`relative rounded-full border-2 px-12 py-6 text-lg font-medium bg-white hover:bg-black hover:text-white transition-all duration-500 transform group ${
            isHovered ? "scale-110 shadow-2xl border-black" : "scale-100 shadow-lg border-gray-300 hover:border-black"
          } ${isOpen ? "bg-black text-white border-black" : ""}`}
          onClick={handleToggle}
        >
          <span className="relative z-10 flex items-center space-x-3">
            <span className={`transition-all duration-300 ${isOpen ? "rotate-180" : ""}`}>{isOpen ? "✕" : "✓"}</span>
            <span>TRY CHECKIFY NOW</span>
          </span>
        </Button>
      </div>

      <div
        className={`w-full max-w-3xl overflow-hidden transition-all duration-700 ease-out ${
          isOpen
            ? "max-h-[1200px] opacity-100 mt-12 transform translate-y-0"
            : "max-h-0 opacity-0 transform -translate-y-8"
        }`}
      >
        <Card
          className={`border-0 shadow-2xl bg-white/80 backdrop-blur-lg transition-all duration-500 ${
            isOpen ? "scale-100 rotate-0" : "scale-95 rotate-1"
          }`}
        >
          <CardContent className="p-8">
            <h3
              className={`text-2xl font-light mb-6 text-center transition-all duration-500 ${
                isOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
              style={{ transitionDelay: "200ms" }}
            >
              Verify Information with AI
            </h3>

            {!result && !error && (
              <div
                className={`space-y-6 transition-all duration-500 ${isOpen ? "opacity-100" : "opacity-0"}`}
                style={{ transitionDelay: "400ms" }}
              >
                <textarea
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Enter a claim, statement, or question to verify..."
                  className="w-full min-h-[150px] p-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-black/10 focus:border-black transition-all duration-300 resize-none text-lg bg-white"
                  disabled={isLoading}
                />
                <Button
                  onClick={handleCheck}
                  disabled={!inputText.trim() || isLoading}
                  className="w-full py-4 text-lg font-medium"
                >
                  {isLoading ? (
                    <div className="flex items-center justify-center space-x-3">
                      <Loader2 className="h-5 w-5 animate-spin" />
                      <span>Consulting AI Fact-Checker...</span>
                    </div>
                  ) : (
                    <span className="flex items-center justify-center space-x-2">
                      <Sparkles className="h-5 w-5" />
                      <span>Check Information</span>
                    </span>
                  )}
                </Button>
              </div>
            )}

            {error && (
              <div className="space-y-6 text-center animate-in fade-in duration-500">
                <div className="p-6 bg-red-50 border-2 border-red-200 rounded-xl">
                  <XCircle className="h-12 w-12 mx-auto text-red-500 mb-4" />
                  <h4 className="text-xl font-semibold text-red-800 mb-2">Verification Failed</h4>
                  <p className="text-red-700">{error}</p>
                </div>
                <Button onClick={handleReset} variant="outline" className="w-full py-4 bg-transparent">
                  <RefreshCw className="mr-2 h-5 w-5" />
                  Try Again
                </Button>
              </div>
            )}

            {result && (
              <div className="space-y-8 animate-in fade-in-50 duration-700">
                {/* Rating and Confidence */}
                <div className={`p-6 rounded-xl border-2 ${getRatingConfig(result.rating).color}`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      {getRatingConfig(result.rating).icon}
                      <span className="text-2xl font-bold">{result.rating}</span>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium opacity-80">Confidence</div>
                      <div className="text-2xl font-bold">{result.confidence}%</div>
                    </div>
                  </div>
                  <div className="w-full bg-black/10 rounded-full h-2.5 mt-4">
                    <div className="bg-current h-2.5 rounded-full" style={{ width: `${result.confidence}%` }}></div>
                  </div>
                </div>

                {/* Explanation */}
                <div className="p-6 bg-gray-50 rounded-xl border">
                  <h4 className="flex items-center text-lg font-semibold mb-3 text-gray-800">
                    <FileText className="mr-2 h-5 w-5" />
                    Explanation
                  </h4>
                  <p className="text-gray-700 leading-relaxed">{result.explanation}</p>
                </div>

                {/* Sources */}
                {result.sources && result.sources.length > 0 && (
                  <div className="p-6 bg-gray-50 rounded-xl border">
                    <h4 className="flex items-center text-lg font-semibold mb-4 text-gray-800">
                      <BarChart className="mr-2 h-5 w-5" />
                      Sources
                    </h4>
                    <ul className="space-y-3">
                      {result.sources.map((source, index) => (
                        <li key={index} className="flex items-center">
                          <Link className="h-4 w-4 mr-3 text-gray-500 flex-shrink-0" />
                          {source.url ? (
                            <a
                              href={source.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-blue-600 hover:underline truncate"
                            >
                              {source.name}
                            </a>
                          ) : (
                            <span className="text-gray-800">{source.name}</span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <Button onClick={handleReset} variant="outline" className="w-full py-4 bg-transparent">
                  <RefreshCw className="mr-2 h-5 w-5" />
                  Check Another Claim
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
