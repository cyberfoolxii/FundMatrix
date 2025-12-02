"use client"
import React from 'react'
import { ethers } from 'ethers'

interface InvestorsSectionProps {
  donators?: any[]
  donations?: any[]
  amountCollected?: string
}

export const InvestorsSection = ({ donators = [], donations = [], amountCollected = '0' }: InvestorsSectionProps) => {
  // Try to compute total donated from donations array if possible, fallback to amountCollected
  let totalDonated = amountCollected || '0'
  try {
    if (Array.isArray(donations) && donations.length > 0) {
      const totalBN = donations.reduce((acc: ethers.BigNumber, cur: any) => {
        try {
          const v = ethers.BigNumber.from(cur?.amount ?? cur ?? '0')
          return acc.add(v)
        } catch (e) {
          return acc
        }
      }, ethers.BigNumber.from(0))
      totalDonated = ethers.utils.formatEther(totalBN)
    }
  } catch (e) {
    // keep fallback
  }

  return (
    <div>
      <h3 className="text-lg font-medium text-brand-700">Project Backers</h3>

      {(!donators || donators.length === 0) ? (
        <div className="text-center py-8">
          <p className="text-brand-600">No backers yet. Be the first to support this project!</p>
        </div>
      ) : (
        <div className="mt-4 grid grid-cols-1 gap-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="glass rounded-2xl p-4 border border-white/30">
              <h4 className="text-sm text-brand-600">Total Backers</h4>
              <p className="text-2xl font-bold text-brand-600">{donators.length}</p>
            </div>

            <div className="glass rounded-2xl p-4 border border-white/30">
              <h4 className="text-sm text-brand-600">Total Contributed</h4>
              <p className="text-2xl font-bold text-brand-600">{totalDonated} ETH</p>
            </div>
          </div>

          <div>
            {donators.map((donator: any, index: number) => {
              // Try to resolve display name/address and donation amount
              const name = donator?.donator ?? donator?.address ?? donator ?? `Investor ${index + 1}`
              const timestamp = donator?.timestamp ?? donator?.date ?? ''

              // donation amount try: donations[index].amount (wei) -> format
              let amountDisplay = ''
              try {
                const candidate = donations && donations[index]
                const maybe = candidate?.amount ?? candidate ?? donator?.amount
                if (maybe) {
                  amountDisplay = ethers.utils.formatEther(maybe)
                }
              } catch (e) {
                // ignore
              }

              // percentage: if totalDonated available and amountDisplay available
              let percentage = ''
              try {
                if (amountDisplay && totalDonated && Number(totalDonated) > 0) {
                  percentage = ((Number(amountDisplay) / Number(totalDonated)) * 100).toFixed(1)
                }
              } catch (e) {
                percentage = ''
              }

              return (
                <div key={index} className="flex items-center justify-between rounded-2xl glass p-4 mb-3 border border-white/30">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 overflow-hidden rounded-full bg-white/5 flex items-center justify-center ring-1 ring-white/30">
                      <span className="text-lg font-bold text-brand-600">{index + 1}</span>
                    </div>

                    <div>
                      <p className="font-medium text-brand-700">{name}</p>
                      {timestamp && <p className="text-sm text-brand-600">{timestamp}</p>}
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="font-medium text-brand-700">{amountDisplay ? `${amountDisplay} ETH` : '-'}</p>
                    {percentage && <p className="text-sm text-brand-600">{percentage}%</p>}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}

export default InvestorsSection