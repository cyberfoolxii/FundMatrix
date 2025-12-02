'use client'
import { Button } from "@/app/components/ui/button"
import { ArrowRight, FileText, PlusCircle } from "lucide-react"
import { useRouter } from "next/navigation"

const blogPosts: {
  title: string
  description: string
  date: string
  slug: string
}[] = [
  {
    title: "FundMatrix 2025 Roadmap",
    description: "Exciting features, ecosystem improvements, and our vision for decentralized fundraising in 2025.",
    date: "2025-12-01",
    slug: "cap-nhat-FundMatrix-2025"
  },
  {
    title: "Web3 Security Best Practices",
    description: "Essential tips to protect your wallet, verify contracts, and stay safe in the DeFi space.",
    date: "2025-11-28",
    slug: "huong-dan-bao-mat-vi"
  },
  {
    title: "The Future of Decentralized Fundraising",
    description: "How blockchain is revolutionizing capital formation and why decentralization matters for projects and investors.",
    date: "2025-11-25",
    slug: "blockchain-va-tuong-lai-goi-von"
  }
]

export default function BlogPage() {
  const router = useRouter()

  return (
    <div className="min-h-screen text-foreground">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-brand-600/20 via-brand-500/20 to-brand-400/20 rounded-2xl p-12 mb-12 border border-brand-400/50">
        <div className="text-center space-y-6">
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-brand-600 to-brand-500 bg-clip-text text-transparent">
            Blog & Insights
          </h1>
          <p className="text-xl text-brand-700 max-w-3xl mx-auto">
            Stay updated with blockchain innovation, fundraising trends, and expert tips to maximize your success on FundMatrix.
          </p>
        </div>
      </div>

      {/* Featured Post */}
      {blogPosts.length > 0 && (
        <div className="bg-gradient-to-br from-brand-500 to-brand-600 rounded-2xl p-8 md:p-12 mb-12 text-white shadow-lg">
          <div className="flex items-start justify-between gap-8">
            <div>
              <p className="text-white/80 text-sm mb-2">{blogPosts[0].date}</p>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">{blogPosts[0].title}</h2>
              <p className="text-lg text-white/90 leading-relaxed">{blogPosts[0].description}</p>
              <button
                onClick={() => router.push(`/blog/${blogPosts[0].slug}`)}
                className="mt-6 px-8 py-3 bg-white text-brand-600 rounded-lg font-medium hover:bg-white/90 transition-all inline-flex items-center gap-2"
              >
                Read Full Article
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Blog Posts Grid */}
      {blogPosts.length > 1 && (
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-brand-700 mb-8">Latest Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {blogPosts.slice(1).map((post) => (
              <div
                key={post.slug}
                className="group bg-card/80 backdrop-blur-sm border border-white/20 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer"
                onClick={() => router.push(`/blog/${post.slug}`)}
              >
                <div className="mb-6">
                  <p className="text-xs text-brand-600 mb-2 uppercase tracking-wider">{post.date}</p>
                  <h3 className="text-2xl font-bold mb-3 text-brand-700 group-hover:text-brand-800 transition-colors duration-300">
                    {post.title}
                  </h3>
                  <p className="text-brand-600 group-hover:text-brand-700 transition-colors duration-300 leading-relaxed">
                    {post.description}
                  </p>
                </div>
                <div className="flex items-center text-brand-500 group-hover:text-brand-600 transition-colors duration-300 font-medium">
                  Read Article
                  <ArrowRight className="w-4 h-4 ml-2" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {blogPosts.length === 0 && (
        <div className="bg-card/80 backdrop-blur-sm border border-white/20 rounded-2xl p-12 text-center shadow-lg">
          <FileText className="w-16 h-16 text-brand-600 mb-4 mx-auto" />
          <h2 className="text-2xl font-bold mb-2 text-brand-700">No articles yet</h2>
          <p className="text-brand-600 mb-8">
            Check back soon for the latest insights on blockchain and decentralized fundraising.
          </p>
        </div>
      )}

      {/* Newsletter CTA */}
      <div className="bg-gradient-to-r from-brand-500 to-brand-600 rounded-2xl p-12 text-center text-white shadow-lg">
        <h2 className="text-3xl font-bold mb-4">Subscribe to Our Newsletter</h2>
        <p className="text-lg text-white/90 max-w-2xl mx-auto mb-8">
          Get the latest FundMatrix updates, blockchain insights, and success stories delivered to your inbox.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-1 px-6 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50"
          />
          <button className="px-8 py-3 bg-white text-brand-600 rounded-lg font-medium hover:bg-white/90 transition-all hover:shadow-lg">
            Subscribe
          </button>
        </div>
      </div>
    </div>
  )
}
