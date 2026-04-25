"use client";

import { useEffect, useState } from "react";

export function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const eventDate = new Date("2026-10-23").getTime();
      const now = new Date().getTime();
      const difference = eventDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative py-8 lg:py-12 overflow-hidden bg-white">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col items-center justify-center text-center">
          {/* Header */}
          <div className="mb-8">
            <span className="inline-flex items-center gap-3 text-sm font-mono text-black/60 mb-6">
              <span className="w-12 h-px bg-black/30" />
              Event Countdown
            </span>
            <h2 className="text-6xl md:text-7xl lg:text-[140px] font-display tracking-tight leading-[0.95] text-black mb-8">
              Festival
              <br />
              <span className="text-black/30">begins in.</span>
            </h2>
          </div>

          {/* Logo */}
          <div className="mb-8">
            <img src="/logo.png" alt="Global Green Heroes Festival" className="h-48 md:h-64 lg:h-80 w-auto" />
          </div>

          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-black/5 text-black rounded-full text-[10px] font-mono mb-12 uppercase tracking-widest">
            <span className="w-1.5 h-1.5 rounded-full bg-green-600 animate-pulse" />
            October 23, 2026
          </span>

          <div className="grid grid-cols-4 gap-4 md:gap-8 lg:gap-16 mb-16 w-full max-w-4xl">
            {[
              { label: "Days", value: timeLeft.days },
              { label: "Hours", value: timeLeft.hours },
              { label: "Minutes", value: timeLeft.minutes },
              { label: "Seconds", value: timeLeft.seconds },
            ].map((item, index) => (
              <div
                key={item.label}
                className="flex flex-col items-center justify-center relative"
              >
                <div className="text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-display text-black font-bold mb-3 tabular-nums">
                  {String(item.value).padStart(2, "0")}
                </div>
                <div className="text-xs md:text-sm font-mono text-black/50 uppercase tracking-widest">
                  {item.label}
                </div>
                {index < 3 && (
                  <div className="hidden md:block absolute -right-4 lg:-right-8 top-1/2 -translate-y-1/2 text-3xl lg:text-4xl text-black/20 font-light">
                    :
                  </div>
                )}
              </div>
            ))}
          </div>

          <p className="text-base md:text-lg text-black/60 max-w-2xl mb-10 leading-relaxed">
            Join thousands of environmental advocates, artists, and leaders worldwide for the most impactful celebration of creativity and sustainability.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="/green-at-home"
              className="px-8 py-4 bg-black text-white font-medium rounded-full hover:bg-gray-900 transition-all hover:scale-105"
            >
              Get Early Access
            </a>
            <a
              href="/support"
              className="px-8 py-4 border-2 border-black/20 text-black font-medium rounded-full hover:bg-black/5 hover:border-black/40 transition-all"
            >
              Learn More
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
