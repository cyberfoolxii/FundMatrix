'use client'

import { Button } from "@/app/components/ui/button"
import { ArrowRight, Wallet, Shield, Users, Coins, ChartBar, Globe } from "lucide-react"
import { useRouter } from "next/navigation"
import { useState } from "react"

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const FeatureCard = ({ icon, title, description }: FeatureCardProps) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className={`relative glass border border-white/30 rounded-2xl p-6 overflow-hidden transition-all duration-300 ${
        isHovered ? "transform scale-[1.02] shadow-glass" : "shadow-soft"
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {isHovered && (
        <div className="absolute inset-0 bg-gradient-to-r from-brand-200/10 to-brand-300/10 rounded-2xl" />
      )}
      <div className="relative z-10">
        <div className="bg-brand-100 rounded-lg p-3 w-12 h-12 flex items-center justify-center mb-4 text-brand-600">
          {icon}
        </div>
        <h3 className="text-xl font-semibold text-brand-700 mb-2">{title}</h3>
        <p className="text-brand-600">{description}</p>
      </div>
    </div>
  );
};

export default function FeaturesPage() {
  const router = useRouter()

  const features = [
    {
      icon: <Wallet className="w-6 h-6" />,
      title: "Integrated Wallet",
      description: "Seamlessly connect your Web3 wallet for instant, secure access and transaction management."
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Blockchain Security",
      description: "Audited smart contracts and cryptographic verification ensure total transparency and safety."
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Global Community",
      description: "Join thousands of innovators and investors in a thriving decentralized ecosystem."
    },
    {
      icon: <Coins className="w-6 h-6" />,
      title: "Multi-Crypto Support",
      description: "Transact in multiple cryptocurrencies with real-time rates and minimal fees."
    },
    {
      icon: <ChartBar className="w-6 h-6" />,
      title: "Real-Time Analytics",
      description: "Live funding progress, investor insights, and performance metrics at your fingertips."
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: "Fully Decentralized",
      description: "No intermediaries, no gatekeepers—pure peer-to-peer fundraising on the blockchain."
    }
  ]

  return (
    <div className="min-h-screen text-foreground">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-brand-600/20 via-brand-500/20 to-brand-400/20 rounded-2xl p-12 mb-12 border border-brand-400/50">
        <div className="text-center space-y-6">
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-brand-600 to-brand-500 bg-clip-text text-transparent">
            Platform Features
          </h1>
          <p className="text-xl text-brand-700 max-w-3xl mx-auto">
            Built for innovation and security. Discover the powerful features that make FundMatrix the ultimate decentralized fundraising platform.
          </p>
        </div>
      </div>

      {/* Two Column Alternating Layout */}
      <div className="space-y-12 mb-12">
        {/* Feature 1 - Left Image, Right Text */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="bg-gradient-to-br from-brand-400/20 to-brand-300/20 rounded-2xl p-8 border border-brand-400/50 h-80 flex items-center justify-center">
            <Wallet className="w-32 h-32 text-brand-500 opacity-50" />
          </div>
          <div className="bg-card/80 backdrop-blur-sm border border-white/20 rounded-2xl p-8 shadow-lg">
            <h2 className="text-3xl font-bold text-brand-700 mb-4">Integrated Wallet</h2>
            <p className="text-brand-600 leading-relaxed mb-4">
              Seamlessly connect your Web3 wallet for instant, secure access and transaction management.
            </p>
            <button className="px-6 py-2 bg-brand-500 text-white rounded-lg hover:bg-brand-600 transition-all font-medium">
              Learn More
            </button>
          </div>
        </div>

        {/* Feature 2 - Right Image, Left Text */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center lg:auto-cols-auto">
          <div className="bg-card/80 backdrop-blur-sm border border-white/20 rounded-2xl p-8 shadow-lg lg:order-2">
            <h2 className="text-3xl font-bold text-brand-700 mb-4">Blockchain Security</h2>
            <p className="text-brand-600 leading-relaxed mb-4">
              Audited smart contracts and cryptographic verification ensure total transparency and safety.
            </p>
            <button className="px-6 py-2 bg-brand-500 text-white rounded-lg hover:bg-brand-600 transition-all font-medium">
              Learn More
            </button>
          </div>
          <div className="bg-gradient-to-br from-brand-400/20 to-brand-300/20 rounded-2xl p-8 border border-brand-400/50 h-80 flex items-center justify-center lg:order-1">
            <Shield className="w-32 h-32 text-brand-500 opacity-50" />
          </div>
        </div>
      </div>

      {/* Features Grid - 3 Column */}
      <div className="mb-12">
        <h2 className="text-3xl font-bold text-brand-700 text-center mb-8">More Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.slice(2).map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-brand-500 to-brand-600 rounded-2xl p-12 text-center text-white shadow-lg">
        <h2 className="text-3xl font-bold mb-4">Ready to Launch Your Project?</h2>
        <p className="text-lg text-white/90 max-w-2xl mx-auto mb-8">
          Experience the power of decentralized fundraising with FundMatrix.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => router.push('/create-project')}
            className="px-8 py-3 bg-white text-brand-600 rounded-lg font-medium hover:bg-white/90 transition-all hover:shadow-lg"
          >
            Create Project
          </button>
          <button
            onClick={() => router.push('/projects')}
            className="px-8 py-3 bg-white/20 text-white rounded-lg font-medium border border-white/30 hover:bg-white/30 transition-all"
          >
            Explore Projects
          </button>
        </div>
      </div>
    </div>
  )
} 
