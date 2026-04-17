"use client";

import { useState, useEffect, useRef } from "react";
import { ArrowRight, Check, Zap } from "lucide-react";

const plans = [
  {
    name: "Green Friend",
    description: "Support our mission and community",
    price: { monthly: 10, annual: 100 },
    features: [
      "Digital festival access",
      "Exclusive content updates",
      "Community newsletter",
      "Certificate of support",
      "Green Heroes community",
    ],
    cta: "Donate monthly",
    highlight: false,
  },
  {
    name: "Green Champion",
    description: "Make a significant environmental impact",
    price: { monthly: 50, annual: 500 },
    features: [
      "Full festival access",
      "VIP event invitations",
      "Impact report access",
      "Name recognition",
      "Networking opportunities",
      "Exclusive workshops",
      "Priority support",
    ],
    cta: "Become champion",
    highlight: true,
  },
  {
    name: "Green Partner",
    description: "Lead environmental transformation globally",
    price: { monthly: null, annual: null },
    features: [
      "Strategic partnership",
      "Co-branded initiatives",
      "Global platform reach",
      "Board recognition",
      "Custom impact programs",
      "Dedicated partnership team",
      "Media coverage",
      "Legacy recognition",
    ],
    cta: "Contact partnership",
    highlight: false,
  },
];

export function PricingSection() {
  const [isAnnual, setIsAnnual] = useState(true);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="pricing" ref={sectionRef} className="relative py-32 lg:py-40 bg-white">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Header - Dramatic offset */}
        <div className="grid lg:grid-cols-12 gap-8 mb-20">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-3 text-sm font-mono text-black/60 mb-8">
              <span className="w-12 h-px bg-black/30" />
              Support
            </span>
            <h2 className={`text-6xl md:text-7xl lg:text-[128px] font-display tracking-tight leading-[0.9] text-black transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}>
              Invest in
              <br />
              <span className="text-stroke">impact.</span>
            </h2>
          </div>
          
          <div className="lg:col-span-5 relative p-0 h-96 lg:h-auto">
            {/* Whale image */}
            <div className={`absolute inset-0 pointer-events-none transition-all duration-1000 delay-100 ${
              isVisible ? "opacity-100" : "opacity-0"
            }`}>
              <img
                src="/other images/tree png (2).png"
                alt="Organic whale"
                className="w-full h-full object-contain object-center"
              />
            </div>

          </div>
        </div>

        {/* Pricing cards - Horizontal layout with overlap */}
        <div className="relative">
          <div className="grid lg:grid-cols-3 gap-4 lg:gap-0">
            {plans.map((plan, index) => {
              const greenShades = ['bg-green-800', 'bg-green-900', 'bg-emerald-900'];
              return (
              <div
                key={plan.name}
                className={`relative ${greenShades[index]} border transition-all duration-700 ${
                  plan.highlight 
                    ? "border-white lg:-mx-2 lg:z-10 lg:scale-105" 
                    : "border-white/20 lg:first:-mr-2 lg:last:-ml-2"
                } ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                {/* Popular badge */}
                {plan.highlight && (
                  <div className="absolute -top-4 left-8 right-8 flex justify-center">
                    <span className="inline-flex items-center gap-2 px-4 py-2 bg-green-800 text-white text-xs font-mono uppercase tracking-widest rounded-3xl">
                      <Zap className="w-3 h-3" />
                      Recommended
                    </span>
                  </div>
                )}

                <div className="p-8 lg:p-10">
                  {/* Plan header */}
                  <div className="mb-8 pb-8 border-b border-white/10">
                    <span className="font-mono text-xs text-white/60">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-2xl lg:text-3xl font-display mt-2 text-white">{plan.name}</h3>
                    <p className="text-sm text-white/60 mt-2">{plan.description}</p>
                  </div>

                  {/* Price */}
                  <div className="mb-8">
                    {plan.price.monthly !== null ? (
                      <div className="flex items-baseline gap-2">
                        <span className="text-5xl lg:text-6xl font-display text-white">
                          ${isAnnual ? plan.price.annual : plan.price.monthly}
                        </span>
                        <span className="text-white/60 text-sm">/month</span>
                      </div>
                    ) : (
                      <span className="text-4xl font-display text-white">Custom</span>
                    )}
                    {plan.price.monthly !== null && plan.price.monthly > 0 && (
                      <p className="text-xs text-white/60 mt-2 font-mono">
                        {isAnnual ? "billed annually" : "billed monthly"}
                      </p>
                    )}
                  </div>

                  {/* Features */}
                  <ul className="space-y-3 mb-10">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <Check className="w-4 h-4 text-white mt-0.5 shrink-0" />
                        <span className="text-sm text-white/70">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <button
                    className={`w-full py-4 flex items-center justify-center gap-2 text-sm font-medium transition-all group ${
                      plan.highlight
                        ? "bg-white text-black hover:bg-white/90"
                        : "border border-white/20 text-white hover:border-white hover:bg-white/5"
                    }`}
                  >
                    {plan.cta}
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            );
            })}
          </div>
        </div>

        {/* Bottom note with icons */}
        <div className={`mt-20 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 pt-12 border-t border-white/10 transition-all duration-1000 delay-500 ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}>
          <div className="flex flex-wrap gap-6 text-sm text-white/60">
            <span className="flex items-center gap-2">
              <Check className="w-4 h-4 text-white" />
              Encrypted execution
            </span>
            <span className="flex items-center gap-2">
              <Check className="w-4 h-4 text-white" />
              Full audit logs
            </span>
            <span className="flex items-center gap-2">
              <Check className="w-4 h-4 text-white" />
              Multi-model routing
            </span>
          </div>
          <a href="#" className="text-sm text-white/60 underline underline-offset-4 hover:text-white transition-colors">
            Compare all features
          </a>
        </div>
      </div>

      <style jsx>{`
        .text-stroke {
          -webkit-text-stroke: 1.5px currentColor;
          -webkit-text-fill-color: transparent;
        }
      `}</style>
    </section>
  );
}
