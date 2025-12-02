'use client'

import { useState } from 'react'
import { useContract, useContractWrite } from '@thirdweb-dev/react'
import { ethers } from 'ethers'
import { Loader2, Upload } from 'lucide-react'
import { Button } from '@/app/components/ui/button'
import { Input } from '@/app/components/ui/input'
import { Label } from '@/app/components/ui/label'
import { Textarea } from '@/app/components/ui/textarea'
import { toast } from 'react-hot-toast'

interface QuickFundingProps {
  campaignId: string
  isOwner: boolean
}

export function QuickFunding({ campaignId, isOwner }: QuickFundingProps) {
  const [amount, setAmount] = useState('')
  const [reason, setReason] = useState('')
  const [collateral, setCollateral] = useState('')
  const [collateralImage, setCollateralImage] = useState<File | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const { contract } = useContract(process.env.NEXT_PUBLIC_CONTRACT_ADDRESS)

  const { mutateAsync: requestQuickFunding } = useContractWrite(
    contract,
    "requestQuickFunding"
  )

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setCollateralImage(e.target.files[0])
    }
  }

  const handleSubmit = async () => {
    if (!amount || !reason || !collateral) {
      toast.error('Please fill in all required information')
      return
    }

    try {
      setIsLoading(true)
      const amountInWei = ethers.utils.parseEther(amount)
      
      const tx = await requestQuickFunding({ 
        args: [campaignId, amountInWei, reason, collateral],
        overrides: { value: amountInWei }
      })
      await tx.receipt
      
      toast.success('Fast funding request submitted!')
      setAmount('')
      setReason('')
      setCollateral('')
      setCollateralImage(null)
    } catch (error) {
      console.error('Error requesting quick funding:', error)
      toast.error('An error occurred while sending the request')
    } finally {
      setIsLoading(false)
    }
  }

  if (!isOwner) return null

  return (
    <div className="space-y-4 p-4 glass">
      <h2 className="text-2xl font-bold text-brand-700\">Request Emergency Funding</h2>
      <p className="text-sm text-brand-600\">Need funds urgently? Submit a fast-track funding request with collateral.</p>
      
      <div className="space-y-2">
        <Label>Amount Needed (ETH)</Label>
        <Input
          type="number"
          placeholder="Enter ETH amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          disabled={isLoading}
        />
      </div>

      <div className="space-y-2">
        <Label>Reason for Fast Funding</Label>
        <Textarea
          placeholder="Describe the reason for needing funds..."
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          disabled={isLoading}
        />
      </div>

      <div className="space-y-2">
        <Label>Collateral Asset</Label>
        <Textarea
          placeholder="Describe the collateral asset..."
          value={collateral}
          onChange={(e) => setCollateral(e.target.value)}
          disabled={isLoading}
        />
      </div>

      <div className="space-y-2">
        <Label>Collateral Image</Label>
        <div className="flex items-center gap-2">
          <Input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            disabled={isLoading}
            className="hidden"
            id="collateral-image"
          />
          <Label
            htmlFor="collateral-image"
            className="flex items-center gap-2 cursor-pointer bg-white/40 px-3 py-2 rounded-lg"
          >
            <Upload className="w-4 h-4 text-brand-700" />
            <span className="text-brand-800">Select Image</span>
          </Label>
          {collateralImage && (
            <span className="text-sm text-gray-700">
              {collateralImage.name}
            </span>
          )}
        </div>
      </div>

      <Button
        onClick={handleSubmit}
        disabled={isLoading}
        className="w-full"
      >
        {isLoading ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          'Submit Request'
        )}
      </Button>
    </div>
  )
} 