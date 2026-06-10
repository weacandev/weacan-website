import { ArrowRight } from 'lucide-react';

export default function AboutSection() {
  const pillars = [
    {
      title: 'What We Do',
      description:
        'Nefertary WeaCan focuses on cutting-edge manufacturing in several key sectors, including heavy machinery, precision components, industrial automation, and green technology solutions. Our operations are grounded in efficiency, sustainability, and excellence. By employing the latest in manufacturing technologies, we are committed to producing high-quality products that meet international standards while reducing environmental impact.',
    },
    {
      title: 'Innovation and Sustainability',
      description:
        'We are committed to integrating the most advanced manufacturing processes, from automation to artificial intelligence, to ensure that our products are not only of the highest quality but also environmentally responsible. Our factory is designed to minimize waste, maximize energy efficiency, and support sustainable production practices, ensuring that we contribute to Egypt\'s green future.',
    },
    {
      title: 'Empowering Egypt\'s Workforce',
      description:
        'At Nefertary WeaCan, we recognize the importance of human capital in achieving long-term success. That\'s why we\'re deeply committed to training and developing a skilled workforce, providing opportunities for young Egyptians to build careers in the growing industrial sector. Our initiatives will create thousands of jobs and foster an environment where local expertise meets global standards.',
    },
    {
      title: 'Our Impact',
      description:
        'Through strategic investments in local infrastructure, sustainable practices, and cutting-edge technology, Nefertary WeaCan is laying the groundwork for Egypt to become a hub for industrial growth in the MENA region. Our vision extends beyond profit; we are committed to making a tangible, positive impact on the Egyptian economy, environment, and society at large.',
    },
  ];

  return (
    <section id="about" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="section-divider mb-20" />

        <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-16 items-start">
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-[#A31D1D]/20 bg-[#A31D1D]/5">
                <span className="w-1 h-1 rounded-full bg-[#A31D1D]" />
                <span className="text-xs font-bold tracking-widest uppercase text-[#A31D1D]">About Nefertary WeaCan</span>
              </div>
              <h2 className="text-4xl lg:text-5xl font-black text-[#1A1D23] leading-tight">
                Leading Egypt&apos;s
                <br />
                <span className="gradient-text-crimson">Industrial Transformation.</span>
              </h2>
            </div>

            <div className="space-y-5 text-gray-500 leading-relaxed text-lg">
              <p>
                Nefertary WeaCan is at the forefront of Egypt&apos;s industrial transformation, dedicated to revolutionizing the country&apos;s manufacturing sector. With a strong vision to lead innovation, sustainability, and operational excellence, we are building a state-of-the-art factory designed to push the boundaries of industrial growth and redefine standards in the region.
              </p>
              <p>
                Our mission is to empower Egypt&apos;s economy through advanced manufacturing, cutting-edge technologies, and sustainable practices. By leveraging local talent, expertise, and global partnerships, Nefertary WeaCan aims to not only meet the demands of today&apos;s industrial world but to shape the future of tomorrow.
              </p>
              <p>
                Our commitment to local development is integral to everything we do. We aim to create a robust supply chain, enhance local talent through specialized training, and drive job creation within the Egyptian economy.
              </p>
            </div>

            <div className="flex items-center gap-4 pt-2">
              <a
                href="#contact"
                className="btn-crimson inline-flex items-center gap-2 px-6 py-3 rounded-sm text-sm font-semibold"
              >
                Partner With Us
                <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#products" className="text-sm font-semibold text-[#A31D1D] hover:underline underline-offset-4">
                View All Products
              </a>
            </div>
          </div>

          <div className="relative space-y-6">
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#1A1D23] via-[#252830] to-[#2F3440] p-8 lg:p-10">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(197,160,89,0.18),_transparent_42%),radial-gradient(circle_at_bottom_left,_rgba(163,29,29,0.16),_transparent_35%)]" />
              <div className="relative space-y-6">
                <div className="space-y-2">
                  <div className="text-xs font-bold tracking-[0.3em] uppercase text-[#C5A059]">Vision</div>
                  <p className="text-xl font-semibold leading-relaxed text-white">
                    At Nefertary WeaCan, we envision a future where Egypt becomes a global industrial leader, driving technological advancement and sustainable practices across multiple sectors.
                  </p>
                </div>
                <p className="text-sm leading-7 text-white/75">
                  Our factory is not just about manufacturing products; it&apos;s about creating lasting change in Egypt&apos;s industrial landscape by fostering innovation, creating high-quality jobs, and empowering local industries.
                </p>
                <div className="rounded-xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
                  <div className="text-xs font-bold tracking-[0.3em] uppercase text-[#C5A059]">Our Mission</div>
                  <p className="mt-2 text-sm font-medium leading-7 text-white/85">
                    To empower Egypt&apos;s economy through advanced manufacturing, cutting-edge technologies, and sustainable practices that raise regional industrial standards.
                  </p>
                </div>
              </div>
            </div>

            <div className="absolute -top-5 -right-5 w-20 h-20 rounded-full border border-[#C5A059]/25 pointer-events-none" />
            <div className="absolute -bottom-5 -left-5 w-28 h-28 rounded-full border border-[#A31D1D]/10 pointer-events-none" />
          </div>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="rounded-2xl border border-[#1A1D23]/10 bg-[#F8F6F1] p-7 lg:p-8 shadow-[0_16px_40px_rgba(26,29,35,0.05)]"
            >
              <h3 className="text-xl font-bold text-[#1A1D23]">{pillar.title}</h3>
              <p className="mt-4 text-base leading-8 text-gray-600">{pillar.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
