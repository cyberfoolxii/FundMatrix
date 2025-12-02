'use client'

import { Button } from "@/app/components/ui/button"
import { ArrowLeft, Shield, Lock, AlertTriangle, CheckCircle2 } from "lucide-react"
import React from 'react'
import { useRouter } from "next/navigation"

const overviewFeatures = [
  { icon: <Shield className="w-5 h-5 text-yellow-400" />, text: "Smart contract auditing" },
  { icon: <Lock className="w-5 h-5 text-yellow-400" />, text: "Multi-factor authentication" },
  { icon: <Shield className="w-5 h-5 text-yellow-400" />, text: "End-to-end encryption" },
  { icon: <Shield className="w-5 h-5 text-yellow-400" />, text: "24/7 transaction monitoring" },
  { icon: <Shield className="w-5 h-5 text-yellow-400" />, text: "DDoS protection" },
]

const accountSteps = [
  { title: "Strong password", description: "Use a complex, unique password" },
  { title: "2FA", description: "Enable two-factor authentication for your account" },
  { title: "Device lock", description: "Manage and restrict access devices" },
  { title: "Alerts", description: "Monitor notifications for unusual activity" },
]

const transactionSteps = [
  "Multi-layer authentication for large transactions",
  "Transaction limits by account level",
  "Monitor and detect unusual transactions",
  "Temporary lock when risks are detected",
  "Backup and restore data"
]

const incidentSteps = [
  "Temporarily lock the account",
  "Notify the user",
  "Investigate the cause",
  "Apply corrective measures",
  "Report and update preventive measures"
]

export default function SecurityPage() {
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
        <h1 className="text-4xl md:text-5xl font-bold mb-2 text-brand-700">Security</h1>
        <p className="text-lg text-brand-600 mb-10">Security and protection measures on FundMatrix</p>

        {/* Security Overview */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-brand-700 flex items-center gap-2">
            <Shield className="w-6 h-6 text-brand-500" /> Security Overview
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {overviewFeatures.map((f, idx) => (
              <div key={idx} className="flex items-center gap-3 glass border border-white/20 rounded-xl p-4 shadow-soft">
                {React.cloneElement(f.icon, { className: 'w-5 h-5 text-brand-500' })}
                <span className="text-brand-600">{f.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Account Security */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-brand-700">Account Security</h2>
          <div className="space-y-3">
            {accountSteps.map((step, idx) => (
              <div key={idx} className="flex items-center gap-4">
                <div className="w-9 h-9 flex items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-brand-600 text-white font-bold text-lg border-2 border-white/10 shadow">
                  {idx + 1}
                </div>
                <div>
                  <h3 className="font-semibold text-brand-700 mb-1">{step.title}</h3>
                  <p className="text-brand-600">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Transaction Security */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-brand-700">Transaction Security</h2>
          <div className="space-y-3">
            {transactionSteps.map((step, idx) => (
              <div key={idx} className="flex items-center gap-4">
                <div className="w-9 h-9 flex items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-brand-600 text-white font-bold text-lg border-2 border-white/10 shadow">
                  {idx + 1}
                </div>
                <span className="text-brand-600">{step}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Incident Handling Process */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold mb-4 text-brand-700">Incident Handling Process</h2>
          <div className="space-y-3">
            {incidentSteps.map((step, idx) => (
              <div key={idx} className="flex items-center gap-4">
                <div className="w-9 h-9 flex items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-brand-600 text-white font-bold text-lg border-2 border-white/10 shadow">
                  {idx + 1}
                </div>
                <span className="text-brand-600">{step}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Warning & Support */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-8">
          <div className="glass border border-red-400/10 rounded-lg p-6">
            <div className="flex items-center gap-3 mb-4">
              <AlertTriangle className="w-6 h-6 text-red-500" />
              <h3 className="text-xl font-bold text-red-500">Warning</h3>
            </div>
            <p className="text-brand-600">
              Never share your password, seed phrase, or private key with anyone, including FundMatrix staff.
            </p>
          </div>
          <div className="glass border border-green-400/10 rounded-lg p-6">
            <div className="flex items-center gap-3 mb-4">
              <CheckCircle2 className="w-6 h-6 text-green-500" />
              <h3 className="text-xl font-bold text-green-500">Support</h3>
            </div>
            <p className="text-brand-600">
              If you discover a security issue, please contact our support team immediately.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
