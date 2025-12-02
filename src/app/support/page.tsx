'use client'

import { Button } from "@/app/components/ui/button"
import { ArrowRight, Mail, MessageSquare, Phone } from "lucide-react"
import { useRouter } from "next/navigation"

export default function SupportPage() {
  const router = useRouter()

  return (
    <div className="min-h-screen text-foreground">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-brand-600/20 via-brand-500/20 to-brand-400/20 rounded-2xl p-12 mb-12 border border-brand-400/50">
        <div className="text-center space-y-6">
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-brand-600 to-brand-500 bg-clip-text text-transparent">
            Get Support
          </h1>
          <p className="text-xl text-brand-700 max-w-3xl mx-auto">
            Our dedicated team is here to help you succeed on FundMatrix. We're available 24/7 to answer your questions.
          </p>
        </div>
      </div>

      {/* Support Channels - 3 Column */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        <div className="bg-card/80 backdrop-blur-sm border border-white/20 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 text-center">
          <div className="w-16 h-16 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Mail className="w-8 h-8 text-brand-600" />
          </div>
          <h3 className="text-2xl font-bold text-brand-700 mb-3">Email Support</h3>
          <p className="text-brand-600 mb-2">support@fundmatrix.com</p>
          <p className="text-sm text-brand-600 mb-6">Response within 24 hours</p>
          <button className="px-6 py-2 bg-brand-500 text-white rounded-lg hover:bg-brand-600 transition-all font-medium">
            Send Email
          </button>
        </div>

        <div className="bg-card/80 backdrop-blur-sm border border-white/20 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 text-center">
          <div className="w-16 h-16 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <MessageSquare className="w-8 h-8 text-brand-600" />
          </div>
          <h3 className="text-2xl font-bold text-brand-700 mb-3">Live Chat</h3>
          <p className="text-brand-600 mb-2">Chat with our team</p>
          <p className="text-sm text-brand-600 mb-6">Available 24/7</p>
          <button className="px-6 py-2 bg-brand-500 text-white rounded-lg hover:bg-brand-600 transition-all font-medium">
            Start Chat
          </button>
        </div>

        <div className="bg-card/80 backdrop-blur-sm border border-white/20 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 text-center">
          <div className="w-16 h-16 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Phone className="w-8 h-8 text-brand-600" />
          </div>
          <h3 className="text-2xl font-bold text-brand-700 mb-3">Phone Support</h3>
          <p className="text-brand-600 mb-2">+1 (555) 123-4567</p>
          <p className="text-sm text-brand-600 mb-6">Mon - Fri: 9 AM - 6 PM EST</p>
          <button className="px-6 py-2 bg-brand-500 text-white rounded-lg hover:bg-brand-600 transition-all font-medium">
            Call Us
          </button>
        </div>
      </div>

      {/* FAQ Quick Links */}
      <div className="bg-card/80 backdrop-blur-sm border border-white/20 rounded-2xl p-8 mb-12 shadow-lg">
        <h2 className="text-3xl font-bold text-brand-700 mb-8 text-center">Quick Links</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <a href="/faq" className="p-6 bg-white/10 hover:bg-white/20 rounded-xl border border-white/20 transition-all duration-300 text-center group">
            <h4 className="font-semibold text-brand-700 group-hover:text-brand-800 mb-2">FAQ</h4>
            <p className="text-sm text-brand-600">Common questions answered</p>
          </a>
          <a href="/docs" className="p-6 bg-white/10 hover:bg-white/20 rounded-xl border border-white/20 transition-all duration-300 text-center group">
            <h4 className="font-semibold text-brand-700 group-hover:text-brand-800 mb-2">Documentation</h4>
            <p className="text-sm text-brand-600">Complete guides & tutorials</p>
          </a>
          <a href="/blog" className="p-6 bg-white/10 hover:bg-white/20 rounded-xl border border-white/20 transition-all duration-300 text-center group">
            <h4 className="font-semibold text-brand-700 group-hover:text-brand-800 mb-2">Blog</h4>
            <p className="text-sm text-brand-600">Latest updates & insights</p>
          </a>
          <a href="/features" className="p-6 bg-white/10 hover:bg-white/20 rounded-xl border border-white/20 transition-all duration-300 text-center group">
            <h4 className="font-semibold text-brand-700 group-hover:text-brand-800 mb-2">Features</h4>
            <p className="text-sm text-brand-600">Discover platform features</p>
          </a>
        </div>
      </div>

      {/* Contact Form CTA */}
      <div className="bg-gradient-to-r from-brand-500 to-brand-600 rounded-2xl p-12 text-center text-white shadow-lg">
        <h2 className="text-3xl font-bold mb-4">Can't find what you're looking for?</h2>
        <p className="text-lg text-white/90 max-w-2xl mx-auto mb-8">
          Fill out our contact form and we'll get back to you as soon as possible.
        </p>
        <button
          onClick={() => router.push('/contact')}
          className="px-8 py-3 bg-white text-brand-600 rounded-lg font-medium hover:bg-white/90 transition-all hover:shadow-lg inline-flex items-center gap-2"
        >
          Contact Form
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
} 
