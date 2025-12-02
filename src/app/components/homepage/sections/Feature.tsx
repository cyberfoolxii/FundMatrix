import React, { useState } from "react";
import {
  Lock,
  FileText,
  Wallet,
  PieChart,
  Shield,
  History,
} from "lucide-react";

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const FeatureCard = ({ icon, title, description }: FeatureCardProps) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className={`relative glass border border-white/30 rounded-2xl p-6 overflow-hidden transition-all duration-300 ${
        isHovered
          ? "shadow-glass border-white/50 hover:-translate-y-2 scale-[1.02]"
          : "shadow-soft"
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {isHovered && (
        <div className="absolute inset-0 bg-gradient-to-r from-brand-200/10 to-brand-300/10 rounded-2xl" />
      )}
      <div className="relative z-10">
        <div className="bg-brand-100 rounded-lg p-3 w-12 h-12 flex items-center justify-center mb-4 text-brand-600 hover:bg-brand-200 transition-all duration-300">
          {icon}
        </div>
        <h3 className="text-xl font-semibold text-brand-700 mb-2 transition-colors duration-300 hover:text-brand-900">
          {title}
        </h3>
        <p className="text-brand-600 transition-colors duration-300 hover:text-brand-700">
          {description}
        </p>
      </div>
    </div>
  );
};

const Feature = () => {
  const features = [
    {
      icon: <Lock className="w-6 h-6" />,
      title: "Secure Transactions",
      description:
        "Blockchain-verified transactions with cryptographic security ensure every investment is protected and immutable.",
    },
    {
      icon: <FileText className="w-6 h-6" />,
      title: "Compelling Campaigns",
      description:
        "Rich media profiles, real-time progress tracking, and investor updates help projects tell their story effectively.",
    },
    {
      icon: <Wallet className="w-6 h-6" />,
      title: "Web3 Wallet Connect",
      description:
        "One-click wallet integration supports MetaMask, WalletConnect, and other leading Web3 wallets.",
    },
    {
      icon: <PieChart className="w-6 h-6" />,
      title: "Live Portfolio Analytics",
      description:
        "Monitor your investments in real-time with detailed performance metrics and profit tracking.",
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Audited Smart Contracts",
      description:
        "Automated, transparent fund distribution through audited smart contracts ensures fairness for all participants.",
    },
    {
      icon: <History className="w-6 h-6" />,
      title: "Transparent History",
      description:
        "Complete, auditable transaction history with filtering, export, and on-chain verification.",
    },
  ];

  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-6 mb-16">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-brand-600 to-brand-500 bg-clip-text text-transparent">
            Why Choose FundMatrix
          </h1>
          <h2 className="text-xl md:text-2xl font-semibold text-brand-700">
            Powerful, Decentralized Fundraising
          </h2>
          <p className="text-brand-600 max-w-2xl mx-auto text-center">
            Blockchain transparency meets intuitive design. Launch campaigns and invest with confidence.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Feature;