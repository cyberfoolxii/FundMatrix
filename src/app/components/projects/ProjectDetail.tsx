"use client"

import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import {  Rocket } from "lucide-react"
import Container from "../Container"
import { useCrowdfunding } from "@/app/hooks/useCrowdfunding"
import { ethers, BigNumber } from "ethers"
import { daysLeft, calculateBarPercentage } from '@/app/utils'
import { useRouter } from 'next/navigation'
import { InvestorsSection } from './InvestorsSection'
import { useContract, useContractRead, useAddress } from "@thirdweb-dev/react"
import { Button } from '../ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '../ui/dialog'
import { toast } from 'react-hot-toast'
import { Input } from '../ui/input'


interface Comment {
  id: string
  user: {
    name: string
    avatar: string
  }
  content: string
  date: string
}

interface Backer {
  id: string
  name: string
  avatar: string
  amount: number
  date: string
}

interface ProjectDetailProps {
  id: string
  image: string
  title: string
  content: string
  target: string
  amountCollected: string
  deadline: number
  owner: string
  donators: string[]
  donations: string[]
}

const ProjectDetail = ({
  id,
  image,
  title,
  content,
  target,
  amountCollected,
  deadline,
  owner,
  donators: initialDonators,
  donations: initialDonations,
}: ProjectDetailProps) => {
  const [contribution, setContribution] = useState<string>('0.1')
  const [activeTab, setActiveTab] = useState<string>("about")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [newComment, setNewComment] = useState("")
  const [comments, setComments] = useState<Comment[]>([])
  const [successMessage, setSuccessMessage] = useState('')
  const [errorMessage, setErrorMessage] = useState('')
  const [donators, setDonators] = useState<string[]>(initialDonators)
  const [donations, setDonations] = useState<string[]>(initialDonations)
  const router = useRouter()
  const address = useAddress()
  const { donateToCampaign, isDonating, getDonators } = useCrowdfunding()
  const [isRequestingFunds, setIsRequestingFunds] = useState(false)
  const [showRequestDialog, setShowRequestDialog] = useState(false)
  const [requestReason, setRequestReason] = useState("")
  const [isWithdrawing, setIsWithdrawing] = useState(false)
  const [withdrawAmount, setWithdrawAmount] = useState("")
  const [isClaiming, setIsClaiming] = useState(false)
  const [showWithdrawDialog, setShowWithdrawDialog] = useState(false)
  const [campaignData, setCampaignData] = useState<any>(null)
  const [availableBalance, setAvailableBalance] = useState("0")
  const [totalProfit, setTotalProfit] = useState("0")
  const [reason, setReason] = useState('')
  const [identityVerification, setIdentityVerification] = useState<File | null>(null)
  const [collateral, setCollateral] = useState<File | null>(null)
  const [collateralType, setCollateralType] = useState<'document' | 'token' | 'nft'>('document')
  const [collateralToken, setCollateralToken] = useState('')
  const [collateralAmount, setCollateralAmount] = useState('')
  const [collateralNFT, setCollateralNFT] = useState('')
  const [collateralNFTId, setCollateralNFTId] = useState('')
  const [isReportingProfit, setIsReportingProfit] = useState(false)
  const [profitAmount, setProfitAmount] = useState("")
  const [showReportProfitDialog, setShowReportProfitDialog] = useState(false)

  const { contract } = useContract(process.env.NEXT_PUBLIC_CONTRACT_ADDRESS)
  const { data: campaignStatus } = useContractRead(contract, "checkCampaignStatus", [id])
  // Fetch donator profit info conditionally to avoid calling the contract
  // when there are no donations (which can cause a revert).
  const [donatorProfit, setDonatorProfit] = useState<any>(null)
  const { data: profitInfo } = useContractRead(contract, "getCampaignProfitInfo", [id])
  const { data: campaign } = useContractRead(contract, "campaigns", [id])

  const remainingDays = daysLeft(Number(deadline))
  const percentage = calculateBarPercentage(
    ethers.utils.parseEther(target.toString()),
    ethers.utils.parseEther(amountCollected.toString())
  )

  // Check if the campaign is completed or expired
  const isCampaignEnded = campaignStatus?.isCompleted || Number(remainingDays) <= 0

  const canWithdraw = isCampaignEnded && owner === address
  const canClaim = donatorProfit && Number(donatorProfit.profitShare) > 0 && 
    (Number(donatorProfit.lastClaim) + Number(profitInfo?.profitDistributionPeriod || 0) <= Date.now()/1000)

  // Update donators list when changes occur
  useEffect(() => {
    const fetchDonators = async () => {
      try {
        const result = await getDonators(id)
        if (result) {
          setDonators(result.donators)
          setDonations(result.donations)
        }
      } catch (error) {
        console.error('Error fetching donators:', error)
      }
    }

    fetchDonators()
  }, [id, getDonators])

  // Fetch donator profit info only when campaign has collected funds
  useEffect(() => {
    const fetchDonatorProfit = async () => {
      if (!contract || !address) return
      try {
        // campaign may be undefined; ensure amountCollected > 0 before calling
        if (campaign && campaign.amountCollected && Number(campaign.amountCollected) > 0) {
          const res = await contract.call('getDonatorProfitInfo', [id, address])
          setDonatorProfit(res)
        } else {
          setDonatorProfit(null)
        }
      } catch (error) {
        console.error('Error fetching donator profit:', error)
        setDonatorProfit(null)
      }
    }

    fetchDonatorProfit()
  }, [contract, address, campaign, id])

  // Update balance and profit when component mounts
  useEffect(() => {
    const fetchBalanceAndProfit = async () => {
      if (contract && id) {
        try {
          if (campaign) {
            setAvailableBalance(ethers.utils.formatEther(campaign.amountCollected))
          }
          if (profitInfo) {
            setTotalProfit(ethers.utils.formatEther(profitInfo.totalProfit))
          }
        } catch (error) {
          console.error("Error fetching balance and profit:", error)
        }
      }
    }

    fetchBalanceAndProfit()
  }, [contract, id, campaign, profitInfo])

  const handleContribute = async () => {
    if (!contribution || parseFloat(contribution) <= 0) {
      setErrorMessage('Please enter a valid amount')
      return
    }

    try {
      setIsSubmitting(true)
      setErrorMessage('')
      
      const tx = await donateToCampaign(parseInt(id), contribution)
      
      if (tx) {
        setSuccessMessage('Contribution successful! Thank you for supporting the project.')
        setContribution('0.1')
        
        // Refresh investor list after successful contribution
        const result = await getDonators(id)
        if (result) {
          setDonators(result.donators)
          setDonations(result.donations)
        }
      }
    } catch (error) {
      console.error('Error when contributing:', error)
      setErrorMessage('An error occurred while contributing. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  // Handle when user adds a comment
  const handleAddComment = async () => {
    if (!newComment.trim()) {
      setErrorMessage("Please enter a comment")
      return
    }

    try {
      setIsSubmitting(true)

      // Prefer user-provided alias from wallet settings when available
      let displayName = 'Anonymous User'
      try {
        const raw = localStorage.getItem('wallet_settings')
        if (raw) {
          const s = JSON.parse(raw)
          if (s?.alias && s.alias.toString().trim().length > 0) {
            displayName = s.alias.toString().trim()
          }
        }
      } catch (e) {
        // ignore parsing errors
      }

      const commentData = {
        id: `comment-${Date.now()}`,
        user: {
          name: displayName,
          avatar: `/placeholder.svg`,
        },
        content: newComment,
        date: new Date().toLocaleDateString("en-US")
      }

      setComments([commentData, ...comments])
      setNewComment("")
      setErrorMessage("")
    } catch (error) {
      console.error("Error adding comment:", error)
      setErrorMessage("An error occurred while adding the comment. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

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

  const handleRequestFastFunding = async () => {
    if (!address) {
      toast.error("Please connect your wallet")
      return
    }

    // Kiểm tra trạng thái chiến dịch
    if (!campaignStatus) {
      toast.error("Unable to check campaign status")
      return
    }

    if (campaignStatus.isActive) {
      toast.error("Campaign is already active. Cannot request fast funding.")
      return
    }

    if (campaignStatus.isCompleted) {
      toast.error("Campaign has been completed. Cannot request fast funding.")
      return
    }

    if (!reason) {
      toast.error("Please enter a reason for fast funding")
      return
    }

    if (!identityVerification) {
      toast.error("Please upload identity verification documents")
      return
    }

    if (collateralType === 'document' && !collateral) {
      toast.error("Please upload collateral documents")
      return
    }

    if (collateralType === 'token') {
      if (!collateralToken) {
        toast.error("Please enter the token address")
        return
      }
      if (!collateralAmount || Number(collateralAmount) <= 0) {
        toast.error("Please enter a valid token amount")
        return
      }
    }

    if (collateralType === 'nft') {
      if (!collateralNFT) {
        toast.error("Please enter the NFT address")
        return
      }
      if (!collateralNFTId) {
        toast.error("Please enter the NFT ID")
        return
      }
    }

    try {
      setIsRequestingFunds(true)
      const collateralTypeEnum = collateralType === 'document' ? 1 : collateralType === 'token' ? 2 : 3
      
      // Upload files to IPFS or other storage
      const identityVerificationUrl = "ipfs://" // Replace with actual upload
      const collateralUrl = collateral ? "ipfs://" : "" // Replace with actual upload

      // Thêm retry logic
      const maxRetries = 3
      let retryCount = 0
      let success = false

      while (retryCount < maxRetries && !success) {
        try {
          await contract?.call("requestFastFunding", [
            id,
            reason,
            identityVerificationUrl,
            collateralUrl,
            collateralType === 'token' ? collateralToken : "0x0000000000000000000000000000000000000000",
            collateralType === 'token' ? ethers.utils.parseEther(collateralAmount) : 0,
            collateralType === 'nft' ? collateralNFT : "0x0000000000000000000000000000000000000000",
            collateralType === 'nft' ? Number(collateralNFTId) : 0,
            collateralTypeEnum
          ])
          success = true
          toast.success("Fast funding request submitted")
          setShowRequestDialog(false)
        } catch (error: any) {
          retryCount++
          if (error.message?.includes("Too Many Requests")) {
            if (retryCount < maxRetries) {
              // Wait for an increasing delay before retrying
              await new Promise(resolve => setTimeout(resolve, 2000 * retryCount))
              continue
            }
          }
          throw error
        }
      }

      if (!success) {
        throw new Error("Unable to submit request after multiple attempts")
      }
    } catch (error: any) {
      console.error("Error requesting fast funding:", error)
      if (error.message?.includes("Too Many Requests")) {
        toast.error("Too many requests. Please try again in a few minutes.")
      } else if (error.message?.includes("Campaign is already active")) {
        toast.error("Campaign is already active. Cannot request fast funding.")
      } else {
        toast.error("An error occurred while submitting the fast funding request")
      }
    } finally {
      setIsRequestingFunds(false)
    }
  }

  const handleClaimProfit = async () => {
    if (!canClaim || !contract) return

    try {
      setIsClaiming(true)
      const tx = await contract.call("claimProfit", [id])
      await tx.wait()
      toast.success("Profit claimed successfully!")
    } catch (error) {
      console.error("Error claiming profit:", error)
      toast.error("Unable to claim profit. Please try again later.")
    } finally {
      setIsClaiming(false)
    }
  }

  const handleWithdraw = async () => {
    if (!canWithdraw /* || !withdrawAmount */ || !contract) {
      toast.error("Cannot withdraw. Project must be completed or expired.")
      return
    }

    try {
      setIsWithdrawing(true)
      // const amountInWei = ethers.utils.parseEther(withdrawAmount) // Tạm thời bỏ điều kiện số tiền
      const tx = await contract.call("withdrawCampaignFunds", [id])
      await tx.wait()
      toast.success("Withdraw successful!")
      setShowWithdrawDialog(false)
      setWithdrawAmount("")
    } catch (error) {
      console.error("Error withdrawing:", error)
      toast.error("Unable to withdraw. Please try again later.")
    } finally {
      setIsWithdrawing(false)
    }
  }

  const handleReportProfit = async () => {
    if (!profitAmount || !contract) return

    try {
      setIsReportingProfit(true)
      const amountInWei = ethers.utils.parseEther(profitAmount)
      const tx = await contract.call("reportProfit", [id, amountInWei], {
        value: amountInWei
      })
      await tx.wait()
      toast.success("Báo cáo lợi nhuận thành công!")
      setShowReportProfitDialog(false)
      setProfitAmount("")
    } catch (error: any) {
      console.error("Error reporting profit:", error)
      if (error.message?.includes("Must wait for profit distribution period")) {
        toast.error("Must wait for the profit distribution period between reports")
      } else {
        toast.error("Unable to report profit. Please try again later.")
      }
    } finally {
      setIsReportingProfit(false)
    }
  }

  return (
    <Container>
      <div className="mx-auto max-w-7xl mt-20">
        <div className="bg-card/80 backdrop-blur-sm border border-white/20 rounded-2xl p-8 shadow-lg">
        {/* Display error or success messages */}
        {errorMessage && (
          <div className="mb-4 rounded-2xl p-4 bg-red-50 border border-red-200 text-red-700">
            {errorMessage}
          </div>
        )}
        
        {successMessage && (
          <div className="mb-4 rounded-md bg-green-500/20 p-4 text-green-300">
            {successMessage}
          </div>
        )}
        
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Left column - Project information */}
          <div className="col-span-2 space-y-6">
            <div className="overflow-hidden rounded-2xl glass relative">
              <div className="relative h-80 w-full">
                <Image
                  src={image || "/placeholder.svg"}
                  alt={title}
                  fill
                  className="object-cover"
                />

                {/* Glass overlay on top of the image - shows owner */}
                <div className="absolute top-4 left-4 flex items-center gap-3 glass px-3 py-2 rounded-xl">
                  <div className="w-9 h-9 rounded-full bg-white/10 ring-1 ring-brand/30 flex items-center justify-center text-sm font-semibold text-brand-700">
                    {owner?.slice(2,6)}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-medium text-brand-700">{owner?.slice(0,6)}...{owner?.slice(-4)}</span>
                    <span className="text-xs text-brand-700">Project Owner</span>
                  </div>
                </div>

                {/* Percentage badge on top-right */}
                <div className="absolute top-4 right-4 glass px-3 py-2 rounded-xl">
                  <span className="text-sm font-semibold text-brand-700">{percentage}%</span>
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="flex justify-between">
                <h1 className="text-3xl font-bold">{title}</h1>
                
              </div>
              
              {/* Project progress */}
                <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="font-medium text-brand-700">{percentage}% Completed</span>
                  <span>
                    {amountCollected} / {target} ETH
                  </span>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-full bg-white/20">
                  <div
                    className="h-full rounded-full bg-brand-500"
                    style={{ width: `${percentage}%` }}
                  ></div>
                </div>
              </div>
              
              {/* Tabs */}
              <div className="border-b border-white/30">
                <div className="flex space-x-8">
                  <button
                    className={`border-b-2 px-4 py-2 font-medium ${
                      activeTab === "about"
                        ? "border-brand-500 text-brand-500"
                        : "border-transparent hover:text-gray-500"
                    }`}
                    onClick={() => setActiveTab("about")}
                  >
                    About
                  </button>
                  <button
                    className={`border-b-2 px-4 py-2 font-medium ${
                      activeTab === "backers"
                        ? "border-brand-500 text-brand-500"
                        : "border-transparent hover:text-gray-500"
                    }`}
                    onClick={() => setActiveTab("backers")}
                  >
                    Investors ({donators.length})
                  </button>
                  <button
                    className={`border-b-2 px-4 py-2 font-medium ${
                      activeTab === "comments"
                        ? "border-brand-500 text-brand-500"
                        : "border-transparent hover:text-gray-500"
                    }`}
                    onClick={() => setActiveTab("comments")}
                  >
                    Comments ({comments.length})
                  </button>
                </div>
              </div>
              
              {/* Add fast funding request button for project owner */}
              {owner === address && (
                <div className="flex justify-end">
                  <Button
                    onClick={() => setShowRequestDialog(true)}
                    className="bg-brand-500 hover:bg-brand-600 text-white"
                  >
                    <Rocket className="w-4 h-4 mr-2" />
                    Request Fast Funding
                  </Button>
                </div>
              )}

              {/* Add withdraw funds button for project owner */}
              {address && owner === address && (
                <div className="flex justify-end">
                  <Button
                    onClick={() => setShowWithdrawDialog(true)}
                    className="bg-green-500 hover:bg-green-600 text-white"
                  >
                    Withdraw Funds
                  </Button>
                </div>
              )}

              {/* Add report profit button for project owner */}
              {address && owner === address && (
                <div className="flex justify-end">
                  <Button
                    onClick={() => setShowReportProfitDialog(true)}
                    className="bg-blue-500 hover:bg-blue-600 text-white"
                  >
                    Report Profit
                  </Button>
                </div>
              )}

              {/* Fast funding request dialog */}
              <Dialog open={showRequestDialog} onOpenChange={setShowRequestDialog}>
                  <DialogContent className="glass p-6 rounded-2xl max-w-2xl mx-auto">
                  <DialogHeader>
                    <DialogTitle>Fast Funding Request</DialogTitle>
                    <DialogDescription>
                      Please provide the required information to request fast funding
                    </DialogDescription>
                  </DialogHeader>
                    <div className="space-y-4 py-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Reason for fast funding</label>
                      <textarea
                        value={reason}
                        onChange={(e) => setReason(e.target.value)}
                        placeholder="Enter the reason for fast funding..."
                          className="w-full rounded-lg border border-white/10 bg-white/5 p-4 text-brand-700 focus:border-brand-500 focus:outline-none"
                        rows={4}
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Identity Verification Document</label>
                      <input
                        type="file"
                        accept=".pdf,.jpg,.jpeg,.png"
                        onChange={handleIdentityVerificationChange}
                        className="w-full rounded-lg border border-white/10 bg-white/5 p-4 text-brand-700 focus:border-brand-500 focus:outline-none"
                      />
                      <p className="text-sm text-gray-400">
                        Upload ID/passport to verify identity
                      </p>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium">Collateral Type</label>
                      <select
                        value={collateralType}
                        onChange={(e) => setCollateralType(e.target.value as 'document' | 'token' | 'nft')}
                        className="w-full rounded-lg border border-white/10 bg-white/5 p-4 text-brand-700 focus:border-brand-500 focus:outline-none"
                      >
                        <option value="document">Document</option>
                        <option value="token">Token</option>
                        <option value="nft">NFT</option>
                      </select>
                    </div>

                    {collateralType === 'document' && (
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Collateral Document</label>
                        <input
                          type="file"
                          accept=".pdf,.jpg,.jpeg,.png"
                          onChange={handleCollateralChange}
                          className="w-full rounded-lg border border-white/10 bg-white/5 p-4 text-brand-700 focus:border-brand-500 focus:outline-none"
                        />
                        <p className="text-sm text-gray-400">
                          Upload documents proving ownership of the collateral asset
                        </p>
                      </div>
                    )}

                    {collateralType === 'token' && (
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <label className="text-sm font-medium">Token Address</label>
                          <Input
                            value={collateralToken}
                            onChange={(e) => setCollateralToken(e.target.value)}
                            placeholder="0x..."
                            className="w-full"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium">Token Amount</label>
                          <Input
                            type="number"
                            value={collateralAmount}
                            onChange={(e) => setCollateralAmount(e.target.value)}
                            placeholder="0.0"
                            className="w-full"
                          />
                        </div>
                      </div>
                    )}

                    {collateralType === 'nft' && (
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <label className="text-sm font-medium">NFT Address</label>
                          <Input
                            value={collateralNFT}
                            onChange={(e) => setCollateralNFT(e.target.value)}
                            placeholder="0x..."
                            className="w-full"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium">NFT ID</label>
                          <Input
                            type="number"
                            value={collateralNFTId}
                            onChange={(e) => setCollateralNFTId(e.target.value)}
                            placeholder="0"
                            className="w-full"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                      <DialogFooter>
                        <Button onClick={() => setShowRequestDialog(false)} variant="outline">
                          Cancel
                        </Button>
                        <Button onClick={handleRequestFastFunding} className="bg-brand-500 hover:bg-brand-600 text-white">
                          Submit Request
                        </Button>
                      </DialogFooter>
                </DialogContent>
              </Dialog>

              {/* Dialog rút tiền */}
              <Dialog open={showWithdrawDialog} onOpenChange={setShowWithdrawDialog}>
                  <DialogContent className="glass p-6 rounded-2xl max-w-lg mx-auto">
                  <DialogHeader>
                    <DialogTitle>Withdraw Funds from Project</DialogTitle>
                    <DialogDescription>
                      {isCampaignEnded 
                        ? "You will withdraw all funds raised from the project."
                        : "Project must be completed or expired to withdraw funds."}
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4 py-4">
                      <div className="text-sm text-brand-600">
                        <p>Available balance: {campaign ? ethers.utils.formatEther(campaign.amountCollected) : "0"} ETH</p>
                        <p>Profit due: {profitInfo ? ethers.utils.formatEther(profitInfo.totalProfit) : "0"} ETH</p>
                        {!isCampaignEnded && (
                          <p className="text-amber-400 mt-2">Project not ended. {remainingDays} days left.</p>
                        )}
                      </div>
                  </div>
                    <DialogFooter>
                      <Button
                        onClick={handleWithdraw}
                        disabled={isWithdrawing || !canWithdraw}
                        className="w-full bg-green-500 hover:bg-green-600 text-white"
                      >
                        {isWithdrawing ? "Processing..." : canWithdraw ? "Confirm Withdraw" : "Cannot Withdraw"}
                      </Button>
                    </DialogFooter>
                </DialogContent>
              </Dialog>

              {/* Dialog báo cáo lợi nhuận */}
              <Dialog open={showReportProfitDialog} onOpenChange={setShowReportProfitDialog}>
                  <DialogContent className="glass p-6 rounded-2xl max-w-lg mx-auto">
                  <DialogHeader>
                    <DialogTitle>Report Profit</DialogTitle>
                    <DialogDescription>
                      Enter the ETH profit amount you want to report. This ETH will be sent with the transaction.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4 py-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Profit ETH Amount</label>
                      <input
                        type="number"
                        value={profitAmount}
                        onChange={(e) => setProfitAmount(e.target.value)}
                        placeholder="0.0"
                        step="0.01"
                        min="0"
                          className="w-full rounded-lg border border-white/10 bg-white/5 p-4 text-brand-700 focus:border-brand-500 focus:outline-none"
                      />
                    </div>
                      <div className="text-sm text-brand-600">
                      <p>Fixed profit: {campaign?.fixedProfitShare || 'N/A'}</p>
                      <p>Total profit: {profitInfo ? ethers.utils.formatEther(profitInfo.totalProfit) : "0"} ETH</p>
                      <p>Last report: {profitInfo ? new Date(Number(profitInfo.lastProfitReport) * 1000).toLocaleDateString() : "None"}</p>
                      <p>Next report: {profitInfo ? new Date(Number(profitInfo.nextProfitReport) * 1000).toLocaleDateString() : "None"}</p>
                      <p className="text-amber-400 mt-2">
                        Wait time between reports: {profitInfo ? Math.floor(Number(profitInfo.profitDistributionPeriod) / (24 * 60 * 60)) : 0} days
                      </p>
                    </div>
                  </div>
                    <DialogFooter>
                      <Button onClick={() => setShowReportProfitDialog(false)} variant="outline">
                        Cancel
                      </Button>
                      <Button 
                        onClick={handleReportProfit} 
                        disabled={isReportingProfit || !profitAmount}
                        className="bg-brand-500 hover:bg-brand-600 text-white"
                      >
                        {isReportingProfit ? "Processing..." : "Report"}
                      </Button>
                    </DialogFooter>
                </DialogContent>
              </Dialog>

              {/* Nội dung tab */}
              <div className="min-h-[400px]">
                {/* Tab About */}
                {activeTab === "about" && (
                  <div className="glass p-6 rounded-2xl">
                    <h3 className="text-lg font-semibold text-brand-700 mb-3">About</h3>
                    <div className="prose max-w-none text-gray-700" dangerouslySetInnerHTML={{ __html: content.replace(/\n/g, '<br />') }} />
                  </div>
                )}
                
                {/* Tab Investors */}
                {activeTab === "backers" && (
                  <div className="glass p-4 rounded-2xl">
                    <h3 className="text-lg font-semibold text-brand-700 mb-4">Investors ({donators.length})</h3>
                    <InvestorsSection
                      donators={donators}
                      donations={donations}
                      amountCollected={amountCollected}
                    />
                  </div>
                )}
                
                {/* Tab Comments */}
                {activeTab === "comments" && (
                  <div className="space-y-6">
                    <div className="space-y-4">
                      <textarea
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        placeholder="Share your support or feedback for this project..."
                        className="w-full rounded-xl border border-white/30 bg-white/5 p-4 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-200"
                        rows={4}
                      />
                      <Button
                        onClick={handleAddComment}
                        disabled={isSubmitting}
                        className="w-full bg-brand-500 text-white rounded-2xl"
                      >
                        {isSubmitting ? "Posting..." : "Post Comment"}
                      </Button>
                    </div>

                    <div className="space-y-4">
                      {comments.map((comment) => (
                        <div key={comment.id} className="rounded-2xl glass p-4">
                          <div className="flex items-center space-x-3">
                            <div className="h-10 w-10 overflow-hidden rounded-full ring-1 ring-white/40">
                              <Image
                                src={comment.user.avatar}
                                alt={comment.user.name}
                                width={40}
                                height={40}
                                className="object-cover"
                              />
                            </div>
                            <div>
                              <p className="font-medium text-foreground">{comment.user.name}</p>
                              <p className="text-sm text-gray-500">{comment.date}</p>
                            </div>
                          </div>
                          <p className="mt-3 text-gray-700">{comment.content}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
          
          {/* Right column - Contribution and profit information */}
          <div className="space-y-6">
            <div className="rounded-2xl glass p-6">
              <h2 className="text-xl font-bold text-brand-700">Project Information</h2>
              
              <div className="mt-4 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Goal</span>
                  <span className="font-medium">{target} ETH</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Amount Raised</span>
                  <span className="font-medium">
                    {ethers.utils.formatEther(ethers.utils.parseEther(amountCollected.toString()))} ETH
                  </span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Supporters</span>
                  <span className="font-medium">{donators.length}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Time Remaining</span>
                  <span className="font-medium">{remainingDays} days</span>
                </div>

                {/* Add profit information section */}
                <div className="mt-4 border-t border-white/30 pt-4">
                  <h3 className="mb-3 text-lg font-semibold">Profit Information</h3>
                  
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400">Total Profit</span>
                      <span className="font-medium text-green-400">
                        {profitInfo ? ethers.utils.formatEther(profitInfo.totalProfit) : '0'} ETH
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-gray-400">Fixed Profit Share</span>
                      <span className="font-medium">
                        {campaign?.fixedProfitShare || 'N/A'}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-gray-400">Last Report</span>
                      <span className="font-medium">
                        {profitInfo && Number(profitInfo.lastProfitReport) > 0 
                          ? new Date(Number(profitInfo.lastProfitReport) * 1000).toLocaleDateString() 
                          : "Not yet"}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-gray-400">Next Report</span>
                      <span className="font-medium">
                        {profitInfo && Number(profitInfo.nextProfitReport) > 0 
                          ? new Date(Number(profitInfo.nextProfitReport) * 1000).toLocaleDateString() 
                          : "Not yet"}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-gray-400">Report Interval</span>
                      <span className="font-medium">
                        {profitInfo ? Math.floor(Number(profitInfo.profitDistributionPeriod) / (24 * 60 * 60)) : 0} days
                      </span>
                    </div>
                  </div>
                </div>

                {/* Add investor profit information section if they have invested */}
                {donatorProfit && Number(donatorProfit.donationAmount) > 0 && (
                  <div className="mt-4 border-t border-gray-700 pt-4">
                    <h3 className="mb-3 text-lg font-semibold">Your Profit</h3>
                    
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400">Amount Invested</span>
                        <span className="font-medium">
                          {ethers.utils.formatEther(donatorProfit.donationAmount)} ETH
                        </span>
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="text-gray-400">Profit Earned</span>
                        <span className="font-medium text-green-400">
                          {ethers.utils.formatEther(donatorProfit.profitShare)} ETH
                        </span>
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="text-gray-400">Last Claim</span>
                        <span className="font-medium">
                          {Number(donatorProfit.lastClaim) === 0 
                            ? "Not claimed yet" 
                            : new Date(Number(donatorProfit.lastClaim) * 1000).toLocaleDateString()}
                        </span>
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="text-gray-400">Next Claim</span>
                        <span className="font-medium">
                          {Number(donatorProfit.lastClaim) === 0 
                            ? "Not claimed yet" 
                            : new Date((Number(donatorProfit.lastClaim) + Number(profitInfo?.profitDistributionPeriod || 0)) * 1000).toLocaleDateString()}
                        </span>
                      </div>

                      {/* Add claim profit button */}
                      <div className="mt-4">
                        <Button
                          onClick={handleClaimProfit}
                          disabled={!canClaim || isClaiming}
                          className="w-full bg-green-500 hover:bg-green-600 text-white disabled:bg-gray-600"
                        >
                          {isClaiming ? "Processing..." : canClaim ? "Claim Profit" : "No profit to claim yet"}
                        </Button>
                        {!canClaim && Number(donatorProfit.profitShare) > 0 && (
                          <p className="mt-2 text-sm text-amber-400">
                            You can claim your profit on {new Date((Number(donatorProfit.lastClaim) + Number(profitInfo?.profitDistributionPeriod || 0)) * 1000).toLocaleDateString()}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
              
              {/* Contribution section */}
              <div className="mt-6 space-y-4">
                <div>
                  <label htmlFor="amount" className="mb-2 block text-sm font-medium text-gray-600">
                    ETH Amount to Contribute
                  </label>
                  <Input
                    id="amount"
                    type="number"
                    step="0.01"
                    min="0.01"
                    value={contribution}
                    onChange={(e) => setContribution(e.target.value)}
                    className="w-full"
                    disabled={isCampaignEnded}
                  />
                </div>

                <Button
                  onClick={handleContribute}
                  disabled={isSubmitting || isDonating || Number(remainingDays) <= 0 || isCampaignEnded}
                  className="w-full bg-brand-500 text-white rounded-2xl"
                >
                  {isSubmitting || isDonating ? "Processing..." : isCampaignEnded ? "Project Ended" : "Contribute Now"}
                </Button>
                {isCampaignEnded && (
                  <p className="text-sm text-amber-400 mt-2">
                    Project has reached its target or deadline. Cannot contribute further.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
        </div>
      </div>
    </Container>
  )
}

export default ProjectDetail
