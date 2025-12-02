'use client'

import { useRouter } from "next/navigation"
import Image from "next/image"
import { Progress } from "../ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar"
import { useCrowdfunding } from "@/app/hooks/useCrowdfunding"
import { Trash2, Heart, Share2, MessageCircle, Clock, Users, Coins, Eye, EyeOff } from "lucide-react"
import { useState, useEffect } from "react"
import { daysLeft } from "@/app/utils"
import { Button } from "../ui/button"
import { toast } from "react-hot-toast"
import { useContract, useContractRead, useContractWrite } from "@thirdweb-dev/react"
import { ethers } from "ethers"
import { Input } from "../ui/input"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog"

interface CardProjectProps {
  id: string
  image: string
  title: string
  content: string
  target: number | string
  raised: number | string
  deadline: string
  initialDonators?: string[]
  author: {
    name: string
    avatar: string
  }
}

const CardProject = ({
  id,
  image,
  title,
  content,
  target,
  raised,
  deadline,
  initialDonators = [],
  author,
}: CardProjectProps) => {
  const router = useRouter()
  const { address, deleteCampaign } = useCrowdfunding()
  const [isDeleting, setIsDeleting] = useState(false)
  const [isLiked, setIsLiked] = useState(false)
  const [campaignData, setCampaignData] = useState<any>(null)
  const [donatorInfo, setDonatorInfo] = useState<{
    addresses: string[]
    amounts: string[]
  }>({ addresses: [], amounts: [] })
  const [donatorProfitInfo, setDonatorProfitInfo] = useState<{
    donationAmount: string
    profitShare: string
    lastClaim: string
  }>({ donationAmount: '0', profitShare: '0', lastClaim: '0' })
  const [isLoading, setIsLoading] = useState(true)
  const [amount, setAmount] = useState("")
  const [isDonating, setIsDonating] = useState(false)
  const [showFullAddress, setShowFullAddress] = useState(false)

  const { contract } = useContract(process.env.NEXT_PUBLIC_CONTRACT_ADDRESS)
  const { data: campaign } = useContractRead(contract, "campaigns", [id])
  const { data: donatorsData } = useContractRead(contract, "getDonators", [id])
  // donatorProfit will be fetched conditionally below to avoid calling the contract
  // when amountCollected is zero (which can cause a revert/division by zero).
  const [donatorProfitData, setDonatorProfitData] = useState<any>(null)
  const { data: campaignProfitInfo } = useContractRead(contract, "getCampaignProfitInfo", [id])
  const { mutateAsync: donate } = useContractWrite(contract, "donateToCampaign")

  useEffect(() => {
    if (campaign) {
      setCampaignData(campaign)
    }
    if (donatorsData) {
      setDonatorInfo({
        addresses: donatorsData[0],
        amounts: donatorsData[1].map((amount: any) => ethers.utils.formatEther(amount))
      })
    }
    // If donatorProfitData is available, map it to the UI state
    if (donatorProfitData) {
      try {
        setDonatorProfitInfo({
          donationAmount: ethers.utils.formatEther(donatorProfitData.donationAmount),
          profitShare: ethers.utils.formatEther(donatorProfitData.profitShare),
          lastClaim: donatorProfitData.lastClaim.toString()
        })
      } catch (e) {
        console.error('Error parsing donatorProfitData:', e)
      }
    }
    // We can consider the essential data loaded once `campaign` and `donatorsData`
    // are available. `donatorProfitData` is optional (may be `null` when no funds),
    // so don't block the UI on it.
    if (campaign && donatorsData) {
      setIsLoading(false)
    }
  }, [campaign, donatorsData, donatorProfitData])

  // Fetch donator profit info only when campaign has collected funds
  useEffect(() => {
    const fetchDonatorProfit = async () => {
      if (!contract || !address || !campaignData) return
      try {
        const collected = campaignData.amountCollected ? Number(campaignData.amountCollected) : 0
        if (collected > 0) {
          const res = await contract.call("getDonatorProfitInfo", [id, address])
          setDonatorProfitData(res)
        } else {
          setDonatorProfitData(null)
        }
      } catch (error) {
        console.error('Error fetching donator profit:', error)
        setDonatorProfitData(null)
      }
    }

    fetchDonatorProfit()
  }, [contract, address, campaignData, id])

  const percentage = campaignData ? (Number(campaignData.amountCollected) / Number(campaignData.target)) * 100 : 0
  const remainingDays = campaignData ? daysLeft(parseInt(campaignData.deadline)) : 0
  const uniqueDonators = donatorInfo.addresses.length
  
  // Profit rate from project info
  const profitRate = campaignData?.profitShare ? Number(campaignData.profitShare) : 0

  const handleClick = () => {
    router.push(`/projects/${id}`)
  }

  const handleDelete = async (e: React.MouseEvent) => {
    e.stopPropagation()
    if (!window.confirm('Are you sure you want to delete this project?')) return

    try {
      setIsDeleting(true)
      await deleteCampaign(id)
      toast.success('Project deleted successfully!')
      window.location.reload()
    } catch (error) {
      console.error('Error deleting project:', error)
      toast.error('Unable to delete project. Please try again later.')
    } finally {
      setIsDeleting(false)
    }
  }

  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation()
    setIsLiked(!isLiked)
    toast.success(isLiked ? 'Project unliked' : 'Project liked')
  }

  const handleShare = (e: React.MouseEvent) => {
    e.stopPropagation()
    const url = window.location.origin + `/projects/${id}`
    navigator.clipboard.writeText(url)
    toast.success('Share link copied!')
  }

  const handleDonate = async () => {
    if (!amount || Number(amount) <= 0) {
      toast.error('Please enter a valid ETH amount')
      return
    }

    try {
      setIsDonating(true)
      const amountInWei = ethers.utils.parseEther(amount)
      await donate({ args: [id], overrides: { value: amountInWei } })
      toast.success('Donation successful!')
      setAmount("")
    } catch (error) {
      console.error('Error donating:', error)
      toast.error('Unable to donate. Please try again later.')
    } finally {
      setIsDonating(false)
    }
  }

  const getImageUrl = (imageUrl: string) => {
    if (!imageUrl || imageUrl === 'undefined') return '/placeholder.svg'
    
    try {
      if (imageUrl.startsWith('ipfs://')) {
        const path = imageUrl.replace('ipfs://', '')
        return `https://ipfs.io/ipfs/${path}`
      }
      
      if (imageUrl.startsWith('http')) {
        if (imageUrl.includes('/ipfs/')) {
          const path = imageUrl.substring(imageUrl.indexOf('/ipfs/') + 6)
          return `https://ipfs.io/ipfs/${path}`
        }
        return imageUrl
      }

      return '/placeholder.svg'
    } catch (error) {
      console.error('Error parsing image URL:', error)
      return '/placeholder.svg'
    }
  }

  const formatRemainingTime = (days: number) => {
    if (days < 0) return 'Ended'
    if (days === 0) return '1 day left'
    return `${days} days left`
  }

