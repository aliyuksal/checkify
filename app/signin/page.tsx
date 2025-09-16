"use client"

import type React from "react"
import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Eye, EyeOff, AlertCircle, Mail, Lock, ArrowLeft, CheckCircle } from "lucide-react"
import Link from "next/link"

export default function SignInPage() {
  const [view, setView] = useState<"signin" | "forgot_password">("signin")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [resetMessage, setResetMessage] = useState("")

  const handleSignInSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setError("Incorrect password. Please try again.")
    setIsLoading(false)
  }

  const handleGoogleSignIn = async () => {
    setError("")
    const button = document.getElementById("google-signin-btn")
    if (button) button.textContent = "Connecting..."
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setError("Our authentication system is temporarily unavailable. Please try again later.")
    if (button) button.textContent = "Continue with Google"
  }

  const handleForgotPasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setResetMessage("")
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setResetMessage("If an account with that email exists, a password reset link has been sent.")
    setIsLoading(false)
  }

  const resetFormState = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    setView("signin")
    setError("")
    setResetMessage("")
    setEmail("")
    setPassword("")
  }

  return (
    <div className="min-h-screen bg-[#f8f8f8]">
      <Header />

      <div className="flex items-center justify-center min-h-[calc(100vh-200px)] px-6 py-12">
        <div className="w-full max-w-md">
          {view === "signin" && (
            <>
              <div className="text-center mb-8">
                <h1 className="text-4xl font-light mb-4">SIGN IN</h1>
                <p className="text-gray-600">Welcome back to Checkify</p>
              </div>
              <Card className="border-0 shadow-xl bg-white">
                <CardContent className="p-8">
                  <form onSubmit={handleSignInSubmit} className="space-y-6">
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <input
                          type="email"
                          id="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent transition-all duration-300"
                          placeholder="Enter your email"
                          required
                        />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                        Password
                      </label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <input
                          type={showPassword ? "text" : "password"}
                          id="password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent transition-all duration-300"
                          placeholder="Enter your password"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors duration-300"
                        >
                          {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                        </button>
                      </div>
                    </div>
                    {error && (
                      <div className="flex items-center space-x-2 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 animate-in slide-in-from-top-2 duration-300">
                        <AlertCircle className="h-4 w-4 flex-shrink-0" />
                        <span className="text-sm">{error}</span>
                      </div>
                    )}
                    <div className="flex items-center justify-between">
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          className="h-4 w-4 text-black focus:ring-black border-gray-300 rounded transition-colors duration-300"
                        />
                        <span className="ml-2 text-sm text-gray-600">Remember me</span>
                      </label>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault()
                          setView("forgot_password")
                        }}
                        className="text-sm text-black hover:underline transition-all duration-300"
                      >
                        Forgot password?
                      </button>
                    </div>
                    <Button
                      type="submit"
                      disabled={isLoading || !email || !password}
                      className="w-full py-3 text-lg font-medium transition-all duration-300 hover:scale-105 disabled:scale-100 disabled:opacity-50"
                    >
                      {isLoading ? (
                        <div className="flex items-center justify-center space-x-2">
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          <span>Signing In...</span>
                        </div>
                      ) : (
                        "Sign In"
                      )}
                    </Button>
                  </form>
                  <div className="my-6 flex items-center">
                    <div className="flex-1 border-t border-gray-300"></div>
                    <span className="px-4 text-sm text-gray-500">or</span>
                    <div className="flex-1 border-t border-gray-300"></div>
                  </div>
                  <div className="space-y-3">
                    <Button
                      id="google-signin-btn"
                      variant="outline"
                      className="w-full py-3 border-2 hover:bg-gray-50 transition-all duration-300 hover:scale-105 bg-transparent"
                      onClick={handleGoogleSignIn}
                    >
                      <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
                        <path
                          fill="currentColor"
                          d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                        />
                        <path
                          fill="currentColor"
                          d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                        />
                        <path
                          fill="currentColor"
                          d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                        />
                        <path
                          fill="currentColor"
                          d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                        />
                      </svg>
                      Continue with Google
                    </Button>
                  </div>
                </CardContent>
              </Card>
              <div className="text-center mt-8">
                <p className="text-gray-600">
                  Don't have an account?{" "}
                  <Link href="/signup" className="text-black font-medium hover:underline transition-all duration-300">
                    Sign up for free
                  </Link>
                </p>
              </div>
            </>
          )}

          {view === "forgot_password" && (
            <>
              <div className="text-center mb-8">
                <h1 className="text-4xl font-light mb-4">Reset Password</h1>
                <p className="text-gray-600">Enter your email to receive a reset link.</p>
              </div>
              <Card className="border-0 shadow-xl bg-white">
                <CardContent className="p-8">
                  <form onSubmit={handleForgotPasswordSubmit} className="space-y-6">
                    <div>
                      <label htmlFor="reset-email" className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <input
                          type="email"
                          id="reset-email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent transition-all duration-300"
                          placeholder="Enter your email"
                          required
                        />
                      </div>
                    </div>
                    {resetMessage && (
                      <div className="flex items-center space-x-2 p-3 bg-green-50 border border-green-200 rounded-lg text-green-700 animate-in slide-in-from-top-2 duration-300">
                        <CheckCircle className="h-4 w-4 flex-shrink-0" />
                        <span className="text-sm">{resetMessage}</span>
                      </div>
                    )}
                    <Button
                      type="submit"
                      disabled={isLoading || !email}
                      className="w-full py-3 text-lg font-medium transition-all duration-300 hover:scale-105 disabled:scale-100 disabled:opacity-50"
                    >
                      {isLoading ? (
                        <div className="flex items-center justify-center space-x-2">
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          <span>Sending...</span>
                        </div>
                      ) : (
                        "Send Reset Link"
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
              <div className="text-center mt-8">
                <button
                  onClick={resetFormState}
                  className="text-black font-medium hover:underline transition-all duration-300 flex items-center justify-center w-full"
                >
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Sign In
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      <Footer />
    </div>
  )
}
