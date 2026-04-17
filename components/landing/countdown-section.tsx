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
      const eventDate = new Date("2026-06-05").getTime();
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
    <section className="relative py-24 lg:py-32 overflow-hidden bg-white">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col items-center justify-center text-center">
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-display mb-6 text-black">
            Global Green Heroes Festival 2026
          </h2>

          <span className="inline-flex items-center gap-2 px-4 py-2 bg-black/10 text-black rounded-full text-sm font-mono mb-12">
            <span className="w-2 h-2 rounded-full bg-black animate-pulse" />
            Festival Countdown
          </span>

          <div className="flex flex-wrap justify-center gap-6 md:gap-8 mb-12">
            {[
              { label: "Days", value: timeLeft.days },
              { label: "Hours", value: timeLeft.hours },
              { label: "Minutes", value: timeLeft.minutes },
              { label: "Seconds", value: timeLeft.seconds },
            ].map((item) => (
              <div
                key={item.label}
                className="flex flex-col items-center justify-center min-w-[140px] md:min-w-[180px] p-8 md:p-10 bg-black/10 backdrop-blur-sm rounded-3xl border border-black/20 hover:border-accent hover:bg-black/15 transition-all duration-300 hover:scale-105"
              >
                <div className="text-5xl md:text-6xl lg:text-7xl font-display text-black font-bold mb-3">
                  {String(item.value).padStart(2, "0")}
                </div>
                <div className="text-xs md:text-sm font-mono text-black/60 uppercase tracking-wider">
                  {item.label}
                </div>
              </div>
            ))}
          </div>

          <p className="text-base md:text-lg text-black/70 max-w-3xl mb-10">
            Join thousands of environmental advocates, artists, and leaders worldwide for the most impactful festival celebration of creativity and sustainability.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="/green-at-home"
              className="px-8 py-3 bg-black text-white font-semibold rounded-full hover:bg-gray-900 transition-colors border border-black/20"
            >
              Get Early Access
            </a>
            <a
              href="/support"
              className="px-8 py-3 border border-black/30 text-black font-semibold rounded-full hover:bg-black/10 hover:border-black/50 transition-colors"
            >
              Learn More
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
