import Image from 'next/image';
import { Layers, Monitor, Bike, ArrowUpRight } from 'lucide-react';

const footerLinks = {
  Products: [
    { label: 'Smart Elevators', href: '#products' },
    { label: 'Outdoor LED Displays', href: '#products' },
    { label: 'Smart E-Scooters', href: '#products' },
    { label: 'Custom Solutions', href: '#contact' },
  ],
  Company: [
    { label: 'About Us', href: '#about' },
    { label: 'Innovation Lab', href: '#innovation' },
    { label: 'Engineering Team', href: '#about' },
    { label: 'Global Projects', href: '#about' },
  ],
  Resources: [
    { label: 'Technical Specs', href: '#products' },
    { label: 'Case Studies', href: '#about' },
    { label: 'Certifications', href: '#innovation' },
    { label: 'Partner Program', href: '#contact' },
  ],
  Legal: [
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
    { label: 'Cookie Policy', href: '#' },
    { label: 'Compliance', href: '#' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-[#1A1D23]">
      {/* Top gold border */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#C5A059]/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 lg:gap-12 py-16 lg:py-20">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-1 space-y-6">
            <div>
              <Image
                src="/weacan-logo-v2-2048x270.png"
                alt="weacan"
                width={120}
                height={16}
                className="h-6 w-auto object-contain"
                style={{ filter: 'brightness(0.9) saturate(0.8)' }}
              />
            </div>
            <p className="text-xs text-gray-500 leading-relaxed">
              Industrial technology & engineering group. Building the systems that define how cities move, communicate, and grow.
            </p>
            <div className="flex items-center gap-3">
              {[Layers, Monitor, Bike].map((Icon, i) => (
                <div key={i} className="w-8 h-8 rounded-sm border border-white/8 flex items-center justify-center hover:border-[#C5A059]/40 transition-colors cursor-pointer group">
                  <Icon className="h-3.5 w-3.5 text-gray-600 group-hover:text-[#C5A059] transition-colors" />
                </div>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category} className="space-y-4">
              <div className="text-xs font-bold tracking-widest uppercase text-[#C5A059]">{category}</div>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-xs text-gray-500 hover:text-gray-300 transition-colors duration-200 font-medium"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="h-px bg-white/5" />

        {/* Bottom Bar */}
        <div className="py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {/* Gold wing/logo mark reference */}
            <div className="flex items-center gap-1.5">
              <div className="w-0 h-0 border-l-[6px] border-l-[#C5A059] border-t-[10px] border-t-transparent border-b-[10px] border-b-transparent opacity-70" />
              <div className="w-0 h-0 border-l-[6px] border-l-[#C5A059]/50 border-t-[10px] border-t-transparent border-b-[10px] border-b-transparent opacity-40" />
            </div>
            <span className="text-xs text-gray-600">
              &copy; {new Date().getFullYear()} Weacan Industrial Technology Group. All rights reserved.
            </span>
          </div>

          <div className="flex items-center gap-6">
            <a href="#" className="text-xs text-gray-600 hover:text-gray-400 transition-colors">Privacy</a>
            <a href="#" className="text-xs text-gray-600 hover:text-gray-400 transition-colors">Terms</a>
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C5A059] hover:text-[#D4B06A] transition-colors"
            >
              Get a Quote
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}