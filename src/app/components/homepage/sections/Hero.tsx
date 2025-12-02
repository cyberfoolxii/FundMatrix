import React from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/app/components/ui/button";

const Hero: React.FC = () => {
  const router = useRouter();

  return (
    <div className="relative w-full bg-gradient-to-br from-brand-50 via-white to-brand-100 overflow-hidden">
      <div className="relative flex flex-col items-center justify-center min-h-screen py-24 px-6 text-center">
        <div className="glass p-12 rounded-2xl max-w-4xl">
        {/* Tiêu đề chính */}
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-black leading-tight">
          Decentralized
        </h1>
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-black bg-clip-text text-transparent mt-3 leading-tight bg-gradient-to-r from-brand-600 to-brand-400">
          Fundraising for Web3
        </h1>

        {/* Mô tả */}
        <p className="mt-8 text-lg md:text-xl lg:text-2xl text-gray-700 max-w-4xl leading-relaxed font-medium">
          Launch your blockchain project or invest in the next big idea. FundMatrix connects innovators with a global community of investors through transparent, secure smart contracts.
        </p>

        {/* Nút hành động */}
        <div className="mt-12 flex flex-col sm:flex-row gap-5 justify-center">
          <Button
            onClick={() => router.push("/create-project")}
            size="lg"
            className="bg-brand-500 hover:bg-brand-600 text-white font-bold text-lg px-8 py-4 rounded-2xl shadow-soft hover:shadow-2xl hover:scale-105 transition-all duration-300"
          >
            Start Your Project
          </Button>

          <Button
            onClick={() => router.push("/projects")}
            size="lg"
            variant="outline"
            className="border-2 border-brand-100 text-brand-800 hover:bg-brand-50 font-bold text-lg px-8 py-4 rounded-2xl shadow-soft hover:shadow-2xl hover:scale-105 transition-all duration-300"
          >
            Explore Projects
          </Button>
        </div>

        {/* Trust indicators */}
        <div className="mt-20 flex flex-wrap items-center justify-center gap-8 text-sm text-gray-600">
          <span>100+ Successful Projects</span>
          <span className="hidden sm:block">•</span>
          <span>$10M+ Total Raised</span>
          <span className="hidden sm:block">•</span>
          <span>50K+ Community Members</span>
        </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;