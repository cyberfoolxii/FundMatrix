'use client'

import { useState } from 'react'
import { useContract, useContractWrite } from '@thirdweb-dev/react'
import { ethers } from 'ethers'
import { Loader2 } from 'lucide-react'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Label } from '../ui/label'
import { toast } from 'react-hot-toast'

interface DonateFormProps {
  campaignId: string
}

export function DonateForm({ campaignId }: DonateFormProps) {
  const [amount, setAmount] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const { contract } = useContract(process.env.NEXT_PUBLIC_CONTRACT_ADDRESS)

  const { mutateAsync: donate } = useContractWrite(
    contract,
    "donateToCampaign"
  )

  const handleDonate = async () => {
    if (!amount) {
      toast.error('Please enter the amount you want to donate')
      return
    }

    try {
      setIsLoading(true)
      const amountInWei = ethers.utils.parseEther(amount)
      
      const tx = await donate({ args: [campaignId], overrides: { value: amountInWei } })
      await tx.receipt
      
      toast.success('Donation successful!')
      setAmount('')
    } catch (error) {
      console.error('Error donating:', error)
      toast.error('An error occurred while donating')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-4 glass p-4">
      <h2 className="text-2xl font-bold text-brand-700">Support This Campaign</h2>
      
      <div className="space-y-2">
        <Label>Contribution Amount (ETH)</Label>
        <Input
          type="number"
          placeholder="Enter ETH amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          disabled={isLoading}
        />
      </div>

      <Button
        onClick={handleDonate}
        disabled={isLoading}
        className="w-full"
      >
        {isLoading ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          'Donate Now'
        )}
      </Button>
    </div>
  )
} 