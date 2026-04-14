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
    <section className="relative py-24 lg:py-32 overflow-hidden bg-gradient-to-b from-primary to-primary/80">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col items-center justify-center text-center">
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-accent/20 text-accent rounded-full text-sm font-mono mb-8">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            Festival Countdown
          </span>

          <h2 className="text-5xl md:text-6xl lg:text-7xl font-display mb-16 text-white">
            Global Green Heroes Festival 2026
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 mb-16">
            {[
              { label: "Days", value: timeLeft.days },
              { label: "Hours", value: timeLeft.hours },
              { label: "Minutes", value: timeLeft.minutes },
              { label: "Seconds", value: timeLeft.seconds },
            ].map((item) => (
              <div
                key={item.label}
                className="flex flex-col items-center justify-center p-6 md:p-8 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 hover:border-white/40 transition-colors"
              >
                <div className="text-4xl md:text-5xl lg:text-6xl font-display text-white font-bold mb-2">
                  {String(item.value).padStart(2, "0")}
                </div>
                <div className="text-sm md:text-base font-mono text-white/70 uppercase">
                  {item.label}
                </div>
              </div>
            ))}
          </div>

          <p className="text-lg md:text-xl text-white/80 max-w-2xl">
            Join thousands of environmental advocates, artists, and leaders worldwide for the most impactful festival celebration of creativity and sustainability.
          </p>

          <div className="mt-12 flex flex-col sm:flex-row gap-4">
            <a
              href="/green-at-home"
              className="px-8 py-3 bg-white text-primary font-semibold rounded-full hover:bg-white/90 transition-colors"
            >
              Get Early Access
            </a>
            <a
              href="/support"
              className="px-8 py-3 border border-white text-white font-semibold rounded-full hover:bg-white/10 transition-colors"
            >
              Learn More
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
