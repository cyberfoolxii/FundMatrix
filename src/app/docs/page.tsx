'use client'

import { Button } from "@/app/components/ui/button"
import { ArrowRight, Book, Code, FileText, Shield, Wallet, Search } from "lucide-react"
import { useRouter } from "next/navigation"
import { Input } from "@/app/components/ui/input"
import { motion } from "framer-motion"
import { useState } from "react"

const docs = [
  {
    title: "Getting Started",
    description: "Quick start guide to launch or invest in projects on FundMatrix",
    icon: <Book className="w-6 h-6" />,
    link: "/docs/getting-started",
    category: "Basic"
  },
  {
    title: "Smart Contracts",
    description: "Technical deep-dive into FundMatrix's audited smart contract architecture",
    icon: <Code className="w-6 h-6" />,
    link: "/docs/smart-contracts",
    category: "Technical"
  },
  {
    title: "Web3 Wallet Setup",
    description: "Learn to securely connect MetaMask and other Web3 wallets",
    icon: <Wallet className="w-6 h-6" />,
    link: "/docs/wallet",
    category: "Basic"
  },
  {
    title: "Security Best Practices",
    description: "Protect your funds and account with our security recommendations",
    icon: <Shield className="w-6 h-6" />,
    link: "/docs/security",
    category: "Security"
  },
  {
    title: "REST API Reference",
    description: "Integrate FundMatrix into your application with our developer API",
    icon: <FileText className="w-6 h-6" />,
    link: "/docs/api",
    category: "Technical"
  }
]

const categories = ["All", "Basic", "Technical", "Security"]

export default function DocsPage() {
  const router = useRouter()
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [searchQuery, setSearchQuery] = useState("")

  const filteredDocs = docs.filter(doc => {
    const matchesCategory = selectedCategory === "All" || doc.category === selectedCategory
    const matchesSearch = doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         doc.description.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-50 via-white to-brand-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Hero Section */}
        <div className="text-center space-y-6 mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-brand-700">Documentation Center</h1>
          <p className="text-xl text-brand-600 max-w-2xl mx-auto">
            Complete guides and references for launching, investing, and integrating with FundMatrix
          </p>
        </div>

        {/* Search and Filter */}
        <div className="mb-12 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-brand-600" />
            <Input
              type="text"
              placeholder="Search documentation..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-white/60 border-white/30"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                onClick={() => setSelectedCategory(category)}
                className={selectedCategory === category ? "bg-brand-500 text-white hover:bg-brand-600" : "border-brand-300 text-brand-700"}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Docs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDocs.map((doc, index) => (
            <motion.div 
              key={index}
              whileHover={{ scale: 1.02 }}
              className="glass border border-white/30 rounded-2xl p-6 shadow-soft hover:shadow-glass transition-all duration-300 flex flex-col"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-brand-100 rounded-lg text-brand-600">
                  {doc.icon}
                </div>
                <div>
                  <h2 className="text-xl font-bold text-brand-700">{doc.title}</h2>
                  <span className="text-sm text-brand-600">{doc.category}</span>
                </div>
              </div>
              <p className="text-brand-600 mb-6 flex-grow">{doc.description}</p>
              <Button
                variant="outline"
                onClick={() => router.push(doc.link)}
                className="w-full border-brand-300 text-brand-700 hover:bg-brand-50"
              >
                View Documentation
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
} 
