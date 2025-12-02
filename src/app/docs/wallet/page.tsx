'use client'

import { Button } from "@/app/components/ui/button"
import { ArrowLeft, Wallet, CheckCircle2, Lock, Link2, Shield } from "lucide-react"
import React from 'react'
import { useRouter } from "next/navigation"
import Image from "next/image"

const walletTypes = [
  { name: "MetaMask", icon: "/wallets/metamask.png" },
  { name: "WalletConnect", icon: "/wallets/walletconnect.png" },
  { name: "Coinbase Wallet", icon: "/wallets/coinbase.png" },
  { name: "Trust Wallet", icon: "/wallets/trustwallet.png" },
]

const installSteps = [
  "Go to metamask.io",
  "Download the browser extension",
  "Create a new wallet or import an existing one",
  "Connect to the Ethereum network",
  "Deposit ETH into your wallet"
]

const connectSteps = [
  "Click the 'Connect Wallet' button on FundMatrix",
  "Select the wallet you want to connect",
  "Confirm the connection in your wallet",
  "Check the connection status"
]

const securityTips = [
  { icon: <Lock className="w-5 h-5 text-yellow-400" />, text: "Store your seed phrase in a safe place, do not take screenshots" },
  { icon: <Shield className="w-5 h-5 text-yellow-400" />, text: "Use a strong password and enable two-factor authentication" },
  { icon: <CheckCircle2 className="w-5 h-5 text-yellow-400" />, text: "Carefully review transactions before signing" },
  { icon: <Link2 className="w-5 h-5 text-yellow-400" />, text: "Never share your wallet information with anyone" }
]

export default function WalletPage() {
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
        <h1 className="text-4xl md:text-5xl font-bold mb-2 text-brand-700">Crypto Wallets</h1>
        <p className="text-lg text-brand-600 mb-10">Guide to using crypto wallets with FundMatrix</p>

        {/* Wallet Introduction */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-brand-700 flex items-center gap-2">
            <Wallet className="w-6 h-6 text-brand-500" /> Popular Wallet Types
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {walletTypes.map((w) => (
              <div key={w.name} className="flex flex-col items-center glass border border-white/20 rounded-xl p-4 shadow-soft">
                <span className="text-brand-700 font-semibold">{w.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* MetaMask Setup */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-brand-700">MetaMask Setup</h2>
          <div className="space-y-3">
            {installSteps.map((step, idx) => (
              <div key={idx} className="flex items-center gap-4">
                <div className="w-9 h-9 flex items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-brand-600 text-white font-bold text-lg border-2 border-white/10 shadow">
                  {idx + 1}
                </div>
                <span className="text-brand-600">{step}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Connect Wallet */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-brand-700">Connect Wallet to FundMatrix</h2>
          <div className="space-y-3">
            {connectSteps.map((step, idx) => (
              <div key={idx} className="flex items-center gap-4">
                <div className="w-9 h-9 flex items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-brand-600 text-white font-bold text-lg border-2 border-white/10 shadow">
                  {idx + 1}
                </div>
                <span className="text-brand-600">{step}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Wallet Security */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold mb-4 text-brand-700">Wallet Security</h2>
          <div className="grid gap-4">
            {securityTips.map((tip, idx) => (
              <div key={idx} className="flex items-center gap-3 glass border border-white/20 rounded-xl p-4 shadow-soft">
                {React.cloneElement(tip.icon, { className: 'w-5 h-5 text-brand-500' })}
                <span className="text-brand-600">{tip.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
