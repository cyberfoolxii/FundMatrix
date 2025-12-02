'use client'
import { Button } from "@/app/components/ui/button"
import { ArrowRight, Users, Globe, Shield, Rocket } from "lucide-react"
import { useRouter } from "next/navigation"

export default function AboutPage() {
  const router = useRouter()
  const features = [
    {
      icon: <Users className="w-8 h-8 text-primary" />,
      title: "Strong Community",
      description: "Connect with thousands of investors and blockchain projects worldwide"
    },
    {
      icon: <Globe className="w-8 h-8 text-primary" />,
      title: "Globalization",
      description: "Multi-language and multi-currency support for the international community"
    },
    {
      icon: <Shield className="w-8 h-8 text-primary" />,
      title: "Maximum Security",
      description: "Audited smart contracts, multi-layer security for every transaction"
    },
    {
      icon: <Rocket className="w-8 h-8 text-primary" />,
      title: "Continuous Innovation",
      description: "Constantly updated and improved to deliver the best experience"
    }
  ]

  return (
    <div className="min-h-screen text-foreground">
      {/* Hero Section - Full Width */}
      <div className="bg-gradient-to-r from-brand-600/20 via-brand-500/20 to-brand-400/20 rounded-2xl p-12 mb-12 border border-brand-400/50">
        <div className="text-center space-y-6">
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-brand-600 to-brand-500 bg-clip-text text-transparent">
            FundMatrix
          </h1>
          <p className="text-xl text-brand-700 max-w-3xl mx-auto">
            The next-generation blockchain-powered fundraising platform, enabling projects and investors to thrive in a decentralized ecosystem
          </p>
          <div className="flex flex-wrap gap-4 justify-center pt-6">
            <button onClick={() => router.push('/projects')} className="px-8 py-3 bg-brand-500 text-white rounded-xl hover:bg-brand-600 transition-all font-medium">
              Explore Projects
            </button>
            <button onClick={() => router.push('/create-project')} className="px-8 py-3 bg-white/20 text-brand-700 rounded-xl hover:bg-white/30 transition-all font-medium border border-white/30">
              Launch Campaign
            </button>
          </div>
        </div>
      </div>

      {/* Mission Section - Two Column */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        <div className="bg-card/80 backdrop-blur-sm border border-white/20 rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl font-bold text-brand-700 mb-4">Our Mission</h2>
          <p className="text-brand-600 leading-relaxed mb-4">
            FundMatrix empowers innovators worldwide to bring their ideas to life through transparent, decentralized crowdfunding. We believe in removing barriers to opportunity.
          </p>
          <p className="text-brand-600 leading-relaxed">
            By leveraging blockchain technology, we create a secure, transparent platform where creators and supporters can connect directly, without intermediaries or unnecessary fees.
          </p>
        </div>

        <div className="bg-gradient-to-br from-brand-500 to-brand-600 rounded-2xl p-8 shadow-lg text-white">
          <h2 className="text-3xl font-bold mb-4">Our Vision</h2>
          <p className="leading-relaxed mb-4">
            We envision a world where anyone with a great idea can access global capital, and investors can support projects they believe in—instantly and securely.
          </p>
          <p className="leading-relaxed">
            By combining the power of Web3, smart contracts, and community, we're building the future of decentralized finance.
          </p>
        </div>
      </div>

      {/* Features Grid - 2x2 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        {features.slice(0, 4).map((feature, index) => (
          <div 
            key={index}
            className="group relative glass p-8 rounded-2xl border border-white/30 shadow-soft hover:shadow-glass transition-all duration-300 hover:-translate-y-2 hover:scale-[1.02]"
          >
            <div className="relative z-10">
              <div className="mb-6 flex items-center justify-center w-16 h-16 mx-auto bg-brand-100 rounded-full group-hover:bg-brand-200 transition-all duration-300">
                <div className="group-hover:scale-110 transition-transform duration-300 text-brand-600">
                  {feature.icon}
                </div>
              </div>
              <h3 className="text-xl font-bold mb-4 text-brand-700 group-hover:text-brand-900 transition-colors duration-300 text-center">
                {feature.title}
              </h3>
              <p className="text-brand-600 group-hover:text-brand-700 transition-colors duration-300 text-center">
                {feature.description}
              </p>
            </div>
            <div className="absolute inset-0 bg-gradient-to-br from-brand-300/5 to-brand-200/0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </div>
        ))}
      </div>

      {/* Stats Section - 4 Column */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
        <div className="bg-card/80 backdrop-blur-sm border border-white/20 rounded-2xl p-6 text-center shadow-lg">
          <div className="text-4xl font-bold text-brand-600 mb-2">100+</div>
          <div className="text-sm text-brand-700 font-medium">Successful Projects</div>
        </div>
        <div className="bg-card/80 backdrop-blur-sm border border-white/20 rounded-2xl p-6 text-center shadow-lg">
          <div className="text-4xl font-bold text-brand-600 mb-2">$10M+</div>
          <div className="text-sm text-brand-700 font-medium">Total Funds Raised</div>
        </div>
        <div className="bg-card/80 backdrop-blur-sm border border-white/20 rounded-2xl p-6 text-center shadow-lg">
          <div className="text-4xl font-bold text-brand-600 mb-2">50K+</div>
          <div className="text-sm text-brand-700 font-medium">Investors</div>
        </div>
        <div className="bg-card/80 backdrop-blur-sm border border-white/20 rounded-2xl p-6 text-center shadow-lg">
          <div className="text-4xl font-bold text-brand-600 mb-2">20+</div>
          <div className="text-sm text-brand-700 font-medium">Countries</div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-brand-500 to-brand-600 rounded-2xl p-12 text-center text-white shadow-lg">
        <h2 className="text-3xl font-bold mb-4">Ready to Join FundMatrix?</h2>
        <p className="text-lg text-white/90 max-w-2xl mx-auto mb-8">
          Start your journey in decentralized fundraising. Whether you're a creator with a vision or an investor seeking opportunities, FundMatrix welcomes you.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => router.push('/projects')}
            className="px-8 py-3 bg-white text-brand-600 rounded-lg font-medium hover:bg-white/90 transition-all hover:shadow-lg"
          >
            Explore Projects
          </button>
          <button
            onClick={() => router.push('/create-project')}
            className="px-8 py-3 bg-white/20 text-white rounded-lg font-medium border border-white/30 hover:bg-white/30 transition-all"
          >
            Create Your Project
          </button>
        </div>
      </div>
    </div>
  )
}