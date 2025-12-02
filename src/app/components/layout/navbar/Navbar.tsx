'use client'
import { useRouter } from "next/navigation"
import Image from 'next/image'
import WalletConnect from './WalletConnect'
import { useState } from 'react'

const Navbar = () => {
  const router = useRouter()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  return (
    <div className="fixed w-full z-50">
      <div className="backdrop-blur bg-white/15 border-b border-white/20 shadow-lg">
        <div className="py-3">
          <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center gap-6">
              <div className="flex items-center min-w-0">
                <div
                  className="rounded-md p-1 inline-block cursor-pointer hover:bg-white/20 transition-colors duration-200 flex-shrink-0"
                  onClick={() => router.push("/")}
                >
                  <Image
                    src="/images/logo2.jpg"
                    alt="FundMatrix Logo"
                    width={180}
                    height={45}
                    className="rounded-sm block"
                    style={{ display: 'block' }}
                  />
                </div>
              </div>

              {/* Desktop Navigation - Center */}
              <div className="hidden xl:flex flex-row items-center gap-1">
                <button
                  onClick={() => router.push("/")}
                  className="text-sm font-medium text-brand-600 hover:text-brand-700 hover:bg-white/20 px-3 py-2 rounded-lg transition-all duration-200"
                >
                  Home
                </button>
                <button
                  onClick={() => router.push("/projects")}
                  className="text-sm font-medium text-brand-600 hover:text-brand-700 hover:bg-white/20 px-3 py-2 rounded-lg transition-all duration-200"
                >
                  Explore
                </button>
                <button
                  onClick={() => router.push("/create-project")}
                  className="text-sm font-medium text-brand-600 hover:text-brand-700 hover:bg-white/20 px-3 py-2 rounded-lg transition-all duration-200"
                >
                  Launch
                </button>
                <button
                  onClick={() => router.push("/docs")}
                  className="text-sm font-medium text-brand-600 hover:text-brand-700 hover:bg-white/20 px-3 py-2 rounded-lg transition-all duration-200"
                >
                  Docs
                </button>
                <button
                  onClick={() => router.push("/services")}
                  className="text-sm font-medium text-brand-600 hover:text-brand-700 hover:bg-white/20 px-3 py-2 rounded-lg transition-all duration-200"
                >
                  Services
                </button>
              </div>

              {/* Right side buttons */}
              <div className="flex items-center space-x-3">
                <WalletConnect />

                {/* Hamburger Menu Button */}
                <button
                  className="lg:hidden p-2 rounded-xl hover:bg-white/40 focus:outline-none transition-colors duration-200"
                  onClick={toggleMobileMenu}
                >
                  <svg
                    className="h-6 w-6 text-brand-700"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    {isMobileMenuOpen ? (
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    ) : (
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4 6h16M4 12h16M4 18h16"
                      />
                    )}
                  </svg>
                </button>
              </div>
            </div>

            {/* Mobile Navigation */}
            {isMobileMenuOpen && (
              <div className="lg:hidden mt-3 border-t border-white/40 bg-white/60 rounded-xl backdrop-blur p-3">
                <div className="px-2 pt-2 pb-3 space-y-2">
                  <div
                    className="block px-4 py-3 text-base font-medium text-brand-700 hover:text-brand-900 hover:bg-brand-50 rounded-lg transition-all duration-200 cursor-pointer"
                    onClick={() => {
                      router.push("/")
                      setIsMobileMenuOpen(false)
                    }}
                  >
                    Home
                  </div>
                  <div
                    className="block px-4 py-3 text-base font-medium text-brand-700 hover:text-brand-900 hover:bg-brand-50 rounded-lg transition-all duration-200 cursor-pointer"
                    onClick={() => {
                      router.push("/projects")
                      setIsMobileMenuOpen(false)
                    }}
                  >
                    Projects
                  </div>
                  <div
                    className="block px-4 py-3 text-base font-medium text-brand-700 hover:text-brand-900 hover:bg-brand-50 rounded-lg transition-all duration-200 cursor-pointer"
                    onClick={() => {
                      router.push("/services")
                      setIsMobileMenuOpen(false)
                    }}
                  >
                    Services
                  </div>
                  <div
                    className="block px-4 py-3 text-base font-medium text-brand-700 hover:text-brand-900 hover:bg-brand-50 rounded-lg transition-all duration-200 cursor-pointer"
                    onClick={() => {
                      router.push("/about")
                      setIsMobileMenuOpen(false)
                    }}
                  >
                    About
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Navbar
