'use client';

import { useState } from 'react';
import { ArrowRight, Layers, Monitor, Bike, ChevronRight, Wifi, Shield, Zap, Eye, Wind, Battery } from 'lucide-react';

const products = [
  {
    id: 'elevators',
    number: '01',
    icon: Layers,
    title: 'Smart Elevators &',
    titleAccent: 'Vertical Transit',
    tagline: 'Elevating urban architecture',
    description:
      'Our next-generation elevator systems integrate intelligent dispatch algorithms, IoT sensor networks, and premium cabin design to deliver seamless vertical mobility in commercial towers, residential complexes, and public infrastructure.',
    image: '/elevator.PNG',
    features: [
      { icon: Zap, label: 'High-Speed Drive Systems' },
      { icon: Shield, label: 'Triple-Redundant Safety' },
      { icon: Wifi, label: 'Remote IoT Monitoring' },
    ],
    specs: [
      { key: 'Max Speed', value: '4.0 m/s' },
      { key: 'Load Capacity', value: 'Up to 5000kg' },
      { key: 'Travel Height', value: '200m+' },
    ],
    accent: '#A31D1D',
    bgFrom: 'from-[#1A1D23]',
    bgTo: 'to-[#252830]',
  },
  {
    id: 'led',
    number: '02',
    icon: Monitor,
    title: 'High-Brightness',
    titleAccent: 'Outdoor LED Screens',
    tagline: 'Commanding visual presence',
    description:
      'Architectural-scale LED display solutions engineered for maximum visual impact. IP65-rated, capable of 10,000+ nits brightness, our displays transform building facades, stadiums, transit hubs, and public spaces into dynamic communication platforms.',
    image: '/LED-screen.PNG',
    features: [
      { icon: Eye, label: '10,000+ Nits Brightness' },
      { icon: Shield, label: 'IP65 Weatherproof' },
      { icon: Wifi, label: 'Remote Content Management' },
    ],
    specs: [
      { key: 'Brightness', value: '10,000 nits' },
      { key: 'Pixel Pitch', value: '2.5mm – 16mm' },
      { key: 'Panel Life', value: '100,000hrs' },
    ],
    accent: '#C5A059',
    bgFrom: 'from-[#252830]',
    bgTo: 'to-[#1E2228]',
  },
  {
    id: 'scooters',
    number: '03',
    icon: Bike,
    title: 'Micro-Mobility &',
    titleAccent: 'Smart E-Scooters',
    tagline: 'Urban agility redefined',
    description:
      'Purpose-built smart scooters designed for city ecosystems. Each unit features connected telemetry, swappable battery architecture, and adaptive braking systems — engineered for fleet operators, smart city deployments, and individual urban commuters.',
    image: '/electrical-scooter.jpg',
    features: [
      { icon: Battery, label: 'Swappable Battery System' },
      { icon: Wind, label: '65km Range per Charge' },
      { icon: Wifi, label: 'Fleet IoT Telemetry' },
    ],
    specs: [
      { key: 'Max Range', value: '65km' },
      { key: 'Top Speed', value: '45 km/h' },
      { key: 'Battery', value: '48V / 20Ah' },
    ],
    accent: '#A31D1D',
    bgFrom: 'from-[#1A1D23]',
    bgTo: 'to-[#2A1515]/50',
  },
];

