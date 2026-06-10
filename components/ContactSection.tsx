"use client";

import { useState } from "react";
import { ArrowRight, Mail, Phone, MapPin, Send } from "lucide-react";

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    interest: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 lg:py-32 bg-[#F5F5F7]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="section-divider mb-20" />

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left: Info */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-[#A31D1D]/20 bg-[#A31D1D]/5">
                <span className="w-1 h-1 rounded-full bg-[#A31D1D]" />
                <span className="text-xs font-bold tracking-widest uppercase text-[#A31D1D]">
                  Get in Touch
                </span>
              </div>
              <h2 className="text-4xl lg:text-5xl font-black text-[#1A1D23] leading-tight">
                Let{"'"}s Build
                <br />
                <span className="gradient-text-crimson">Something Great.</span>
              </h2>
            </div>

            <p className="text-gray-500 leading-relaxed">
              Whether you{"'"}re planning a high-rise development, a city-wide LED
              network, or a smart mobility rollout — our engineering teams are
              ready to scope, design, and deliver.
            </p>

            <div className="space-y-4">
              {[
                {
                  icon: Mail,
                  label: "Email Us",
                  value: "engineering@weacan.com",
                },
                { icon: Phone, label: "Call Us", value: "+1 (800) WEACAN-1" },
                {
                  icon: MapPin,
                  label: "Headquarters",
                  value: "Industrial Technology Park",
                },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-sm icon-wrap flex items-center justify-center flex-shrink-0">
                    <item.icon className="h-4 w-4 text-[#A31D1D]" />
                  </div>
                  <div>
                    <div className="text-xs font-bold tracking-widest uppercase text-gray-400">
                      {item.label}
                    </div>
                    <div className="text-sm font-medium text-[#1A1D23]">
                      {item.value}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <div className="bg-white rounded-2xl p-8 lg:p-10 shadow-sm border border-gray-100">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12">
                <div className="w-14 h-14 rounded-full bg-[#A31D1D]/10 flex items-center justify-center">
                  <Send className="h-6 w-6 text-[#A31D1D]" />
                </div>
                <h3 className="text-xl font-bold text-[#1A1D23]">
                  Message Received
                </h3>
                <p className="text-sm text-gray-500 max-w-xs">
                  Our engineering team will review your inquiry and respond
                  within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold tracking-widest uppercase text-gray-500">
                      Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Your full name"
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-sm border border-gray-200 text-sm text-[#1A1D23] focus:outline-none focus:border-[#A31D1D] transition-colors bg-[#F5F5F7]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold tracking-widest uppercase text-gray-500">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="your@email.com"
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-sm border border-gray-200 text-sm text-[#1A1D23] focus:outline-none focus:border-[#A31D1D] transition-colors bg-[#F5F5F7]"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold tracking-widest uppercase text-gray-500">
                    Product Interest
                  </label>
                  <select
                    value={form.interest}
                    onChange={(e) =>
                      setForm({ ...form, interest: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-sm border border-gray-200 text-sm text-[#1A1D23] focus:outline-none focus:border-[#A31D1D] transition-colors bg-[#F5F5F7]"
                  >
                    <option value="">Select a product vertical...</option>
                    <option value="elevators">
                      Smart Elevators & Vertical Transit
                    </option>
                    <option value="led">Outdoor LED Display Systems</option>
                    <option value="scooters">
                      Smart E-Scooters & Micro-Mobility
                    </option>
                    <option value="multiple">Multiple Products</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold tracking-widest uppercase text-gray-500">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Tell us about your project scope, timeline, and requirements..."
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-sm border border-gray-200 text-sm text-[#1A1D23] focus:outline-none focus:border-[#A31D1D] transition-colors bg-[#F5F5F7] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="btn-crimson w-full inline-flex items-center justify-center gap-2.5 py-3.5 rounded-sm text-sm font-semibold tracking-wide"
                >
                  Send Inquiry
                  <ArrowRight className="h-4 w-4" />
                </button>

                <p className="text-xs text-center text-gray-400">
                  Your information is confidential and never shared with third
                  parties.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
