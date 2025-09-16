import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { FactChecker } from "@/components/fact-checker"
import { StatsSection } from "@/components/stats-section"
import { EnhancedFeatures } from "@/components/enhanced-features"
import { EnhancedTestimonials } from "@/components/enhanced-testimonials"
import { WhatWeDo } from "@/components/what-we-do"
import { LiveActivityStream } from "@/components/live-activity-stream"
import { AnnouncementBanner } from "@/components/announcement-banner"
import Link from "next/link"
import { AnimatedText } from "@/components/animated-text"

export default function Page() {
  return (
    <div className="min-h-screen bg-[#f8f8f8]">
      {/* Announcement Banner */}
      <AnnouncementBanner />

      {/* Header */}
      <Header />

      {/* Hero Section */}
      <main className="relative px-6 pt-12 pb-32 overflow-hidden">
        <div
          className="absolute right-0 top-0 h-[500px] w-[500px] rounded-full bg-gradient-to-br from-pink-400 via-orange-300 to-yellow-200 opacity-70 blur-3xl animate-pulse"
          style={{
            animation: "fadeInOut 4s ease-in-out infinite",
          }}
          aria-hidden="true"
        />

        {/* Left center gradient orb - new addition */}
        <div
          className="absolute left-0 top-1/2 transform -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-gradient-to-br from-blue-400 via-purple-300 to-pink-200 opacity-60 blur-3xl"
          style={{
            animation: "fadeInOut 4s ease-in-out infinite 2s",
          }}
          aria-hidden="true"
        />

        {/* Floating elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-2 h-2 bg-black/20 rounded-full animate-float"></div>
          <div
            className="absolute top-40 right-20 w-1 h-1 bg-gray-400 rounded-full animate-float"
            style={{ animationDelay: "2s" }}
          ></div>
          <div
            className="absolute bottom-40 left-20 w-1.5 h-1.5 bg-black/30 rounded-full animate-float"
            style={{ animationDelay: "4s" }}
          ></div>
        </div>

        <div className="relative max-w-7xl mx-auto">
          <h1 className="max-w-3xl text-6xl font-light leading-tight tracking-tight">
            <AnimatedText text="WE VERIFY" className="inline-block" delay={0} />
            <br />
            <AnimatedText text="INFORMATION" className="inline-block" delay={800} />
            <br />
            <AnimatedText text="WITH AI." className="inline-block" delay={1600} />
          </h1>

          <div className="mt-24 flex justify-center">
            <div className="w-full max-w-2xl animate-scale-in" style={{ animationDelay: "2400ms" }}>
              <FactChecker />
              <p
                className="mt-8 text-sm leading-relaxed text-gray-600 text-center animate-fade-in"
                style={{ animationDelay: "2600ms" }}
              >
                WE ARE THE LEADERS IN AI-POWERED
                <br />
                FACT-CHECKING AND VERIFICATION.
              </p>
            </div>
          </div>

          {/* What We Do Section - Centered */}
          <div className="flex justify-center mt-16 animate-fade-in" style={{ animationDelay: "2800ms" }}>
            <WhatWeDo />
          </div>
        </div>
      </main>

      {/* Stats Section */}
      <StatsSection />

      {/* Live Activity Stream */}
      <LiveActivityStream />

      {/* Enhanced Features Section */}
      <EnhancedFeatures />

      {/* How It Works Section */}
      <section id="how-it-works" className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-light mb-6 animate-slide-up">HOW IT WORKS</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: "200ms" }}>
              Simple, fast, and reliable - get verified information in three easy steps
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-16">
            {[
              {
                step: "01",
                title: "Submit Information",
                description: "Enter the text, claim, or statement you want to verify into our platform.",
              },
              {
                step: "02",
                title: "AI Analysis",
                description: "Our AI analyzes the information against trusted sources and databases.",
              },
              {
                step: "03",
                title: "Get Results",
                description: "Receive detailed verification results with confidence scores and source citations.",
              },
            ].map((step, index) => (
              <div
                key={step.step}
                className="group cursor-pointer animate-scale-in"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                {/* Step Number */}
                <div className="mb-8">
                  <div className="w-16 h-16 bg-black text-white rounded-2xl flex items-center justify-center text-xl font-bold transition-all duration-300 group-hover:scale-110 group-hover:bg-gray-800">
                    {step.step}
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-4">
                  <h3 className="text-2xl font-semibold text-gray-900 transition-all duration-300 group-hover:text-black">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-lg transition-all duration-300 group-hover:text-gray-700">
                    {step.description}
                  </p>
                </div>

                {/* Progress Indicator */}
                <div className="mt-8 flex items-center space-x-2">
                  <div className="w-8 h-1 bg-black rounded-full transition-all duration-500 group-hover:w-12"></div>
                  <div className="w-2 h-1 bg-gray-200 rounded-full"></div>
                  <div className="w-2 h-1 bg-gray-200 rounded-full"></div>
                </div>

                {/* Connecting Arrow for Desktop */}
                {index < 2 && (
                  <div className="hidden md:block absolute top-8 left-full transform -translate-x-8 translate-y-8 z-10">
                    <div className="flex items-center space-x-2 text-gray-300 group-hover:text-gray-500 transition-colors duration-300">
                      <div className="w-8 h-0.5 bg-current"></div>
                      <ArrowRight className="h-4 w-4" />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="text-center mt-20">
            <div className="inline-flex items-center space-x-4 px-8 py-4 bg-gray-50 rounded-2xl">
              <div className="flex space-x-2">
                <div className="w-2 h-2 bg-black rounded-full animate-pulse"></div>
                <div
                  className="w-2 h-2 bg-gray-400 rounded-full animate-pulse"
                  style={{ animationDelay: "0.5s" }}
                ></div>
                <div className="w-2 h-2 bg-gray-300 rounded-full animate-pulse" style={{ animationDelay: "1s" }}></div>
              </div>
              <span className="text-gray-600 font-medium">Ready to get started?</span>
              <Link href="/contact">
                <Button size="sm" className="rounded-xl">
                  Try Now
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Testimonials Section */}
      <EnhancedTestimonials />

      {/* Pricing Section */}
      <section id="pricing" className="py-24 px-6 bg-white relative overflow-hidden">
        {/* Animated grid background */}
        <div className="absolute inset-0 opacity-5">
          <div className="grid grid-cols-8 gap-4 h-full">
            {Array.from({ length: 64 }).map((_, i) => (
              <div
                key={i}
                className="border border-gray-200 animate-pulse"
                style={{ animationDelay: `${i * 100}ms`, animationDuration: "3s" }}
              ></div>
            ))}
          </div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-light mb-6 animate-slide-up">SIMPLE PRICING</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: "200ms" }}>
              Choose the perfect plan for your fact-checking needs
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Starter",
                price: "$9",
                period: "/month",
                features: ["100 checks/month", "Basic AI analysis", "Email support"],
                popular: false,
              },
              {
                name: "Professional",
                price: "$29",
                period: "/month",
                features: ["1,000 checks/month", "Advanced AI analysis", "Priority support", "API access"],
                popular: true,
              },
              {
                name: "Enterprise",
                price: "Custom",
                period: "",
                features: ["Unlimited checks", "Custom AI models", "24/7 support", "White-label solution"],
                popular: false,
              },
            ].map((plan, index) => (
              <div
                key={plan.name}
                className={`relative group animate-scale-in ${plan.popular ? "scale-105" : ""}`}
                style={{ animationDelay: `${index * 200}ms` }}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-black text-white px-4 py-1 rounded-full text-sm font-medium animate-bounce-slow">
                    Most Popular
                  </div>
                )}

                <div
                  className={`h-full p-8 rounded-2xl border-2 transition-all duration-500 cursor-pointer ${
                    plan.popular
                      ? "border-black bg-black text-white shadow-2xl"
                      : "border-gray-200 bg-white hover:border-gray-400 hover:shadow-xl group-hover:scale-105"
                  }`}
                >
                  <div className="text-center">
                    <h3 className="text-2xl font-semibold mb-4 transition-all duration-300 group-hover:scale-110">
                      {plan.name}
                    </h3>
                    <div className="text-4xl font-bold mb-6 transition-all duration-300 group-hover:scale-110">
                      {plan.price}
                      <span className={`text-lg ${plan.popular ? "text-gray-300" : "text-gray-500"}`}>
                        {plan.period}
                      </span>
                    </div>
                    <ul className="space-y-3 mb-8">
                      {plan.features.map((feature, featureIndex) => (
                        <li
                          key={feature}
                          className="flex items-center justify-center animate-slide-up"
                          style={{ animationDelay: `${featureIndex * 100}ms` }}
                        >
                          <div
                            className={`w-2 h-2 rounded-full mr-3 transition-all duration-300 ${
                              plan.popular ? "bg-white" : "bg-black"
                            }`}
                          ></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Link href="/contact">
                      <Button
                        className={`w-full transition-all duration-300 group-hover:scale-105 ${
                          plan.popular
                            ? "bg-white text-black hover:bg-gray-100"
                            : "bg-black text-white hover:bg-gray-800"
                        }`}
                      >
                        {plan.name === "Enterprise" ? "Contact Sales" : "Get Started"}
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-32 h-32 border border-black rounded-full animate-spin-slow"></div>
          <div
            className="absolute bottom-20 right-20 w-24 h-24 border border-gray-400 rounded-full animate-spin-slow"
            style={{ animationDirection: "reverse", animationDelay: "2s" }}
          ></div>
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-5xl font-light mb-8 animate-slide-up">READY TO START VERIFYING?</h2>
          <p className="text-xl text-gray-600 mb-12 animate-fade-in" style={{ animationDelay: "300ms" }}>
            Join thousands of professionals who trust Checkify for accurate information verification.
          </p>
          <Link href="/contact">
            <Button
              size="lg"
              className="rounded-full px-12 py-6 text-lg transition-all duration-500 hover:scale-110 hover:shadow-2xl animate-scale-in group"
              style={{ animationDelay: "600ms" }}
            >
              Start Free Trial
              <ArrowRight className="ml-2 h-5 w-5 transition-all duration-300 group-hover:translate-x-2" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  )
}
