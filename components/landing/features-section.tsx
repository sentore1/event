"use client";

import { useEffect, useRef, useState } from "react";
import { Leaf, Lightbulb, Users, Globe, Sparkles, BookOpen } from "lucide-react";

const features = [
  {
    icon: Leaf,
    title: "Sustainability",
    description: "Environmental protection and sustainable living are at the core of everything we do.",
  },
  {
    icon: Sparkles,
    title: "Creativity",
    description: "Art and creative expression drive meaningful environmental change and awareness.",
  },
  {
    icon: Users,
    title: "Community",
    description: "Building strong communities united by a shared vision for a greener planet.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "Pioneering new solutions and approaches to environmental challenges.",
  },
  {
    icon: Globe,
    title: "Global Collaboration",
    description: "Bringing together people from around the world for collective impact.",
  },
  {
    icon: BookOpen,
    title: "Education",
    description: "Empowering youth and communities through environmental education and awareness.",
  },
];



export function FeaturesSection() {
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

  return (
    <section
      id="features"
      ref={sectionRef}
      className="relative py-24 lg:py-32 overflow-hidden bg-background"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="relative mb-20 lg:mb-24">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-start">
            <div>
              <span className="inline-flex items-center gap-3 text-sm font-mono text-primary mb-6">
                <span className="w-12 h-px bg-accent" />
                Our Mission
              </span>
              <h2
                className={`text-5xl md:text-6xl font-display leading-tight transition-all duration-1000 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
              >
                Creativity for a Greener Planet
              </h2>
            </div>
            <div>
              <p className={`text-xl text-foreground/70 leading-relaxed transition-all duration-1000 delay-200 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}>
                The Global Green Heroes Festival promotes environmental conservation, awareness, and sustainable lifestyles through creative power and cultural expression.
              </p>
            </div>
          </div>
        </div>

        {/* Vision and Mission Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-20 lg:mb-24">
          <div 
            className={`bg-card border border-primary/20 rounded-2xl p-8 lg:p-12 transition-all duration-700 hover:border-primary/40 hover:shadow-lg ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <h3 className="text-2xl font-display text-primary mb-4">🎯 Mission</h3>
            <p className="text-foreground/70 leading-relaxed">
              To promote environmental awareness and sustainable living through cultural expression, creativity, and global collaboration.
            </p>
          </div>
          
          <div 
            className={`bg-card border border-accent/20 rounded-2xl p-8 lg:p-12 transition-all duration-700 hover:border-accent/40 hover:shadow-lg delay-100 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <h3 className="text-2xl font-display text-accent mb-4">🌍 Vision</h3>
            <p className="text-foreground/70 leading-relaxed">
              To establish Rwanda as a global center for green creativity, environmental leadership, and cultural diplomacy.
            </p>
          </div>
        </div>

        {/* Core Values Grid */}
        <div className="mb-8">
          <h3 className="text-sm font-mono text-primary mb-10">🌱 Core Values</h3>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className={`group bg-card border border-foreground/10 rounded-xl p-8 transition-all duration-700 hover:border-primary/40 hover:shadow-lg hover:-translate-y-2 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{
                  transitionDelay: isVisible ? `${i * 100}ms` : "0ms",
                }}
              >
                <Icon className="w-8 h-8 text-accent mb-4 group-hover:scale-110 transition-transform duration-300" />
                <h4 className="text-lg font-display text-foreground mb-3">{feature.title}</h4>
                <p className="text-sm text-foreground/60 leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