if (isLoading) {
  return (
    <div className="bg-card/80 backdrop-blur-sm rounded-xl overflow-hidden shadow-sm border border-border/50 animate-pulse relative">
      <div className="h-48 bg-muted relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-muted/30 to-transparent" />
      </div>
      <div className="p-6 space-y-4">
        <div className="h-6 bg-muted rounded w-3/4" />
        <div className="h-4 bg-muted rounded w-full" />
        <div className="h-4 bg-muted rounded w-2/3" />
      </div>
    </div>
  )
}

  return (
    <div 
      className="group relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-white/30 hover:backdrop-blur-sm hover:bg-white/5 hover:border-white/30 hover:-translate-y-2 hover:scale-[1.01]"
      onClick={handleClick}
  >
    {/* Shimmer effect on hover */}
    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
      <div className="absolute inset-0 bg-gradient-to-r from-brand-200/20 via-transparent to-brand-50/20 animate-shimmer" />
    </div>

    {address === author.name && (
      <Button
        onClick={handleDelete}
        disabled={isDeleting}
        variant="destructive"
        size="icon"
        className="absolute top-3 right-3 z-10 bg-destructive/90 hover:bg-destructive backdrop-blur-sm"
      >
        <Trash2 className="w-5 h-5" />
      </Button>
    )}

    <div className="relative h-48 w-full overflow-hidden">
      <img
        src={getImageUrl(image)}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        onError={(e) => {
          console.error('Error loading image:', e)
          e.currentTarget.src = '/placeholder.svg'
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none bg-gradient-to-r from-brand-200/40 via-transparent to-brand-50/30 animate-shimmer" />
      
      {/* Hiệu ứng lấp lánh trên ảnh */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-1000">
        <div className="absolute top-10 left-10 w-24 h-24 bg-gradient-to-br from-brand-200 to-brand-50 rounded-full blur-xl animate-pulse" />
        <div className="absolute top-20 right-20 w-20 h-20 bg-gradient-to-br from-brand-50 to-brand-200 rounded-full blur-lg animate-pulse delay-300" />
        <div className="absolute bottom-16 left-1/4 w-16 h-16 bg-gradient-to-tr from-brand-100 to-transparent rounded-full blur-xl animate-pulse delay-700" />
      </div>
    </div>
    
    <div className="p-6 space-y-4 relative z-10">
      <div>
        <h3 className="text-xl font-semibold text-foreground mb-2">{title}</h3>
        <p className="text-muted-foreground text-sm line-clamp-2">{content}</p>
      </div>
      
        <div className="space-y-3">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Raised</span>
            <span className="text-foreground font-semibold">
            {donatorInfo.amounts.length > 0 
              ? donatorInfo.amounts.reduce((sum, amount) => sum + Number(amount), 0).toFixed(4)
              : '0'} ETH
          </span>
        </div>
          <Progress value={percentage} className="relative overflow-visible">
           <div className="absolute inset-0 bg-gradient-to-r from-brand-200 to-brand-50 rounded-full blur-sm opacity-60" />
        </Progress>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Target</span>
          <span className="text-foreground font-medium">{ethers.utils.formatEther(campaignData?.target || '0')} ETH</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Fixed profit</span>
          <span className="text-green-300 font-medium">
            {campaignData?.fixedProfitShare || 'N/A'}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Avatar className="border-2 border-brand-100">
          <AvatarImage src={author.avatar} />
          <AvatarFallback className="bg-gradient-to-br from-brand-200/20 to-brand-50/20 text-brand-700">{(author.name || '').slice(0, 2)}</AvatarFallback>
        </Avatar>
        <div>
          <p className="text-sm text-muted-foreground">Created by</p>
          <div className="flex items-center gap-2">
            <p className="text-foreground font-medium">
              {showFullAddress ? author.name : `${(author.name || '').slice(0, 6)}...${(author.name || '').slice(-4)}`}
            </p>
            <button
              onClick={(e) => { e.stopPropagation(); setShowFullAddress(!showFullAddress) }}
              aria-label={showFullAddress ? 'Hide full address' : 'Show full address'}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              {showFullAddress ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-border/30 pt-4">
        <div className="flex items-center gap-2 text-muted-foreground">
          <Clock className="w-4 h-4" />
          <span className="text-sm">{formatRemainingTime(Number(remainingDays))}</span>
        </div>
          <div className="flex items-center gap-2 text-muted-foreground">
          <Users className="w-4 h-4" />
          <span className="text-sm">{uniqueDonators} supporters</span>
        </div>
      </div>

      <div className="flex items-center gap-2 pt-4">
        <Button 
          onClick={handleLike}
          variant={isLiked ? "default" : "outline"}
          size="sm"
          className="flex-1 relative group/button"
        >
          <Heart className="w-4 h-4 mr-2" />
          <span>Like</span>
          <div className="absolute inset-0 opacity-0 group-hover/button:opacity-100 transition-opacity duration-300 bg-gradient-to-r from-brand-200 to-transparent" />
        </Button>
        <Button 
          onClick={handleShare}
          variant="outline"
          size="sm"
          className="flex-1 relative group/button"
        >
          <Share2 className="w-4 h-4 mr-2" />
          <span>Share</span>
          <div className="absolute inset-0 opacity-0 group-hover/button:opacity-100 transition-opacity duration-300 bg-gradient-to-r from-brand-50/20 to-transparent" />
        </Button>
        <Dialog>
          <DialogTrigger asChild>
            <Button
              variant="default"
              size="sm"
              className="flex-1 bg-gradient-to-r from-brand-500 to-brand-200 text-white hover:from-brand-500/90 hover:to-brand-200/90 relative overflow-hidden group/button"
              onClick={(e) => e.stopPropagation()}
            >
              <Coins className="w-4 h-4 mr-2" />
              <span>Donate</span>
              <div className="absolute inset-0 opacity-0 group-hover/button:opacity-30 transition-opacity duration-300 bg-gradient-to-r from-brand-200/30 to-brand-50/30 rounded-lg" />
            </Button>
          </DialogTrigger>
          {/* Dialog content */}
          <DialogContent onClick={(e) => e.stopPropagation()}>
            <DialogHeader>
              <DialogTitle>Back This Project</DialogTitle>
              <DialogDescription>
                Enter the ETH amount you want to contribute. Your support helps bring this project to life.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
  <label className="text-sm font-medium text-foreground">Contribution Amount (ETH)</label>
  <Input
    type="number"
    placeholder="0.0"
    value={amount}
    onChange={(e) => setAmount(e.target.value)}
    min="0"
    step="0.01"
    className="text-black placeholder:text-black/60 bg-white/10 border-border/40 focus:border-brand-600 focus:ring-2 focus:ring-brand-200 focus:ring-offset-0"
  />
</div>
                <div className="text-sm text-muted-foreground">
                <p>Fixed profit: {campaignData?.fixedProfitShare || 'N/A'}</p>
                <p>Amount raised: {donatorInfo.amounts.length > 0 
                  ? donatorInfo.amounts.reduce((sum, amount) => sum + Number(amount), 0).toFixed(4)
                  : '0'} ETH</p>
                <p>Target: {ethers.utils.formatEther(campaignData?.target || '0')} ETH</p>
              </div>
            </div>
            <DialogFooter>
              <Button
                onClick={handleDonate}
                disabled={isDonating}
                className="w-full bg-brand-500 text-white"
              >
                {isDonating ? 'Processing...' : 'Contribute Now'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  </div>
)
}

export default CardProject
