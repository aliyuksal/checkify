import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Code, Key, Zap, Shield } from "lucide-react"

export default function ApiDocsPage() {
  return (
    <div className="min-h-screen bg-[#f8f8f8]">
      <Header />

      {/* Hero Section */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-6xl font-light leading-tight tracking-tight mb-8">
            API
            <br />
            DOCUMENTATION
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Integrate Checkify's powerful AI fact-checking capabilities directly into your applications with our simple
            and robust API.
          </p>
        </div>
      </section>

      {/* Quick Start Section */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-light mb-16 text-center">QUICK START</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="border-0 shadow-lg bg-white text-center">
              <CardContent className="p-8">
                <Key className="h-12 w-12 mx-auto mb-6 text-blue-600" />
                <h3 className="text-xl font-semibold mb-4">Get API Key</h3>
                <p className="text-gray-600">Sign up and get your API key from the dashboard.</p>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-lg bg-white text-center">
              <CardContent className="p-8">
                <Code className="h-12 w-12 mx-auto mb-6 text-green-600" />
                <h3 className="text-xl font-semibold mb-4">Make Request</h3>
                <p className="text-gray-600">Send your first fact-checking request to our endpoint.</p>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-lg bg-white text-center">
              <CardContent className="p-8">
                <Zap className="h-12 w-12 mx-auto mb-6 text-yellow-600" />
                <h3 className="text-xl font-semibold mb-4">Get Results</h3>
                <p className="text-gray-600">Receive instant verification results with confidence scores.</p>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-lg bg-white text-center">
              <CardContent className="p-8">
                <Shield className="h-12 w-12 mx-auto mb-6 text-purple-600" />
                <h3 className="text-xl font-semibold mb-4">Scale Up</h3>
                <p className="text-gray-600">Integrate into production with enterprise-grade reliability.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* API Reference Section */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-light mb-16 text-center">API REFERENCE</h2>

          <div className="space-y-12">
            {/* Authentication */}
            <Card className="border-0 shadow-lg bg-white">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold mb-6">Authentication</h3>
                <p className="text-gray-600 mb-6">
                  All API requests require authentication using your API key in the Authorization header.
                </p>
                <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm overflow-x-auto">
                  <div>curl -X POST https://api.checkify.net/v1/fact-check \</div>
                  <div className="ml-4">-H "Authorization: Bearer YOUR_API_KEY" \</div>
                  <div className="ml-4">-H "Content-Type: application/json" \</div>
                  <div className="ml-4">-d '{'text": "Your claim to verify'}'</div>
                </div>
              </CardContent>
            </Card>

            {/* Fact Check Endpoint */}
            <Card className="border-0 shadow-lg bg-white">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold mb-6">Fact Check</h3>
                <div className="mb-6">
                  <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium mr-3">
                    POST
                  </span>
                  <code className="text-gray-700">/v1/fact-check</code>
                </div>
                <p className="text-gray-600 mb-6">Verify the accuracy of a given text or claim.</p>

                <h4 className="text-lg font-semibold mb-4">Request Body</h4>
                <div className="bg-gray-50 p-4 rounded-lg mb-6">
                  <pre className="text-sm text-gray-700">
                    {`{
  "text": "string (required)",
  "sources": ["string"] (optional),
  "language": "string" (optional, default: "en")
}`}
                  </pre>
                </div>

                <h4 className="text-lg font-semibold mb-4">Response</h4>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <pre className="text-sm text-gray-700">
                    {`{
  "rating": "True|False|Partially True|Misleading",
  "confidence": 95,
  "explanation": "Detailed explanation...",
  "sources": ["Source 1", "Source 2"],
  "processing_time": 1.2
}`}
                  </pre>
                </div>
              </CardContent>
            </Card>

            {/* Rate Limits */}
            <Card className="border-0 shadow-lg bg-white">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold mb-6">Rate Limits</h3>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600 mb-2">100</div>
                    <div className="text-sm text-gray-600">Requests/hour</div>
                    <div className="text-xs text-gray-500 mt-1">Starter Plan</div>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600 mb-2">1,000</div>
                    <div className="text-sm text-gray-600">Requests/hour</div>
                    <div className="text-xs text-gray-500 mt-1">Professional Plan</div>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <div className="text-2xl font-bold text-purple-600 mb-2">Unlimited</div>
                    <div className="text-sm text-gray-600">Requests/hour</div>
                    <div className="text-xs text-gray-500 mt-1">Enterprise Plan</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Error Codes */}
            <Card className="border-0 shadow-lg bg-white">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold mb-6">Error Codes</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <span className="font-mono text-sm bg-red-100 text-red-800 px-2 py-1 rounded">400</span>
                      <span className="ml-3 font-medium">Bad Request</span>
                    </div>
                    <span className="text-gray-600 text-sm">Invalid request format</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <span className="font-mono text-sm bg-red-100 text-red-800 px-2 py-1 rounded">401</span>
                      <span className="ml-3 font-medium">Unauthorized</span>
                    </div>
                    <span className="text-gray-600 text-sm">Invalid API key</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <span className="font-mono text-sm bg-red-100 text-red-800 px-2 py-1 rounded">429</span>
                      <span className="ml-3 font-medium">Too Many Requests</span>
                    </div>
                    <span className="text-gray-600 text-sm">Rate limit exceeded</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <span className="font-mono text-sm bg-red-100 text-red-800 px-2 py-1 rounded">500</span>
                      <span className="ml-3 font-medium">Internal Server Error</span>
                    </div>
                    <span className="text-gray-600 text-sm">Server error</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
