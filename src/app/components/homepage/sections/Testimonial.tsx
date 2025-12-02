"use client"

import { useEffect, useRef, useState } from "react"
import { Star } from "lucide-react"

// New generated testimonials — replaced with fresh sample content and extras
const testimonials = [
  {
    name: "Linh Tran",
    role: "DeFi Engineer",
    initials: "LT",
    bgColor: "bg-indigo-100",
    textColor: "text-indigo-700",
    content:
      "This platform helped our DAO launch a community-driven grant program. The transparency and on-chain reporting made coordinating contributors effortless.",
    stars: 5,
  },
  {
    name: "Marco Silva",
    role: "Crypto Investor",
    initials: "MS",
    bgColor: "bg-yellow-100",
    textColor: "text-yellow-700",
    content:
      "I like how easy it is to review project metrics before committing funds. The progress indicators and historical logs build real confidence.",
    stars: 5,
  },
  {
    name: "Aisha Khan",
    role: "Product Manager",
    initials: "AK",
    bgColor: "bg-pink-100",
    textColor: "text-pink-700",
    content:
      "We reached our first milestone faster than expected — the contributor discovery tools connected us with the exact supporters we needed.",
    stars: 5,
  },
  {
    name: "Daniel Weber",
    role: "Open-Source Maintainer",
    initials: "DW",
    bgColor: "bg-green-100",
    textColor: "text-green-700",
    content:
      "Donations and micro-grants are simple to set up, and the profit-sharing model is transparent and fair for contributors.",
    stars: 5,
  },
  {
    name: "Sofia Rossi",
    role: "Community Builder",
    initials: "SR",
    bgColor: "bg-blue-100",
    textColor: "text-blue-700",
    content:
      "The community features are really well thought out — organizing backers, tracking commitments, and celebrating milestones feels native.",
    stars: 5,
  },
  {
    name: "Ethan Park",
    role: "Smart Contract Auditor",
    initials: "EP",
    bgColor: "bg-teal-100",
    textColor: "text-teal-700",
    content:
      "I appreciate the clear contract interactions and the audit-friendly logs — it's a great platform for launching trustable campaigns.",
    stars: 5,
  },
]

export function HpTestimonials() {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const [isHovered, setIsHovered] = useState(false)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    let rafId: number
    const speed = 0.6 // pixels per frame — adjust for faster/slower scroll

    const step = () => {
      if (!el) return
      if (!isHovered) {
        el.scrollLeft += speed
        // When using duplicated content (two sets), wrap seamlessly
        // by resetting scrollLeft back by half the scrollWidth.
        if (el.scrollLeft >= el.scrollWidth / 2) {
          el.scrollLeft -= el.scrollWidth / 2
        }
      }
      rafId = requestAnimationFrame(step)
    }

    rafId = requestAnimationFrame(step)

    return () => cancelAnimationFrame(rafId)
  }, [isHovered])

  return (
    <section className="py-20 bg-gradient-to-br from-brand-50 via-white to-brand-100">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-3xl lg:text-4xl font-bold text-brand-700 mb-4">
          Trusted by the Community
        </h2>
        <p className="text-lg text-brand-600 mb-8 max-w-3xl mx-auto">
          Hear from builders, contributors, and backers who used FundMatrix to launch and support meaningful projects.
        </p>

        <div
          ref={containerRef}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="w-full overflow-x-auto no-scrollbar py-4"
          style={{ scrollBehavior: 'smooth' }}
        >
          <div className="flex gap-6 items-stretch px-2">
            {([].concat(testimonials, testimonials) as typeof testimonials).map((testimonial, index) => (
              <div
                key={index}
                className="min-w-[280px] md:min-w-[320px] group relative glass border border-white/30 rounded-2xl p-6 shadow-soft hover:shadow-glass transition-all duration-300 hover:-translate-y-2"
              >
                <div className="flex items-center mb-4">
                  <div
                    className={`w-12 h-12 flex items-center justify-center rounded-full font-bold ring-2 ring-white/50 ${testimonial.bgColor} ${testimonial.textColor}`}
                  >
                    {testimonial.initials}
                  </div>
                  <div className="ml-4 text-left">
                    <p className="font-semibold text-brand-700">{testimonial.name}</p>
                    <p className="text-sm text-brand-600">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-brand-700 leading-relaxed mb-4 text-left text-sm">
                  “{testimonial.content}”
                </p>
                <div className="flex">
                  <div className="flex gap-1">
                    {Array.from({ length: testimonial.stars }).map((_, i) => (
                      <Star key={i} size={16} fill="currentColor" className="text-brand-500" />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <p className="text-xs text-muted-foreground mt-6">Auto-scrolling — hover to pause</p>
      </div>
    </section>
  )
}

export default HpTestimonials