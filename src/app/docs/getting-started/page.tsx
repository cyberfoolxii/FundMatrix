'use client'

import { Button } from "@/app/components/ui/button"
import { ArrowLeft, CheckCircle2 } from "lucide-react"
import { useRouter } from "next/navigation"

const steps = [
  {
    title: "Create Your Account",
    description: "Sign up with email or connect your Web3 wallet instantly."
  },
  {
    title: "Connect Your Wallet",
    description: "Link MetaMask, WalletConnect, or your preferred Web3 provider securely."
  },
  {
    title: "Verify Your Identity",
    description: "Complete KYC verification to unlock full platform access and fundraising capabilities."
  },
  {
    title: "Launch or Invest",
    description: "Create a project to raise funds or discover campaigns to invest in with confidence."
  }
]

export default function GettingStartedPage() {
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
        <h1 className="text-4xl md:text-5xl font-bold mb-2 text-brand-700">
          Get Started with FundMatrix
        </h1>
        <p className="text-lg text-brand-600 mb-10">
          Your path to decentralized fundraising: from signup to successful campaigns in four simple steps.
        </p>

        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-brand-700">Introduction</h2>
          <div className="glass border border-white/20 rounded-xl p-6 shadow-soft">
            <p className="text-brand-700 mb-2">
              <span className="font-semibold text-brand-700">FundMatrix</span> is a decentralized community crowdfunding platform on blockchain, offering:
            </p>
            <ul className="list-disc pl-6 text-brand-600 space-y-1">
              <li>Safe and transparent fundraising</li>
              <li>Audited smart contracts</li>
              <li>Efficient project management</li>
              <li>Large investor community</li>
            </ul>
          </div>
        </div>

        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6 text-brand-700">Getting Started Steps</h2>
          <div className="grid gap-6">
            {steps.map((step, idx) => (
              <div
                key={idx}
                className="flex items-center gap-4 glass border border-white/20 rounded-xl p-5 shadow-soft hover:shadow-glass transition-all duration-200"
              >
                <div className="w-12 h-12 flex items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-blue-500 border-2 border-white/10 shadow text-white text-2xl font-bold">
                  {idx + 1}
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-brand-700 mb-1">{step.title}</h3>
                  <p className="text-brand-600">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-brand-700">Create Your First Project</h2>
          <div className="glass border border-white/20 rounded-xl p-6 shadow-soft">
            <ol className="list-decimal pl-6 text-brand-600 space-y-1">
              <li>Go to the <span className="text-brand-700 font-semibold">Create Project</span> page</li>
              <li>Enter project information: name, description, goal, deadline, profit sharing rate</li>
              <li>Upload project documents</li>
              <li>Confirm and deploy the smart contract</li>
            </ol>
          </div>
        </div>

        <div className="mb-16">
          <h2 className="text-2xl font-bold mb-4 text-brand-700">Project Management</h2>
          <div className="glass border border-white/20 rounded-xl p-6 shadow-soft">
            <ul className="list-disc pl-6 text-brand-600 space-y-1">
              <li>Track fundraising progress</li>
              <li>Update project information</li>
              <li>Engage with investors</li>
              <li>Manage and distribute profits</li>
              <li>Submit regular reports</li>
            </ul>
          </div>
        </div>

        <div className="text-center">
          <Button
            size="lg"
            className="bg-gradient-to-r from-brand-500 to-brand-600 text-white font-bold px-10 py-4 rounded-3xl shadow-lg hover:scale-105 transition-all duration-300 border-2 border-white/20"
            onClick={() => router.push('/projects')}
          >
            Explore Projects Now
          </Button>
        </div>
      </div>
    </div>
  )
}
