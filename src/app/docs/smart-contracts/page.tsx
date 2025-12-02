'use client'

import { Button } from "@/app/components/ui/button"
import { ArrowLeft, Code } from "lucide-react"
import { useRouter } from "next/navigation"

const sections = [
  {
    title: "FundMatrix Smart Contracts",
    content: `
      FundMatrix uses a system of smart contracts to ensure transparency and security for all transactions.
      The main smart contracts include:
      
      - CrowdfundingFactory: Manages the creation of new campaigns
      - CrowdfundingCampaign: Handles each fundraising campaign
      - TokenDistribution: Manages token distribution
      - ProfitSharing: Manages profit sharing
    `
  },
  {
    title: "Smart Contract Structure",
    content: `
      1. CrowdfundingFactory
         - createCampaign()
         - getCampaigns()
         - updateCampaign()
      
      2. CrowdfundingCampaign
         - contribute()
         - withdrawFunds()
         - refund()
         - updateStatus()
      
      3. TokenDistribution
         - distributeTokens()
         - claimTokens()
         - getTokenBalance()
      
      4. ProfitSharing
         - distributeProfits()
         - claimProfits()
         - updateProfitShare()
    `
  },
  {
    title: "Interacting with Smart Contracts",
    content: `
      To interact with smart contracts, you need:
      
      1. Connect your wallet (MetaMask)
      2. Have enough ETH to pay gas fees
      3. Call functions via a Web3 provider
      4. Handle events from contracts
    `
  },
  {
    title: "Smart Contract Security",
    content: `
      Security measures applied:
      
      - Audited by reputable organizations
      - Multi-signature wallet
      - Time-locks for critical operations
      - Emergency stop mechanism
      - Access control and role-based permissions
    `
  }
]

export default function SmartContractsPage() {
  const router = useRouter()

  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-50 via-white to-brand-100">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <Button
          variant="ghost"
          onClick={() => router.back()}
          className="mb-8"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>
        <h1 className="text-4xl md:text-5xl font-bold mb-2 text-brand-700">Smart Contracts</h1>
        <p className="text-lg text-brand-600 mb-10">Detailed documentation about FundMatrix smart contracts</p>

        <div className="space-y-10 mb-16">
          {sections.map((section, idx) => (
            <div key={idx}>
              <h2 className="text-2xl font-bold mb-3 text-brand-700 flex items-center gap-2">
                <Code className="w-6 h-6 text-brand-500" /> {section.title}
              </h2>
              <div className="glass border border-white/20 rounded-xl p-6 shadow-soft overflow-x-auto">
                <pre className="bg-gray-100 text-brand-700 text-sm whitespace-pre-line font-mono p-4 rounded">
                  {section.content.trim()}
                </pre>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button
            size="lg"
            className="bg-gradient-to-r from-brand-500 to-brand-600 text-white font-bold px-10 py-4 rounded-3xl shadow-lg hover:scale-105 transition-all duration-300 border-2 border-white/20"
            onClick={() => router.push('/docs/api')}
          >
            View API Documentation
          </Button>
        </div>
      </div>
    </div>
  )
}
