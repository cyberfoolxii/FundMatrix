'use client'

import { useState } from "react"

const faqs = [
  {
    question: "What is FundMatrix?",
    answer: "FundMatrix is a decentralized fundraising (DeFi) platform for blockchain projects. We connect projects with the investor community through smart contracts."
  },
  {
    question: "How do I create a project on FundMatrix?",
    answer: "To create a project, you need to connect your crypto wallet, fill in project information, set a fundraising goal and deadline. After approval, your project will be displayed on the platform."
  },
  {
    question: "How can I invest in a project?",
    answer: "You can invest in any project by connecting your crypto wallet and using the project's token. All transactions are conducted via smart contracts for transparency."
  },
  {
    question: "What are the platform fees?",
    answer: "FundMatrix charges a 2% fee on the total amount successfully raised. This fee is used to maintain and develop the platform."
  },
  {
    question: "How is my investment kept safe?",
    answer: "We use smart contracts to manage all transactions. Each project is thoroughly reviewed before approval. However, investing always carries risks, so you should research carefully before investing."
  },
  {
    question: "Can I withdraw my investment?",
    answer: "Once you have invested in a project, you cannot withdraw funds directly. However, you can sell the project's token on exchanges if the project has a tradable token."
  }
]

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <div className="min-h-screen text-foreground">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-brand-600/20 via-brand-500/20 to-brand-400/20 rounded-2xl p-12 mb-12 border border-brand-400/50">
        <div className="text-center space-y-6">
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-brand-600 to-brand-500 bg-clip-text text-transparent">
            Frequently Asked Questions
          </h1>
          <p className="text-xl text-brand-700 max-w-3xl mx-auto">
            Find answers to common questions about FundMatrix, blockchain fundraising, and getting started.
          </p>
        </div>
      </div>

      {/* FAQ Sections - Two Column */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {/* Left Column */}
        <div className="space-y-4">
          {faqs.slice(0, 3).map((faq, index) => (
            <div 
              key={index}
              className="bg-card/80 backdrop-blur-sm border border-white/20 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <button
                className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-white/10 transition-colors"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-semibold text-brand-700 text-left">{faq.question}</span>
                <svg
                  className={`w-5 h-5 transform transition-transform text-brand-600 flex-shrink-0 ml-4 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              {openIndex === index && (
                <div className="px-6 py-4 bg-white/10 border-t border-white/20">
                  <p className="text-brand-600 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Right Column */}
        <div className="space-y-4">
          {faqs.slice(3).map((faq, index) => (
            <div 
              key={index + 3}
              className="bg-card/80 backdrop-blur-sm border border-white/20 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <button
                className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-white/10 transition-colors"
                onClick={() => setOpenIndex(openIndex === index + 3 ? null : index + 3)}
              >
                <span className="font-semibold text-brand-700 text-left">{faq.question}</span>
                <svg
                  className={`w-5 h-5 transform transition-transform text-brand-600 flex-shrink-0 ml-4 ${
                    openIndex === index + 3 ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              {openIndex === index + 3 && (
                <div className="px-6 py-4 bg-white/10 border-t border-white/20">
                  <p className="text-brand-600 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Contact CTA */}
      <div className="bg-gradient-to-r from-brand-500 to-brand-600 rounded-2xl p-12 text-center text-white shadow-lg">
        <h2 className="text-3xl font-bold mb-4">Didn't find your answer?</h2>
        <p className="text-lg text-white/90 max-w-2xl mx-auto mb-8">
          Our support team is here to help. Reach out with any questions about using FundMatrix.
        </p>
        <button
          onClick={() => window.location.href = '/support'}
          className="px-8 py-3 bg-white text-brand-600 rounded-lg font-medium hover:bg-white/90 transition-all hover:shadow-lg"
        >
          Contact Support
        </button>
      </div>
    </div>
  )
} 
