'use client'

import { Button } from "@/app/components/ui/button"
import { FaBook, FaNewspaper, FaQuestionCircle, FaHeadset, FaArrowRight } from "react-icons/fa"
import { motion } from "framer-motion"
import Link from "next/link"
import { useRouter } from "next/navigation"

const supportResources = [
  {
    title: "Documentation",
    description: "Comprehensive guides to get started with FundMatrix—from wallet setup to launching projects and managing campaigns.",
    icon: FaBook,
    features: [
      "Getting Started Guide",
      "API & Smart Contract Docs",
      "Integration Guides",
    ],
    link: "/docs"
  },
  {
    title: "Blog",
    description: "Latest news, tutorials, and industry insights on decentralized fundraising and blockchain innovation.",
    icon: FaNewspaper,
    features: [
      "Platform Updates",
      "Success Stories",
      "Market Analysis",
    ],
    link: "/blog"
  },
  {
    title: "FAQ",
    description: "Quick answers to questions about using FundMatrix, security, and the DeFi crowdfunding process.",
    icon: FaQuestionCircle,
    features: [
      "Common Questions",
      "Troubleshooting Tips",
      "How to Invest",
    ],
    link: "/faq"
  },
  {
    title: "Support",
    description: "Our dedicated team is here to help you succeed on FundMatrix with expert guidance and support.",
    icon: FaHeadset,
    features: [
      "24/7 Availability",
      "Live Chat & Email",
      "Priority Assistance",
    ],
    link: "/support"
  }
]

const ResourceCard = ({ title, description, icon: Icon, features, link }: any) => {
  return (
    <motion.div 
      whileHover={{ scale: 1.02 }}
      className="glass border border-white/30 rounded-2xl p-6 space-y-4 shadow-soft hover:shadow-glass transition-all duration-300"
    >
      <div className="flex items-center gap-4">
        <div className="p-3 bg-brand-100 rounded-lg text-brand-600">
          <Icon className="w-6 h-6" />
        </div>
        <h3 className="text-xl font-semibold text-brand-700">{title}</h3>
      </div>
      
      <p className="text-brand-600">{description}</p>
      
      <ul className="space-y-2">
        {features.map((feature: any, index: any) => (
          <li key={index} className="flex items-center gap-2 text-sm text-brand-600">
            <span className="w-1.5 h-1.5 bg-brand-500 rounded-full" />
            {feature}
          </li>
        ))}
      </ul>

      <Link 
        href={link}
        className="inline-flex items-center gap-2 text-brand-600 hover:text-brand-700 transition-colors mt-4 font-medium"
      >
        <span>Learn more</span>
        <FaArrowRight className="w-4 h-4" />
      </Link>
    </motion.div>
  )
}

export default function ServicesPage() {
  const router = useRouter()

  return (
    <div className="min-h-screen text-foreground">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-brand-600/20 via-brand-500/20 to-brand-400/20 rounded-2xl p-12 mb-12 border border-brand-400/50">
        <div className="text-center space-y-6">
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-brand-600 to-brand-500 bg-clip-text text-transparent">
            Services & Resources
          </h1>
          <p className="text-xl text-brand-700 max-w-3xl mx-auto">
            Everything you need to succeed. Comprehensive support, documentation, and community resources in one place.
          </p>
        </div>
      </div>

      {/* Main Services - 2x2 Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        {supportResources.map((resource, index) => (
          <ResourceCard key={index} {...resource} />
        ))}
      </div>

      {/* Featured Guide Section */}
      <div className="bg-card/80 backdrop-blur-sm border border-white/20 rounded-2xl p-8 mb-12 shadow-lg">
        <h2 className="text-3xl font-bold text-brand-700 mb-6 text-center">Getting Started</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link 
            href="/docs/getting-started"
            className="group bg-gradient-to-br from-brand-50 to-white hover:from-brand-100 hover:to-brand-50 border border-brand-200/50 rounded-xl p-6 transition-all duration-300 hover:shadow-lg"
          >
            <div className="w-12 h-12 bg-brand-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-brand-200 transition-colors">
              <FaBook className="w-6 h-6 text-brand-600" />
            </div>
            <h3 className="text-lg font-semibold text-brand-700 mb-2 group-hover:text-brand-800">Quick Start Guide</h3>
            <p className="text-brand-600 text-sm">Learn the basics and launch your first project in minutes</p>
          </Link>

          <Link 
            href="/docs/wallet"
            className="group bg-gradient-to-br from-brand-50 to-white hover:from-brand-100 hover:to-brand-50 border border-brand-200/50 rounded-xl p-6 transition-all duration-300 hover:shadow-lg"
          >
            <div className="w-12 h-12 bg-brand-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-brand-200 transition-colors">
              <FaBook className="w-6 h-6 text-brand-600" />
            </div>
            <h3 className="text-lg font-semibold text-brand-700 mb-2 group-hover:text-brand-800">Wallet Setup</h3>
            <p className="text-brand-600 text-sm">Connect your Web3 wallet securely and start investing</p>
          </Link>

          <Link 
            href="/docs/smart-contracts"
            className="group bg-gradient-to-br from-brand-50 to-white hover:from-brand-100 hover:to-brand-50 border border-brand-200/50 rounded-xl p-6 transition-all duration-300 hover:shadow-lg"
          >
            <div className="w-12 h-12 bg-brand-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-brand-200 transition-colors">
              <FaBook className="w-6 h-6 text-brand-600" />
            </div>
            <h3 className="text-lg font-semibold text-brand-700 mb-2 group-hover:text-brand-800">Smart Contracts</h3>
            <p className="text-brand-600 text-sm">Understand how our audited contracts work</p>
          </Link>
        </div>
      </div>

      {/* Support CTA */}
      <div className="bg-gradient-to-r from-brand-500 to-brand-600 rounded-2xl p-12 text-center text-white shadow-lg">
        <h2 className="text-3xl font-bold mb-4">Still need help?</h2>
        <p className="text-lg text-white/90 max-w-2xl mx-auto mb-8">
          Our dedicated support team is available 24/7 to assist you with any questions or issues.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => router.push('/support')}
            className="px-8 py-3 bg-white text-brand-600 rounded-lg font-medium hover:bg-white/90 transition-all hover:shadow-lg"
          >
            Contact Support
          </button>
          <button
            onClick={() => router.push('/faq')}
            className="px-8 py-3 bg-white/20 text-white rounded-lg font-medium border border-white/30 hover:bg-white/30 transition-all"
          >
            View FAQ
          </button>
        </div>
      </div>
    </div>
  )
} 
