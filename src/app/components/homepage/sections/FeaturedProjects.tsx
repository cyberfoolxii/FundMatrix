'use client'
import { useCrowdfunding } from "@/app/hooks/useCrowdfunding"
import { useEffect, useState } from "react"
import CardProject from "@/app/components/projects/CardProject"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

const FeaturedProjects = () => {
  const { campaigns, isLoadingCampaigns } = useCrowdfunding()
  const [featuredProjects, setFeaturedProjects] = useState<any[]>([])

  useEffect(() => {
    if (campaigns && campaigns.length > 0) {
      const sorted = [...campaigns].sort((a, b) =>
        Number(b.amountCollected) - Number(a.amountCollected)
      )
      setFeaturedProjects(sorted.slice(0, 3))
    }
  }, [campaigns])

  if (isLoadingCampaigns) {
    return (
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-bold text-brand-700">Featured Projects</h2>
          <Link
            href="/projects"
            className="flex items-center gap-2 text-brand-600 hover:text-brand-700 transition-colors duration-300"
          >
            <span className="text-sm font-medium">View All Projects</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="glass rounded-2xl p-6 space-y-6 border border-white/30 animate-pulse"
            >
              <div className="h-48 bg-gray-200 rounded-xl" />
              <div className="space-y-4">
                <div className="h-6 bg-gray-300 rounded-full w-3/4" />
                <div className="h-4 bg-gray-300 rounded w-1/2" />
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-brand-700">Featured Projects</h2>
        <Link
          href="/projects"
          className="flex items-center gap-2 text-brand-600 hover:text-brand-700 transition-colors duration-300"
        >
          <span className="text-sm font-medium">View All Projects</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
        {featuredProjects.map((project) => (
          <div key={project.id} className="group overflow-visible p-0">
            <CardProject
              id={project.id}
              image={project.image}
              title={project.title}
              content={project.description}
              target={project.target}
              raised={project.amountCollected}
              deadline={project.deadline}
              author={{
                name: project.owner,
                avatar: `/avatars/${(project.owner || '').slice(2, 4)}.png`
              }}
            />
          </div>
        ))}
      </div>
    </div>
  )
}

export default FeaturedProjects