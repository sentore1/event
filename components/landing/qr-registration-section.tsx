"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";

export function QrRegistrationSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-primary text-white overflow-hidden"
    >
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/20 rounded-full blur-3xl -mr-48 -mt-48" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl -ml-48 -mb-48" />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Content */}
          <div className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}>
            <span className="inline-flex items-center gap-3 text-sm font-mono text-white/70 mb-6">
              <span className="w-8 h-px bg-white/50" />
              Quick Registration
            </span>

            <h2 className="text-6xl md:text-7xl lg:text-[140px] font-display tracking-tight leading-[0.95] mb-6">
              Register for
              <br />
              <span className="text-white/60">the Festival.</span>
            </h2>

            <p className="text-lg text-white/80 leading-relaxed mb-8 max-w-md">
              Scan the QR code to join the Global Green Heroes Festival. Get instant access to event updates, ticket information, and exclusive content.
            </p>

            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-4">
                <span className="text-2xl">01</span>
                <p className="text-sm text-white/70">Scan the QR code with your phone camera</p>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-2xl">02</span>
                <p className="text-sm text-white/70">Fill in your registration details</p>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-2xl">03</span>
                <p className="text-sm text-white/70">Receive festival updates and event invites</p>
              </div>
            </div>

            <Button 
              size="lg"
              className="mt-10 bg-accent text-primary hover:bg-accent/90 rounded-full font-semibold"
            >
              Learn More About Registration
            </Button>
          </div>

          {/* Right: QR Code */}
          <div className={`flex justify-center transition-all duration-1000 delay-200 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`}>
            <div className="bg-white p-8 rounded-2xl shadow-2xl">
              <svg 
                className="w-64 h-64 lg:w-80 lg:h-80"
                viewBox="0 0 29 29" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* QR Code Grid Pattern - Festival themed */}
                <rect width="29" height="29" fill="white"/>
                
                {/* Top-left finder pattern */}
                <rect x="0" y="0" width="7" height="7" fill="black"/>
                <rect x="1" y="1" width="5" height="5" fill="white"/>
                <rect x="2" y="2" width="3" height="3" fill="black"/>
                <rect x="7" y="0" width="1" height="7" fill="white"/>
                
                {/* Top-right finder pattern */}
                <rect x="21" y="0" width="8" height="7" fill="black"/>
                <rect x="22" y="1" width="6" height="5" fill="white"/>
                <rect x="23" y="2" width="4" height="3" fill="black"/>
                <rect x="20" y="0" width="1" height="7" fill="white"/>
                
                {/* Bottom-left finder pattern */}
                <rect x="0" y="21" width="7" height="8" fill="black"/>
                <rect x="1" y="22" width="5" height="6" fill="white"/>
                <rect x="2" y="23" width="3" height="4" fill="black"/>
                <rect x="7" y="21" width="1" height="8" fill="white"/>
                
                {/* Timing patterns */}
                <line x1="8" y1="6" x2="20" y2="6" stroke="black" strokeWidth="1"/>
                <line x1="6" y1="8" x2="6" y2="20" stroke="black" strokeWidth="1"/>
                
                {/* Data area pattern */}
                <rect x="8" y="8" width="13" height="13" fill="white"/>
                <circle cx="14.5" cy="14.5" r="4" fill="black"/>
                <circle cx="14.5" cy="14.5" r="2.5" fill="white"/>
                <circle cx="14.5" cy="14.5" r="1" fill="black"/>
                
                {/* Festival dots */}
                <circle cx="10" cy="10" r="1" fill="black" opacity="0.6"/>
                <circle cx="19" cy="10" r="1" fill="black" opacity="0.6"/>
                <circle cx="10" cy="19" r="1" fill="black" opacity="0.6"/>
                <circle cx="19" cy="19" r="1" fill="black" opacity="0.6"/>
              </svg>
              
              <p className="text-center text-sm text-gray-600 mt-6 font-mono">
                Scan to register
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
