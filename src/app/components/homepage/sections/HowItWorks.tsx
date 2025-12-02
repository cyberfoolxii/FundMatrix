import { useRouter } from "next/navigation";

export function HpHowItWorks() {
  const router = useRouter();
  
  const steps = [
    {
      title: "Create a Project",
      description:
        "Share your vision with rich media, clear goals, and realistic timelines. Showcase what you're building and why it matters.",
      position: "left",
    },
    {
      title: "Connect Your Wallet",
      description:
        "Securely link MetaMask, WalletConnect, or your favorite Web3 wallet. Your private keys stay with you—we never control your funds.",
      position: "right",
    },
    {
      title: "Fund or Invest",
      description:
        "Discover projects that inspire you and contribute directly. All transactions are governed by audited smart contracts for safety.",
      position: "left",
    },
    {
      title: "Track & Succeed",
      description:
        "Monitor your portfolio in real-time with live analytics. See every milestone, profit distribution, and investor update.",
      position: "right",
    },
  ];

  return (
    <section className="py-20 bg-brand-50">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-3xl lg:text-4xl font-bold text-brand-700 mb-4">How FundMatrix Works</h2>
        <p className="text-lg text-gray-600 mb-12 max-w-3xl mx-auto">
          Launch your project or discover opportunities in just four simple steps. From setup to funding, it's transparent and straightforward.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8 max-w-4xl mx-auto">
          {steps.map((step, index) => (
            <div
              key={index}
              className="group relative p-6 glass border border-white/20 rounded-2xl text-left transition-all duration-300 hover:-translate-y-2 hover:scale-[1.02] hover:shadow-2xl"
            >
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-brand-200/10 to-brand-300/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative z-10 flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 text-white font-bold flex items-center justify-center shadow-md">
                    {index + 1}
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-brand-700">{step.title}</h3>
                  <p className="mt-2 text-sm text-gray-700">{step.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <button
            onClick={() => router.push("/projects")}
            className="rainbow-btn inline-flex items-center justify-center"
            aria-label="Get started with FundMatrix"
          >
            <span className="btn-inner">Get Started Today</span>
          </button>
        </div>
      </div>
    </section>
  );
}

export default HpHowItWorks;