import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Users, Target, Award, Lightbulb, Clock } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#f8f8f8]">
      <Header />

      {/* Hero Section */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-6xl font-light leading-tight tracking-tight mb-8">
            ABOUT
            <br />
            CHECKIFY
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We're on a mission to combat misinformation and help people make informed decisions through cutting-edge AI
            technology.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-light mb-8">OUR MISSION</h2>
              <p className="text-lg text-gray-600 mb-6">
                In an era of information overload and misinformation, Checkify stands as a beacon of truth. We believe
                everyone deserves access to accurate, verified information to make informed decisions.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                Our advanced AI technology processes millions of data points to provide real-time fact-checking and
                source verification, empowering individuals and organizations worldwide.
              </p>
              <p className="text-lg text-gray-600">
                Founded in 2024, we're committed to building the most reliable and accessible fact-checking platform
                available today.
              </p>
            </div>
            <div className="relative">
              <div className="w-full h-64 bg-gradient-to-br from-pink-400 via-orange-300 to-yellow-200 rounded-lg opacity-70"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-light mb-16 text-center">OUR VALUES</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="border-0 shadow-lg bg-white text-center">
              <CardContent className="p-8">
                <Target className="h-12 w-12 mx-auto mb-6 text-gray-700" />
                <h3 className="text-xl font-semibold mb-4">Accuracy</h3>
                <p className="text-gray-600">
                  We prioritize precision and reliability in every verification we perform.
                </p>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-lg bg-white text-center">
              <CardContent className="p-8">
                <Users className="h-12 w-12 mx-auto mb-6 text-gray-700" />
                <h3 className="text-xl font-semibold mb-4">Transparency</h3>
                <p className="text-gray-600">Our processes are open and our sources are always cited and verifiable.</p>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-lg bg-white text-center">
              <CardContent className="p-8">
                <Lightbulb className="h-12 w-12 mx-auto mb-6 text-gray-700" />
                <h3 className="text-xl font-semibold mb-4">Innovation</h3>
                <p className="text-gray-600">
                  We continuously improve our AI technology to stay ahead of misinformation.
                </p>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-lg bg-white text-center">
              <CardContent className="p-8">
                <Award className="h-12 w-12 mx-auto mb-6 text-gray-700" />
                <h3 className="text-xl font-semibold mb-4">Excellence</h3>
                <p className="text-gray-600">We strive for the highest standards in everything we do.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-light mb-16 text-center">OUR STORY</h2>
          <div className="space-y-12">
            <div className="text-center">
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                Checkify was founded in 2024 by a team of AI researchers and technology experts who recognized the
                urgent need for reliable, automated fact-checking solutions. What started as a vision to combat
                misinformation has quickly evolved into a comprehensive platform serving users worldwide.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
              <div className="text-center">
                <div className="text-4xl font-bold text-gray-800 mb-4">2024</div>
                <div className="text-lg font-semibold text-gray-700 mb-4">Founded</div>
                <p className="text-gray-600">
                  Checkify was established with a focus on developing advanced AI algorithms for automated
                  fact-checking. We launched our initial platform and began serving our first customers with reliable
                  information verification.
                </p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-gray-800 mb-4">2025</div>
                <div className="text-lg font-semibold text-gray-700 mb-4">Expansion Goals</div>
                <p className="text-gray-600">
                  Our expansion aims include enhancing our AI capabilities, introducing multi-language support, and
                  scaling our infrastructure to serve a growing global user base with even faster and more accurate
                  results.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-light mb-8">OUR TECHNOLOGY</h2>
          <p className="text-lg text-gray-600 mb-12">
            Built on cutting-edge AI and machine learning technologies, our platform combines multiple verification
            approaches to deliver the most accurate results possible.
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="border-0 shadow-lg bg-white text-left">
              <CardContent className="p-8">
                <Clock className="h-8 w-8 mb-4 text-gray-700" />
                <h3 className="text-xl font-semibold mb-4">Real-Time Processing</h3>
                <p className="text-gray-600">
                  Our distributed computing infrastructure processes verification requests in under 2 seconds, enabling
                  real-time fact-checking for live content and social media monitoring.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg bg-white text-left">
              <CardContent className="p-8">
                <Target className="h-8 w-8 mb-4 text-gray-700" />
                <h3 className="text-xl font-semibold mb-4">Multi-Source Verification</h3>
                <p className="text-gray-600">
                  We cross-reference claims against thousands of trusted sources including academic databases,
                  government records, and verified news outlets to ensure comprehensive verification.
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
