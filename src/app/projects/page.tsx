'use client'
import { useRouter } from 'next/navigation'
import { useCrowdfunding } from '@/app/hooks/useCrowdfunding'
import CardProject from '@/app/components/projects/CardProject'
import { Plus, Search, Filter } from 'lucide-react'
import { useState, useEffect } from 'react'

export default function ProjectsPage() {
  const router = useRouter()
  const { campaigns, isLoadingCampaigns, address } = useCrowdfunding()
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('newest')
  const [filterStatus, setFilterStatus] = useState('all')
  const [mounted, setMounted] = useState(false)
  const [showFilters, setShowFilters] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const filteredCampaigns = (campaigns || []).filter(campaign => {
    const matchesSearch = (campaign.title || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (campaign.description || '').toLowerCase().includes(searchQuery.toLowerCase())
    
    if (filterStatus === 'active') {
      return matchesSearch && campaign.isActive
    } else if (filterStatus === 'completed') {
      return matchesSearch && !campaign.isActive
    }
    return matchesSearch
  })

  // Filter projects created by the user
  const userProjects = (campaigns || []).filter(campaign => campaign.owner === address)

  if (!mounted) {
    return null
  }

  return (
    <div className="w-full">
      {/* Header */}
      <div className="bg-card/80 backdrop-blur-sm border border-white/20 rounded-2xl p-6 shadow-lg mb-8">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-4xl font-bold text-brand-700">Explore Projects</h1>
            <p className="text-brand-600 mt-2">Discover and support innovative initiatives</p>
          </div>
          <button
            onClick={() => router.push('/create-project')}
            className="flex items-center gap-2 px-6 py-3 bg-brand-500 text-white rounded-xl hover:bg-brand-600 transition-all font-medium shadow-lg hover:shadow-xl hover:scale-105"
          >
            <Plus className="w-5 h-5" />
            <span>Launch Project</span>
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <input
            type="text"
            placeholder="Search by title, description..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-3 pl-12 bg-white/60 border border-white/30 rounded-xl text-foreground focus:outline-none focus:ring-2 focus:ring-brand-200 transition-all"
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-600" />
        </div>
      </div>

      {/* Main Content - Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar Filters */}
        <aside className={`lg:col-span-1 ${showFilters ? 'block' : 'hidden'} lg:block`}>
          <div className="bg-card/80 backdrop-blur-sm border border-white/20 rounded-2xl p-6 shadow-lg sticky top-24">
            <div className="flex items-center justify-between mb-6 lg:hidden">
              <h3 className="font-semibold text-brand-700">Filters</h3>
              <button onClick={() => setShowFilters(false)} className="text-brand-600">✕</button>
            </div>

            {/* Sort */}
            <div className="mb-8">
              <h3 className="font-semibold text-brand-700 mb-4 text-sm uppercase tracking-wide">Sort By</h3>
              <div className="space-y-2">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input type="radio" name="sort" value="newest" checked={sortBy === 'newest'} onChange={(e) => setSortBy(e.target.value)} className="w-4 h-4" />
                  <span className="text-sm text-brand-600 group-hover:text-brand-700">Newest First</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input type="radio" name="sort" value="funded" checked={sortBy === 'funded'} onChange={(e) => setSortBy(e.target.value)} className="w-4 h-4" />
                  <span className="text-sm text-brand-600 group-hover:text-brand-700">Most Funded</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input type="radio" name="sort" value="trending" checked={sortBy === 'trending'} onChange={(e) => setSortBy(e.target.value)} className="w-4 h-4" />
                  <span className="text-sm text-brand-600 group-hover:text-brand-700">Trending</span>
                </label>
              </div>
            </div>

            {/* Status Filter */}
            <div className="mb-8">
              <h3 className="font-semibold text-brand-700 mb-4 text-sm uppercase tracking-wide">Status</h3>
              <div className="space-y-2">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input type="radio" name="status" value="all" checked={filterStatus === 'all'} onChange={(e) => setFilterStatus(e.target.value)} className="w-4 h-4" />
                  <span className="text-sm text-brand-600 group-hover:text-brand-700">All Projects</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input type="radio" name="status" value="active" checked={filterStatus === 'active'} onChange={(e) => setFilterStatus(e.target.value)} className="w-4 h-4" />
                  <span className="text-sm text-brand-600 group-hover:text-brand-700">Active Campaigns</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input type="radio" name="status" value="completed" checked={filterStatus === 'completed'} onChange={(e) => setFilterStatus(e.target.value)} className="w-4 h-4" />
                  <span className="text-sm text-brand-600 group-hover:text-brand-700">Completed</span>
                </label>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="space-y-3 pt-6 border-t border-white/20">
              <h3 className="font-semibold text-brand-700 text-sm uppercase tracking-wide mb-4">Stats</h3>
              <div className="bg-white/10 rounded-lg p-3">
                <p className="text-xs text-brand-600 mb-1">Total Projects</p>
                <p className="text-xl font-bold text-brand-700">{campaigns?.length || 0}</p>
              </div>
              <div className="bg-white/10 rounded-lg p-3">
                <p className="text-xs text-brand-600 mb-1">Your Projects</p>
                <p className="text-xl font-bold text-brand-700">{userProjects.length}</p>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Projects Grid */}
        <div className="lg:col-span-3">
          {/* Mobile Filter Toggle */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="lg:hidden mb-6 flex items-center gap-2 px-4 py-2 bg-brand-100 text-brand-700 rounded-lg hover:bg-brand-200 transition-colors"
          >
            <Filter className="w-4 h-4" />
            Filters
          </button>

          {/* All Projects Section */}
          <div className="mb-12">
            <div className="bg-card/80 backdrop-blur-sm border border-white/20 rounded-2xl p-6 shadow-lg">
              <h2 className="text-2xl font-bold text-brand-700 mb-6">All Projects</h2>
              {isLoadingCampaigns ? (
              <div className="text-center py-12">
                <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-brand-500/50 border-r-transparent"></div>
                <p className="mt-4 text-lg text-muted-foreground">Loading projects...</p>
              </div>
              ) : filteredCampaigns.length === 0 ? (
                <div className="p-12 text-center">
                  <p className="text-lg text-muted-foreground">No projects found matching your criteria.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {filteredCampaigns.map((project) => (
                    <CardProject
                      key={project.id}
                      id={project.id}
                      image={project.image}
                      title={project.title}
                      content={project.description}
                      target={project.target}
                      raised={project.amountCollected}
                      deadline={project.deadline}
                      author={{
                        name: project.owner,
                        avatar: "/placeholder.svg"
                      }}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Your Projects Section */}
          {address && (
            <div className="mt-16">
              <h2 className="text-2xl font-bold text-brand-700 mb-6">Your Projects</h2>
              {userProjects.length === 0 ? (
                <div className="bg-card/80 backdrop-blur-sm border border-white/20 rounded-2xl p-12 text-center shadow-lg">
                  <p className="text-muted-foreground mb-4">You haven't launched any projects yet.</p>
                  <button
                    onClick={() => router.push('/create-project')}
                    className="inline-flex items-center gap-2 px-6 py-2 bg-brand-500 text-white rounded-lg hover:bg-brand-600 transition-colors font-medium"
                  >
                    <Plus className="w-4 h-4" />
                    Create Your First Project
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {userProjects.map((project) => (
                    <CardProject
                      key={project.id}
                      id={project.id}
                      image={project.image}
                      title={project.title}
                      content={project.description}
                      target={project.target}
                      raised={project.amountCollected}
                      deadline={project.deadline}
                      author={{
                        name: project.owner,
                        avatar: "/placeholder.svg"
                      }}
                    />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
} 