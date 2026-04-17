"use client";

import { useEffect, useRef, useState } from "react";

const steps = [
  {
    number: "01",
    title: "Participate",
    subtitle: "in the festival",
    description: "Join the Global Green Heroes Festival as an artist, activist, community leader, or environmental advocate. Register and choose your role in the movement.",
    code: `register('GlobalGreenHeroes', {
  role: 'Artist | Activist | Leader',
  interests: ['Environment', 'Art', 'Community'],
  skillSet: 'Creative & Environmental',
  commitment: 'Making Impact'
})`,
  },
  {
    number: "02",
    title: "Create",
    subtitle: "green impact",
    description: "Express your environmental message through art, music, film, or activism. Showcase your work and inspire others to take action for sustainability.",
    code: `await greenHero.createImpact({
  medium: 'Art | Music | Film | Action',
  message: 'Environmental Conservation',
  audience: 'Global Community',
  impact: 'Sustainable Change'
})`,
  },
  {
    number: "03",
    title: "Connect",
    subtitle: "& inspire",
    description: "Build relationships with other green heroes, collaborate on initiatives, and amplify your message globally through our platform and community networks.",
    code: `greenHero.engage({
  network: 'Global Green Heroes',
  collaborations: ['Artists', 'Activists', 'Leaders'],
  reach: '50+ Countries',
  impact: 'Collective Action'
})
// 10,000+ green heroes connected`,
  },
];

export function HowItWorksSection() {
  const [activeStep, setActiveStep] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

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

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-white text-black overflow-hidden"
    >
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-black/[0.02] blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="relative mb-24 lg:mb-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Text */}
            <div className="overflow-hidden">
              <div className={`transition-all duration-1000 ${isVisible ? "translate-x-0 opacity-100" : "-translate-x-12 opacity-0"}`}>
                <span className="inline-flex items-center gap-3 text-sm font-mono text-black/40 mb-8">
                  <span className="w-12 h-px bg-black/20" />
                  Process
                </span>
              </div>
              
              <h2 className={`text-6xl md:text-7xl lg:text-[128px] font-display tracking-tight leading-[0.85] transition-all duration-1000 delay-100 ${
                isVisible ? "translate-y-0 opacity-100" : "translate-y-16 opacity-0"
              }`}>
                <span className="block">Participate.</span>
                <span className="block text-black/30">Create.</span>
                <span className="block text-black/10">Impact.</span>
              </h2>
            </div>

            {/* Right: Image */}
            <div className={`relative h-[320px] lg:h-[640px] overflow-hidden transition-all duration-1000 delay-200 ${
              isVisible ? "opacity-100" : "opacity-0"
            }`}>
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/tree-uAia6REvB137CQyHFCf0za3O6h2zKO.png"
                alt=""
                aria-hidden="true"
                className="absolute bottom-0 left-0 w-full h-full object-contain object-bottom"
                style={{ filter: 'hue-rotate(120deg) saturate(1.5) brightness(0.9)' }}
              />
              {/* Green overlay */}
              <div className="absolute inset-0 bg-green-800/20 mix-blend-multiply pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Horizontal Steps Layout */}
        <div className="grid lg:grid-cols-3 gap-4">
          {steps.map((step, index) => (
            <button
              key={step.number}
              type="button"
              onClick={() => setActiveStep(index)}
              className={`relative text-left p-8 lg:p-12 border transition-all duration-500 ${
                activeStep === index 
                  ? "bg-white border-black/60" 
                  : "bg-white border-black/25 hover:border-black/50"
              }`}
            >
              {/* Step number with animated line */}
              <div className="flex items-center gap-4 mb-8">
                <span className={`text-4xl font-display transition-colors duration-300 ${
                  activeStep === index ? "text-[#eca8d6]" : "text-black/20"
                }`}>
                  {step.number}
                </span>
                <div className="flex-1 h-px bg-black/10 overflow-hidden">
                  {activeStep === index && (
                    <div className="h-full bg-[#eca8d6]/50 animate-progress" />
                  )}
                </div>
              </div>

              {/* Title */}
              <h3 className="text-3xl lg:text-4xl font-display mb-2">
                {step.title}
              </h3>
              <span className="text-xl text-black/40 font-display block mb-6">
                {step.subtitle}
              </span>

              {/* Description */}
              <p className={`text-black/60 leading-relaxed transition-opacity duration-300 ${
                activeStep === index ? "opacity-100" : "opacity-60"
              }`}>
                {step.description}
              </p>

              {/* Active indicator */}
              <div className={`absolute bottom-0 left-0 right-0 h-1 bg-[#eca8d6] transition-transform duration-500 origin-left ${
                activeStep === index ? "scale-x-100" : "scale-x-0"
              }`} />
            </button>
          ))}
        </div>

        {/* Code Preview - Large terminal */}
        
      </div>

      <style jsx>{`
        @keyframes progress {
          from { width: 0%; }
          to { width: 100%; }
        }
        .animate-progress {
          animation: progress 6s linear forwards;
        }
      `}</style>
    </section>
  );
}