export default function ProductsSection() {
  const [active, setActive] = useState(0);
  const product = products[active];

  return (
    <section id="products" className="py-24 lg:py-32 bg-[#F5F5F7]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-[#C5A059]/30 bg-[#C5A059]/5">
              <span className="w-1 h-1 rounded-full bg-[#C5A059]" />
              <span className="text-xs font-bold tracking-widest uppercase text-[#C5A059]">Product Ecosystem</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-black text-[#1A1D23] leading-tight">
              Three Verticals.
              <br />
              <span className="gradient-text-crimson">One Vision.</span>
            </h2>
          </div>
          <p className="text-gray-500 max-w-md leading-relaxed lg:text-right">
            Diversified engineering across vertical transit, display technology, and urban micro-mobility — unified by a commitment to precision and lasting reliability.
          </p>
        </div>

        {/* Tab Selectors */}
        <div className="flex flex-wrap gap-3 mb-10">
          {products.map((p, i) => (
            <button
              key={p.id}
              onClick={() => setActive(i)}
              className={`inline-flex items-center gap-2.5 px-5 py-2.5 rounded-sm text-sm font-semibold tracking-wide transition-all duration-300 ${
                active === i
                  ? 'bg-[#A31D1D] text-white shadow-lg shadow-[#A31D1D]/20'
                  : 'bg-white text-gray-500 border border-gray-200 hover:border-[#A31D1D]/30 hover:text-[#A31D1D]'
              }`}
            >
              <span className={`text-xs font-bold ${active === i ? 'text-white/60' : 'text-gray-400'}`}>{p.number}</span>
              {p.title.split('&')[0].trim()} {p.titleAccent.split(' ')[0]}
            </button>
          ))}
        </div>

        {/* Active Product Card */}
        <div className="grid lg:grid-cols-5 gap-0 rounded-2xl overflow-hidden shadow-2xl shadow-black/10">
          {/* Image Side */}
          <div className={`lg:col-span-2 relative bg-gradient-to-br ${product.bgFrom} ${product.bgTo} min-h-[320px] lg:min-h-[520px] overflow-hidden`}>
            <div
              className="absolute inset-4 bg-contain bg-center bg-no-repeat opacity-80 transition-all duration-700"
              style={{ backgroundImage: `url(${product.image})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#1A1D23]/40" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1A1D23] via-transparent to-transparent" />

            {/* Number */}
            <div className="absolute top-8 left-8">
              <span className="text-7xl font-black text-white/5 leading-none">{product.number}</span>
            </div>

            {/* Bottom info */}
            <div className="absolute bottom-8 left-8 right-8 space-y-3">
              <div className="w-8 h-0.5" style={{ background: product.accent }} />
              <div className="text-2xl font-bold text-white">{product.title}</div>
              <div className="text-lg font-bold" style={{ color: product.accent }}>{product.titleAccent}</div>
              <div className="text-sm text-gray-400">{product.tagline}</div>
            </div>
          </div>

          {/* Content Side */}
          <div className="lg:col-span-3 bg-white p-8 lg:p-12 flex flex-col justify-between">
            <div className="space-y-7">
              <p className="text-gray-600 leading-relaxed text-base">{product.description}</p>

              {/* Features */}
              <div className="space-y-3">
                <div className="text-xs font-bold tracking-widest uppercase text-gray-400">Key Capabilities</div>
                <div className="space-y-2.5">
                  {product.features.map((f) => (
                    <div key={f.label} className="flex items-center gap-3">
                      <div className="flex-shrink-0 w-8 h-8 rounded-sm icon-wrap flex items-center justify-center">
                        <f.icon className="h-4 w-4 text-[#A31D1D]" />
                      </div>
                      <span className="text-sm font-medium text-gray-700">{f.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Specs */}
              <div className="grid grid-cols-3 gap-4 p-5 rounded-xl bg-[#F5F5F7] border border-gray-100">
                {product.specs.map((s) => (
                  <div key={s.key} className="space-y-1">
                    <div className="text-xs text-gray-400 font-medium">{s.key}</div>
                    <div className="text-base font-black text-[#1A1D23]">{s.value}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6 flex items-center justify-between">
              <a
                href="#contact"
                className="btn-crimson inline-flex items-center gap-2 px-6 py-3 rounded-sm text-sm font-semibold"
              >
                Request Specifications
                <ArrowRight className="h-4 w-4" />
              </a>
              <button className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#A31D1D] hover:gap-2.5 transition-all">
                Learn More
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bento: Three quick cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-8">
          {products.map((p, i) => (
            <button
              key={p.id}
              onClick={() => setActive(i)}
              className={`product-card-hover text-left p-6 rounded-2xl border transition-all duration-300 ${
                active === i
                  ? 'bg-white border-[#A31D1D]/25 shadow-lg shadow-[#A31D1D]/8'
                  : 'bg-white border-gray-100 hover:border-gray-200'
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-10 h-10 rounded-sm icon-wrap flex items-center justify-center">
                  <p.icon className={`h-5 w-5 ${active === i ? 'text-[#A31D1D]' : 'text-gray-400'}`} />
                </div>
                <span className="text-xs font-bold text-gray-300">{p.number}</span>
              </div>
              <div className={`text-sm font-bold mb-1 ${active === i ? 'text-[#A31D1D]' : 'text-gray-700'}`}>
                {p.title}
              </div>
              <div className="text-sm font-bold text-[#C5A059]">{p.titleAccent}</div>
              <div className="mt-3 text-xs text-gray-400 leading-relaxed">{p.tagline}</div>
              <div className={`mt-4 h-0.5 w-8 rounded-full transition-all ${active === i ? 'bg-[#A31D1D] w-full' : 'bg-gray-100'}`} />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
