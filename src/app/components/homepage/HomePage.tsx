"use client";
import Footer from "../layout/Footer";
import Feature from "./sections/Feature";
import Hero from "./sections/Hero";
import HpHowItWorks from "./sections/HowItWorks";
import HpTestimonials from "./sections/Testimonial";
import TokenInfo from "./sections/TokenInfo";
import FeaturedProjects from "./sections/FeaturedProjects";
import { useCrowdfunding } from "@/app/hooks/useCrowdfunding";
import { useEffect, useState } from "react";

const HomePage = () => {
  const { campaigns, isLoadingCampaigns } = useCrowdfunding();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <div className="min-h-screen text-foreground">
      <div className="w-full">
        {/* Hero Section - Full Width */}
        <div className="py-8">
          <div className="max-w-full mx-auto px-4">
            <Hero />
          </div>
        </div>

        {/* Two Column Layout - Featured Projects Left, Features Right */}
        <div className="py-12">
          <div className="max-w-full mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Featured Projects - Takes 2 columns */}
              <div className="lg:col-span-2">
                <div className="bg-card/80 backdrop-blur-sm border border-white/20 rounded-2xl p-8 shadow-lg">
                  <FeaturedProjects />
                </div>
              </div>
              
              {/* Quick Stats Sidebar */}
              <div className="lg:col-span-1 space-y-6">
                <div className="bg-gradient-to-br from-brand-500 to-brand-600 rounded-2xl p-6 text-white border border-brand-400/50 shadow-lg">
                  <h3 className="text-lg font-bold mb-4">Platform Stats</h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between items-center pb-2 border-b border-white/20">
                      <span>Active Projects</span>
                      <span className="font-bold text-lg">1,234</span>
                    </div>
                    <div className="flex justify-between items-center pb-2 border-b border-white/20">
                      <span>Total Funded</span>
                      <span className="font-bold text-lg">$5.2M</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Contributors</span>
                      <span className="font-bold text-lg">8,567</span>
                    </div>
                  </div>
                </div>

                <div className="bg-card/80 backdrop-blur-sm border border-white/20 rounded-2xl p-6 shadow-lg">
                  <h3 className="text-lg font-bold text-brand-700 mb-4">Get Started</h3>
                  <div className="space-y-2">
                    <a href="/create-project" className="block w-full bg-brand-500 hover:bg-brand-600 text-white font-medium py-2 px-4 rounded-xl transition-all duration-200 text-center hover:shadow-lg">Launch Project</a>
                    <a href="/docs" className="block w-full bg-white/20 hover:bg-white/30 text-brand-700 font-medium py-2 px-4 rounded-xl transition-all duration-200 text-center">View Docs</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full Width Features */}
        <div className="py-12 bg-gradient-to-b from-transparent via-brand-500/5 to-transparent">
          <div className="max-w-full mx-auto px-4">
            <div className="bg-card/80 backdrop-blur-sm border border-white/20 rounded-2xl p-8 shadow-lg">
              <Feature />
            </div>
          </div>
        </div>

        {/* How It Works + Token Info stacked (single column) */}
        <div className="py-12">
          <div className="max-w-full mx-auto px-4">
            <div className="space-y-8">
              <div className="bg-card/80 backdrop-blur-sm border border-white/20 rounded-2xl p-8 shadow-lg">
                <HpHowItWorks />
              </div>

              <div className="bg-card/80 backdrop-blur-sm border border-white/20 rounded-2xl p-8 shadow-lg">
                <TokenInfo />
              </div>
            </div>
          </div>
        </div>

        {/* Full Width Testimonials */}
        <div className="py-12">
          <div className="max-w-full mx-auto px-4">
            <div className="bg-card/80 backdrop-blur-sm border border-white/20 rounded-2xl p-8 shadow-lg">
              <HpTestimonials />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
