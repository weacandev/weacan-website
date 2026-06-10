import { Settings2, TrendingUp, Wrench, Award, Globe, Cpu } from 'lucide-react';

const pillars = [
  {
    icon: Settings2,
    title: 'Precision Engineering',
    description:
      'Every component is designed to tolerance specifications that exceed industry standards. Our in-house R&D teams iterate through rigorous simulation and physical testing before a single unit leaves the floor.',
    metric: '0.01mm',
    metricLabel: 'Manufacturing tolerance',
  },
  {
    icon: TrendingUp,
    title: 'Sustained Reliability',
    description:
      'Built for 20-year service life. Weacan products operate in extreme environments — from sub-zero winters to equatorial heat — maintaining peak performance with minimal maintenance cycles.',
    metric: '99.7%',
    metricLabel: 'Fleet uptime average',
  },
  {
    icon: Wrench,
    title: 'Custom Built Solutions',
    description:
      'No two projects are identical. Our engineering teams work directly with architects, city planners, and operators to design bespoke systems that integrate seamlessly into your infrastructure vision.',
    metric: '100%',
    metricLabel: 'Custom specification rate',
  },
];

const certifications = [
  'ISO 9001:2015',
  'CE Certified',
  'EN 81-20',
  'IP65 Rated',
  'IEC 62133',
  'FCC Compliant',
];

const globalStats = [
  { icon: Globe, value: '18+', label: 'Countries' },
  { icon: Award, value: '200+', label: 'Projects' },
  { icon: Cpu, value: '3', label: 'Product Verticals' },
  { icon: Settings2, value: '15+', label: 'Years' },
];

export default function InnovationSection() {
  return (
    <section id="innovation" className="relative bg-[#1A1D23] dark-section-pattern overflow-hidden">
      {/* Gold accent top border */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#C5A059]/40 to-transparent" />

      {/* Background glows */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-[#A31D1D]/[0.06] blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-[#C5A059]/[0.04] blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-32">
        {/* Header */}
        <div className="grid lg:grid-cols-2 gap-12 items-end mb-20">
          <div className="space-y-5">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-[#C5A059]/25 bg-[#C5A059]/5">
              <span className="w-1 h-1 rounded-full bg-[#C5A059]" />
              <span className="text-xs font-bold tracking-widest uppercase text-[#C5A059]">Engineering Excellence</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-black leading-tight">
              <span className="text-white">Built Different.</span>
              <br />
              <span className="gradient-text-gold">Built to Last.</span>
            </h2>
          </div>
          <p className="text-gray-400 leading-relaxed text-base lg:text-lg">
            Weacan{"'"}s manufacturing and design philosophy centers on three non-negotiable principles: absolute precision in engineering, sustained real-world reliability, and purpose-built customization for every deployment context.
          </p>
        </div>

        {/* Three Pillars */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {pillars.map((pillar, i) => (
            <div key={pillar.title} className="metric-card-dark rounded-2xl p-8 space-y-6">
              {/* Number + Icon */}
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-xl bg-[#A31D1D]/15 border border-[#A31D1D]/25 flex items-center justify-center">
                  <pillar.icon className="h-5 w-5 text-[#A31D1D]" />
                </div>
                <span className="text-4xl font-black text-white/5 tabular-nums">0{i + 1}</span>
              </div>

              {/* Metric */}
              <div className="space-y-0.5">
                <div className="text-3xl font-black gradient-text-gold">{pillar.metric}</div>
                <div className="text-xs text-gray-500 font-medium uppercase tracking-wider">{pillar.metricLabel}</div>
              </div>

              {/* Content */}
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-white">{pillar.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{pillar.description}</p>
              </div>

              {/* Gold line */}
              <div className="h-px w-full bg-gradient-to-r from-[#C5A059]/30 to-transparent" />
            </div>
          ))}
        </div>

        {/* Global Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/5 rounded-2xl overflow-hidden border border-white/5">
          {globalStats.map((stat) => (
            <div key={stat.label} className="bg-[#1A1D23] px-8 py-8 space-y-2 flex flex-col items-center text-center group hover:bg-[#252830] transition-colors duration-300">
              <stat.icon className="h-5 w-5 text-[#C5A059] mb-1" />
              <div className="text-3xl font-black text-white">{stat.value}</div>
              <div className="text-xs text-gray-500 font-medium uppercase tracking-widest">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div className="mt-16 pt-12 border-t border-white/5">
          <div className="text-xs font-bold tracking-widest uppercase text-gray-600 text-center mb-6">
            Standards & Certifications
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            {certifications.map((cert) => (
              <span
                key={cert}
                className="px-4 py-1.5 rounded-sm border border-white/8 text-xs font-bold text-gray-500 tracking-widest hover:border-[#C5A059]/30 hover:text-[#C5A059] transition-colors duration-300"
              >
                {cert}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Gold accent bottom border */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#C5A059]/40 to-transparent" />
    </section>
  );
}
