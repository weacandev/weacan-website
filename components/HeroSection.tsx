'use client';

import { ArrowRight, Play, ChevronDown, Zap, Shield, Globe } from 'lucide-react';

const stats = [
  { value: '200+', label: 'Projects Delivered' },
  { value: '18', label: 'Countries Served' },
  { value: '99.7%', label: 'System Uptime' },
  { value: '15+', label: 'Years Engineering' },
];

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-white hero-grid-bg">
      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-white to-gray-50/80 pointer-events-none" />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-[#A31D1D]/[0.03] blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-[#C5A059]/[0.05] blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 pt-28 lg:pt-32 pb-16">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Content */}
          <div className="space-y-8">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#A31D1D]/[0.06] border border-[#A31D1D]/15">
              <span className="w-1.5 h-1.5 rounded-full bg-[#A31D1D] animate-pulse" />
              <span className="text-xs font-semibold tracking-widest uppercase text-[#A31D1D]">
                Industrial Technology Group
              </span>
            </div>

            {/* Headline */}
            <div className="space-y-3">
              <h1 className="text-5xl lg:text-6xl xl:text-7xl font-black tracking-tight leading-[1.05]">
                <span className="text-[#1A1D23]">Engineering</span>
                <br />
                <span className="gradient-text-crimson">Next-Generation</span>
                <br />
                <span className="text-[#1A1D23]">Urban</span>
                <span className="text-[#C5A059]"> Infrastructure.</span>
              </h1>
            </div>

            {/* Subheadline */}
            <p className="text-lg text-gray-500 leading-relaxed max-w-xl font-light">
              From vertical transit systems to high-brightness digital displays and smart micro-mobility — we build the systems that define how cities move, communicate, and grow.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#products"
                className="btn-crimson inline-flex items-center gap-2.5 px-7 py-3.5 rounded-sm font-semibold text-sm tracking-wide"
              >
                Explore Ecosystem
                <ArrowRight className="h-4 w-4" />
              </a>
              <button className="btn-outline-gold inline-flex items-center gap-2.5 px-7 py-3.5 rounded-sm font-semibold text-sm tracking-wide">
                <span className="flex items-center justify-center w-7 h-7 rounded-full bg-[#1A1D23]/5 border border-[#C5A059]/30">
                  <Play className="h-3 w-3 text-[#C5A059] fill-[#C5A059]" />
                </span>
                Watch Showreel
              </button>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-4 gap-4 pt-6 border-t border-gray-100">
              {stats.map((stat) => (
                <div key={stat.label} className="space-y-1">
                  <div className="text-2xl font-black text-[#A31D1D] tracking-tight">{stat.value}</div>
                  <div className="text-xs text-gray-400 font-medium leading-tight">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Product Showcase Grid */}
          <div className="relative lg:pl-8">
            <div className="grid grid-cols-2 gap-4">
              {/* Large card - Elevators */}
              <div className="col-span-2 relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#1A1D23] to-[#252830] aspect-[16/7] group cursor-pointer">
                <div className="absolute inset-2 bg-[url('/elevator.PNG')] bg-contain bg-center bg-no-repeat opacity-40 group-hover:opacity-60 group-hover:scale-105 transition-all duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1D23] via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-0 left-0 p-6 space-y-1">
                  <div className="text-xs font-bold tracking-widest text-[#C5A059] uppercase">01</div>
                  <div className="text-xl font-bold text-white">Smart Elevators</div>
                  <div className="text-sm text-gray-400">Vertical Transit Systems</div>
                </div>
                <div className="absolute top-4 right-4">
                  <span className="px-2.5 py-1 text-xs font-bold bg-[#A31D1D] text-white rounded-sm">LIVE</span>
                </div>
              </div>

              {/* LED Screens */}
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#252830] to-[#1A1D23] aspect-square group cursor-pointer">
                <div className="absolute inset-2 bg-[url('/LED-screen.PNG')] bg-contain bg-center bg-no-repeat opacity-40 group-hover:opacity-60 group-hover:scale-105 transition-all duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1D23] via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-0 left-0 p-4 space-y-1">
                  <div className="text-xs font-bold tracking-widest text-[#C5A059] uppercase">02</div>
                  <div className="text-base font-bold text-white leading-tight">Outdoor<br />LED Displays</div>
                </div>
              </div>

              {/* E-Scooters */}
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#A31D1D]/20 to-[#252830] aspect-square group cursor-pointer border border-[#A31D1D]/20">
                <div className="absolute inset-2 bg-[url('/electrical-scooter.jpg')] bg-contain bg-center bg-no-repeat opacity-40 group-hover:opacity-60 group-hover:scale-105 transition-all duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1D23] via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-0 left-0 p-4 space-y-1">
                  <div className="text-xs font-bold tracking-widest text-[#C5A059] uppercase">03</div>
                  <div className="text-base font-bold text-white leading-tight">Smart<br />E-Scooters</div>
                </div>
              </div>
            </div>

            {/* Floating accent */}
            <div className="absolute -top-4 -right-4 w-24 h-24 rounded-full border border-[#C5A059]/20 pointer-events-none" />
            <div className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full border border-[#A31D1D]/10 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-400">
        <span className="text-xs tracking-widest uppercase font-medium">Scroll</span>
        <ChevronDown className="h-4 w-4 animate-bounce" />
      </div>

      {/* Ticker bar */}
      <div className="relative w-full overflow-hidden bg-[#1A1D23] py-3 mt-auto">
        <div className="ticker-track">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex items-center gap-10 pr-10 whitespace-nowrap">
              {['Smart Elevators', 'LED Displays', 'E-Scooters', 'Precision Engineering', 'Urban Mobility', 'Smart Cities', 'Vertical Transit', 'Display Technology', 'Green Energy', 'IoT Connected'].map((item) => (
                <span key={item} className="inline-flex items-center gap-3 text-xs font-semibold tracking-widest uppercase text-gray-400">
                  <span className="w-1 h-1 rounded-full bg-[#C5A059]" />
                  {item}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
