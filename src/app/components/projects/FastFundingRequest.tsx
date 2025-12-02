'use client'

import { useState } from "react"
import { Button } from "../ui/button"
import { Input } from "../ui/input"
import { Label } from "../ui/label"
import { Textarea } from "../ui/textarea"
import { toast } from "react-hot-toast"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog"
import { useContract } from "@thirdweb-dev/react"
import { useAddress } from "@thirdweb-dev/react"

interface FastFundingRequestProps {
  campaignId: string
  onSuccess?: () => void
}

const FastFundingRequest = ({ campaignId, onSuccess }: FastFundingRequestProps) => {
  const [showDialog, setShowDialog] = useState(false)
  const [requestReason, setRequestReason] = useState("")
  const [identityVerification, setIdentityVerification] = useState<File | null>(null)
  const [collateral, setCollateral] = useState<File | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const { contract } = useContract(process.env.NEXT_PUBLIC_CONTRACT_ADDRESS)
  const address = useAddress()

  const handleIdentityVerificationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setIdentityVerification(e.target.files[0])
    }
  }

  const handleCollateralChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setCollateral(e.target.files[0])
    }
  }

  const handleSubmit = async () => {
    if (!address) {
      toast.error("Please connect your wallet")
      return
    }

    if (!requestReason.trim()) {
      toast.error("Please enter a reason for fast funding")
      return
    }

    if (!identityVerification) {
      toast.error("Please upload identity verification documents")
      return
    }

    if (!collateral) {
      toast.error("Please upload collateral documents")
      return
    }

    try {
      setIsSubmitting(true)

      // TODO: Upload files to IPFS or other storage
      const identityVerificationUrl = "ipfs://" // Replace with actual upload
      const collateralUrl = "ipfs://" // Replace with actual upload

      await contract?.call("requestFastFunding", [
        campaignId,
        requestReason,
        identityVerificationUrl,
        collateralUrl
      ])

      toast.success("Fast funding request submitted!")
      setShowDialog(false)
      setRequestReason("")
      setIdentityVerification(null)
      setCollateral(null)
      onSuccess?.()
    } catch (error) {
      console.error("Error requesting fast funding:", error)
      toast.error("An error occurred. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Dialog open={showDialog} onOpenChange={setShowDialog}>
      <DialogTrigger asChild>
        <Button variant="default" className="w-full">
          Request Fast Funding
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Expedited Funding Request</DialogTitle>
          <DialogDescription>
            Request emergency funding with verified identity and collateral. Fast-tracked applications receive priority review.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label>Reason for fast funding</Label>
            <Textarea
              placeholder="Enter detailed reason..."
              value={requestReason}
              onChange={(e) => setRequestReason(e.target.value)}
              disabled={isSubmitting}
            />
          </div>

          <div className="space-y-2">
            <Label>Identity Verification</Label>
            <Input
              type="file"
              accept="image/*,.pdf"
              onChange={handleIdentityVerificationChange}
              disabled={isSubmitting}
            />
            <p className="text-sm text-muted-foreground">
              Upload ID/passport or other identity documents
            </p>
          </div>

          <div className="space-y-2">
            <Label>Collateral Document</Label>
            <Input
              type="file"
              accept="image/*,.pdf"
              onChange={handleCollateralChange}
              disabled={isSubmitting}
            />
            <p className="text-sm text-muted-foreground">
              Upload documents proving collateral ownership (deed, contract, etc.)
            </p>
          </div>
        </div>
        <DialogFooter>
          <Button
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="w-full"
          >
            {isSubmitting ? "Processing..." : "Submit Request"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export default FastFundingRequest 