'use client'
import { Copy, ExternalLink } from 'lucide-react'
import { useState } from 'react'

const TokenInfo = () => {
  const [copied, setCopied] = useState(false)
  // Updated token info: FMXT token and donation address provided by the user
  const tokenAddress = '0xa5F8775B20D457D3f98511CC49C66B1ac4Fed31B'
  const donationAddress = '0x7f26c02d32431bf55028afe16066d9bc92576147'
  // Links to block explorers for the deployed token on Sepolia
  const etherscanAddressLink = `https://sepolia.etherscan.io/address/${tokenAddress}`
  const otterscanAddressLink = `https://sepolia.otterscan.io/address/${tokenAddress}`

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="rounded-2xl glass p-8 space-y-8 border border-white/30 shadow-soft">
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-brand-700">FMXT Token — Governance & Community</h2>
        <p className="text-brand-600 leading-relaxed">
          Hold FMXT to participate in platform governance and share in FundMatrix's success. Use the FMXT contract address shown below to interact and donate.
        </p>
      </div>

      <div className="space-y-8">
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-brand-700">Token Contract Address (BSC)</h3>
          <div className="flex items-center gap-3">
            <code className="bg-white/5 px-4 py-3 rounded-xl text-sm font-mono flex-1 border border-white/10 text-brand-700">
              {tokenAddress}
            </code>
            <button
              onClick={() => copyToClipboard(tokenAddress)}
              className="p-3 bg-white/5 hover:bg-white/10 rounded-xl transition-all duration-200 flex items-center justify-center border border-white/10 hover:border-white/20"
              title="Copy address"
            >
              <Copy className="w-5 h-5 text-brand-700" />
            </button>
            {copied && <span className="text-sm text-brand-600">Copied</span>}
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-brand-700">Donation Address</h3>
          <div className="flex items-center gap-3">
            <code className="bg-white/5 px-4 py-3 rounded-xl text-sm font-mono flex-1 border border-white/10 text-brand-700">
              {donationAddress}
            </code>
            <button
              onClick={() => copyToClipboard(donationAddress)}
              className="p-3 bg-white/5 hover:bg-white/10 rounded-xl transition-all duration-200 flex items-center justify-center border border-white/10 hover:border-white/20"
              title="Copy address"
            >
              <Copy className="w-5 h-5 text-brand-700" />
            </button>
            {copied && <span className="text-sm text-brand-600">Copied</span>}
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <a
          href={etherscanAddressLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 bg-brand-500 text-white px-6 py-3 rounded-2xl hover:bg-brand-600 transition-all duration-300 font-medium shadow-sm hover:shadow-md"
        >
          <ExternalLink className="w-4 h-4" />
          <span>View on Etherscan</span>
        </a>
        <a
          href={otterscanAddressLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 bg-brand-500 text-white px-6 py-3 rounded-2xl hover:bg-brand-600 transition-all duration-300 font-medium shadow-sm hover:shadow-md"
        >
          <ExternalLink className="w-4 h-4" />
          <span>View on Otterscan</span>
        </a>
      </div>
    </div>
  )
}

export default TokenInfo