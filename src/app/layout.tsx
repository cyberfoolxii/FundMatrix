import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import Navbar from "./components/layout/navbar/Navbar";
import Footer from "./components/layout/Footer";
import ChainGuard from "./components/ChainGuard";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "FundMatrix - Decentralized Crowdfunding Platform",
  description: "A decentralized crowdfunding platform built on blockchain technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>
        <Providers>
          <div className="min-h-screen bg-background text-foreground flex flex-col">
            <ChainGuard /> {/* Giữ lại để đảm bảo luôn sử dụng mạng Sepolia */}
            <Navbar />
            <div className="flex flex-1 pt-16 overflow-hidden">
              {/* Main Content (no sidebar) */}
              <main className="flex-1 overflow-y-auto">
                <div className="px-4 py-10 lg:px-8">
                  <div className="max-w-7xl mx-auto">
                    <div className="min-h-[60vh]">
                      {children}
                    </div>
                  </div>
                </div>
              </main>
            </div>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}