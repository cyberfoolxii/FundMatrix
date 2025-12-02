'use client'
import { useCrowdfunding } from "@/app/hooks/useCrowdfunding"
import { useEffect, useState } from "react"
import { Coins, Users, Clock, TrendingUp } from "lucide-react"

const Statistics = () => {
  const { getCampaigns } = useCrowdfunding()
  const [stats, setStats] = useState({
    totalProjects: 0,
    totalDonations: 0,
    totalDonators: 0,
    successRate: 0
  })

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const campaigns = await getCampaigns()
        const totalProjects = campaigns.length
        const totalDonations = campaigns.reduce((acc, campaign) => acc + Number(campaign.amountCollected), 0)
        const totalDonators = campaigns.reduce((acc, campaign) => acc + (campaign.donators?.length || 0), 0)
        const successRate = totalProjects > 0 ? (campaigns.filter(c => Number(c.amountCollected) >= Number(c.target)).length / totalProjects) * 100 : 0
        setStats({
          totalProjects,
          totalDonations,
          totalDonators,
          successRate
        })
      } catch (error) {
        console.error('Error fetching stats:', error)
      }
    }
    fetchStats()
  }, [getCampaigns])

  const statsItems = [
    {
      icon: <Coins className="w-6 h-6 text-primary" />,
      label: "Total Projects",
      value: stats.totalProjects
    },
    {
      icon: <Users className="w-6 h-6 text-primary" />,
      label: "Total Supporters",
      value: stats.totalDonators
    },
    {
      icon: <Clock className="w-6 h-6 text-primary" />,
      label: "Total Funds Raised",
      value: `${stats.totalDonations.toFixed(2)} ETH`
    },
    {
      icon: <TrendingUp className="w-6 h-6 text-primary" />,
      label: "Success Rate",
      value: `${stats.successRate.toFixed(1)}%`
    }
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
      {statsItems.map((item, index) => (
        <div
          key={index}
          className="group relative glass rounded-xl p-6 border border-white/30 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
        >
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white/30 rounded-xl group-hover:bg-white/40 transition-colors duration-300 text-brand-600">
              {item.icon}
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-600 mb-2">{item.label}</p>
              <p className="text-3xl font-bold text-black">{item.value}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default Statistics