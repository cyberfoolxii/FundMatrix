"use client";
import Link from "next/link";
import { Facebook, Github, Linkedin, Twitter } from "lucide-react";
import Logo from "./navbar/Logo";
import Container from "../Container";

const footerLinks = {
  platform: [
    { name: "Features", href: "/features" },
    { name: "Projects", href: "/projects" },
    { name: "Services", href: "/services" },
    { name: "About us", href: "/about" }
  ],
  resources: [
    { name: "Documentation", href: "/docs" },
    { name: "Blog", href: "/blog" },
    { name: "FAQ", href: "/faq" },
    { name: "Support", href: "/support" }
  ],
  legal: [
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Terms of Service", href: "/terms" },
    { name: "Cookie Policy", href: "/cookies" },
    { name: "Disclaimers", href: "/disclaimers" }
  ]
};

const socialLinks = [
  { name: "Facebook", icon: Facebook, href: "https://facebook.com" },
  { name: "Twitter", icon: Twitter, href: "https://twitter.com" },
  { name: "LinkedIn", icon: Linkedin, href: "https://linkedin.com" },
  { name: "GitHub", icon: Github, href: "https://github.com" }
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-b from-brand-50 to-white border-t border-white/30">
      <Container>
        <div className="max-w-6xl mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Brand + Description */}
            <div className="lg:col-span-1">
              <div className="flex items-center mb-6">
                <div className="rounded-md p-0.5 bg-gradient-to-r from-brand-400 to-brand-600 inline-block">
                  <Logo />
                </div>
              </div>
              <p className="text-brand-700 leading-relaxed">
                The decentralized fundraising platform empowering blockchain projects and connecting them with global investors. Transparent, secure, and community-driven.
              </p>
              <div className="flex gap-6 mt-8">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand-600 hover:text-brand-900 transition-colors duration-300 p-2 rounded-xl hover:bg-brand-100"
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>

            {/* Links */}
            <div className="lg:col-span-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
                <div>
                  <h4 className="text-lg font-semibold text-brand-700 mb-6">Platform</h4>
                  <ul className="space-y-3">
                    {footerLinks.platform.map((link) => (
                      <li key={link.name}>
                        <Link
                          href={link.href}
                          className="text-brand-600 hover:text-brand-900 transition-colors duration-200 block py-1"
                        >
                          {link.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-brand-700 mb-6">Resources</h4>
                  <ul className="space-y-3">
                    {footerLinks.resources.map((link) => (
                      <li key={link.name}>
                        <Link
                          href={link.href}
                          className="text-brand-600 hover:text-brand-900 transition-colors duration-200 block py-1"
                        >
                          {link.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-brand-700 mb-6">Legal</h4>
                  <ul className="space-y-3">
                    {footerLinks.legal.map((link) => (
                      <li key={link.name}>
                        <Link
                          href={link.href}
                          className="text-brand-600 hover:text-brand-900 transition-colors duration-200 block py-1"
                        >
                          {link.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="border-t border-white/30 mt-12 pt-10 text-center">
            <p className="text-brand-600 text-sm">
              &copy; {currentYear} FundMatrix. All rights reserved.
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;