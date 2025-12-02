'use client'

import { useState } from 'react'
import { useCrowdfunding } from '@/app/hooks/useCrowdfunding'
import { ethers } from 'ethers'
import { Progress } from '../ui/progress'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Loader2 } from 'lucide-react'

interface InvestmentSectionProps {
  campaignId: string
  target: string
  amountCollected: string
  deadline: number
  owner: string
}

export function InvestmentSection({
  campaignId,
  target,
  amountCollected,
  deadline,
  owner
}: InvestmentSectionProps) {
  const [amount, setAmount] = useState('0.1')
  const [isInvesting, setIsInvesting] = useState(false)
  const [error, setError] = useState('')
  const { donateToCampaign, address } = useCrowdfunding()

  const handleInvest = async () => {
      if (!address) {
        setError('Please connect your wallet first')
      return
    }

    if (address === owner) {
        setError('You cannot invest in your own project')
      return
    }

    if (parseFloat(amount) <= 0) {
        setError('Please enter a valid amount')
      return
    }

    try {
      setIsInvesting(true)
      setError('')

      await donateToCampaign(parseInt(campaignId), amount)
      setAmount('0.1')
    } catch (error) {
      console.error('Error investing:', error)
          setError('An error occurred while investing. Please try again.')
    } finally {
      setIsInvesting(false)
    }
  }

  const percentage = (parseFloat(amountCollected) / parseFloat(target)) * 100

  // Calculate remaining days
      const remainingDays = Math.ceil((deadline - Math.floor(Date.now() / 1000)) / (24 * 60 * 60))

  return (
    <div className="space-y-6">
      <div className="rounded-2xl glass p-6 border border-white/30 shadow-soft">
          <h2 className="text-xl font-bold text-brand-700">Back This Project</h2>

        <div className="mt-4 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-brand-600">Funding Goal</span>
            <span className="font-medium text-brand-700">{target} ETH</span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-brand-600">Amount Raised</span>
                <span className="font-medium text-brand-700">{amountCollected} ETH</span>
          </div>

          <div>
            <Progress value={percentage} className="h-2 bg-white/10" />
          </div>

          <div className="flex items-center justify-between">
                <span className="text-brand-600">Time Remaining</span>
                <span className="font-medium text-brand-700">{remainingDays > 0 ? `${remainingDays} days` : 'Ended'}</span>
          </div>
        </div>

        <div className="mt-6 space-y-4">
          <div>
            <label htmlFor="amount" className="mb-2 block text-sm font-medium text-brand-700">
                Contribution Amount (ETH)
            </label>
            <Input
              id="amount"
              type="number"
              step="0.01"
              min="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full bg-white/60 border border-white/30 text-brand-700 rounded-xl focus:ring-2 focus:ring-brand-200"
            />
          </div>

          {error && (
            <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-2xl">
              <p className="text-sm">{error}</p>
            </div>
          )}

          <Button
            onClick={handleInvest}
            disabled={isInvesting || remainingDays <= 0}
            className="w-full bg-brand-500 hover:bg-brand-600 text-white rounded-2xl"
          >
            {isInvesting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Processing...
              </>
            ) : (
                'Contribute Now'
            )}
          </Button>
        </div>
      </div>
    </div>
  )
} 