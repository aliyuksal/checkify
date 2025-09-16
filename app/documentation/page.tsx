import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { BookOpen, Code2, Lightbulb, Users } from "lucide-react"
import Link from "next/link"

export default function DocumentationPage() {
  return (
    <div className="min-h-screen bg-[#f8f8f8]">
      <Header />

      {/* Hero Section */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-6xl font-light leading-tight tracking-tight mb-8">DOCUMENTATION</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Everything you need to know about using Checkify effectively. From getting started to advanced integrations.
          </p>
        </div>
      </section>

      {/* Documentation Categories */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Link href="/api-docs">
              <Card className="border-0 shadow-lg bg-white text-center hover:shadow-xl transition-all duration-300 cursor-pointer group">
                <CardContent className="p-8">
                  <Code2 className="h-12 w-12 mx-auto mb-6 text-blue-600 group-hover:scale-110 transition-transform duration-300" />
                  <h3 className="text-xl font-semibold mb-4">API Reference</h3>
                  <p className="text-gray-600">Complete API documentation with examples and code samples.</p>
                </CardContent>
              </Card>
            </Link>
            <Card className="border-0 shadow-lg bg-white text-center hover:shadow-xl transition-all duration-300 cursor-pointer group">
              <CardContent className="p-8">
                <BookOpen className="h-12 w-12 mx-auto mb-6 text-green-600 group-hover:scale-110 transition-transform duration-300" />
                <h3 className="text-xl font-semibold mb-4">User Guide</h3>
                <p className="text-gray-600">Step-by-step guides for using Checkify's web interface.</p>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-lg bg-white text-center hover:shadow-xl transition-all duration-300 cursor-pointer group">
              <CardContent className="p-8">
                <Lightbulb className="h-12 w-12 mx-auto mb-6 text-yellow-600 group-hover:scale-110 transition-transform duration-300" />
                <h3 className="text-xl font-semibold mb-4">Best Practices</h3>
                <p className="text-gray-600">Tips and recommendations for optimal fact-checking results.</p>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-lg bg-white text-center hover:shadow-xl transition-all duration-300 cursor-pointer group">
              <CardContent className="p-8">
                <Users className="h-12 w-12 mx-auto mb-6 text-purple-600 group-hover:scale-110 transition-transform duration-300" />
                <h3 className="text-xl font-semibold mb-4">Tutorials</h3>
                <p className="text-gray-600">Interactive tutorials and real-world use case examples.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Getting Started Section */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-light mb-16 text-center">GETTING STARTED</h2>

          <div className="space-y-12">
            <Card className="border-0 shadow-lg bg-white">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold mb-6">1. Create Your Account</h3>
                <p className="text-gray-600 mb-4">
                  Sign up for a Checkify account to get started with fact-checking. Choose from our flexible pricing
                  plans based on your needs.
                </p>
                <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                  <li>Visit our signup page and create your account</li>
                  <li>Verify your email address</li>
                  <li>Choose your subscription plan</li>
                  <li>Access your dashboard</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg bg-white">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold mb-6">2. Using the Web Interface</h3>
                <p className="text-gray-600 mb-4">
                  Our web interface makes fact-checking simple and intuitive. Just paste your text and get instant
                  results.
                </p>
                <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                  <li>Navigate to the fact-checker on our homepage</li>
                  <li>Enter the information you want to verify</li>
                  <li>Click "Check Information" to analyze</li>
                  <li>Review the results and source citations</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg bg-white">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold mb-6">3. API Integration</h3>
                <p className="text-gray-600 mb-4">
                  For developers and organizations, our API provides programmatic access to Checkify's capabilities.
                </p>
                <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                  <li>Get your API key from the dashboard</li>
                  <li>Review our API documentation</li>
                  <li>Make your first API call</li>
                  <li>Integrate into your application</li>
                </ul>
                <div className="mt-6">
                  <Link
                    href="/api-docs"
                    className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium"
                  >
                    View API Documentation →
                  </Link>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg bg-white">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold mb-6">4. Understanding Results</h3>
                <p className="text-gray-600 mb-4">
                  Learn how to interpret Checkify's verification results for maximum effectiveness.
                </p>
                <div className="grid md:grid-cols-2 gap-6 mt-6">
                  <div className="p-4 bg-green-50 rounded-lg">
                    <h4 className="font-semibold text-green-800 mb-2">True</h4>
                    <p className="text-green-700 text-sm">Information is accurate and well-supported by sources.</p>
                  </div>
                  <div className="p-4 bg-red-50 rounded-lg">
                    <h4 className="font-semibold text-red-800 mb-2">False</h4>
                    <p className="text-red-700 text-sm">Information is inaccurate or contradicted by evidence.</p>
                  </div>
                  <div className="p-4 bg-yellow-50 rounded-lg">
                    <h4 className="font-semibold text-yellow-800 mb-2">Partially True</h4>
                    <p className="text-yellow-700 text-sm">
                      Information contains both accurate and inaccurate elements.
                    </p>
                  </div>
                  <div className="p-4 bg-orange-50 rounded-lg">
                    <h4 className="font-semibold text-orange-800 mb-2">Misleading</h4>
                    <p className="text-orange-700 text-sm">Information may be technically true but lacks context.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-light mb-16 text-center">FREQUENTLY ASKED QUESTIONS</h2>

          <div className="space-y-8">
            <Card className="border-0 shadow-lg bg-white">
              <CardContent className="p-8">
                <h3 className="text-xl font-semibold mb-4">How accurate is Checkify's AI?</h3>
                <p className="text-gray-600">
                  Our AI achieves over 95% accuracy across various types of claims. However, we always recommend using
                  our results as one source among others for critical decisions.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg bg-white">
              <CardContent className="p-8">
                <h3 className="text-xl font-semibold mb-4">What languages does Checkify support?</h3>
                <p className="text-gray-600">
                  Currently, Checkify supports English with plans to expand to Spanish, French, German, and other major
                  languages in the coming months.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg bg-white">
              <CardContent className="p-8">
                <h3 className="text-xl font-semibold mb-4">How fast are the verification results?</h3>
                <p className="text-gray-600">
                  Most fact-checks are completed within 2-5 seconds. Complex claims with multiple components may take up
                  to 10 seconds for thorough analysis.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg bg-white">
              <CardContent className="p-8">
                <h3 className="text-xl font-semibold mb-4">Can I integrate Checkify into my application?</h3>
                <p className="text-gray-600">
                  Yes! Our REST API makes it easy to integrate fact-checking capabilities into any application. Check
                  our API documentation for detailed integration guides.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
