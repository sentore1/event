"use client";

import { Navigation } from "@/components/landing/navigation";
import { FooterSection } from "@/components/landing/footer-section";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      <main className="pt-32 pb-32 px-6 lg:px-12 max-w-[1200px] mx-auto">
        <h1 className="text-6xl lg:text-8xl font-display font-bold text-gray-900 mb-32">About Us</h1>

        {/* Concept */}
        <section className="mb-32">
          <h2 className="text-sm font-mono text-gray-400 uppercase tracking-wider mb-6">Our Concept</h2>
          <div className="space-y-8">
            <p className="text-2xl lg:text-3xl text-gray-900 leading-relaxed font-light">
              The Global Green Heroes Festival celebrates environmental champions worldwide. We believe creativity and art are powerful catalysts for environmental action and sustainable change.
            </p>
            <p className="text-xl text-gray-600 leading-relaxed">
              Through exhibitions, workshops, awards, and community engagement, we bring together artists, activists, innovators, and everyday heroes who are making a difference in protecting our planet. Our festival serves as a platform to inspire, educate, and mobilize communities toward a greener future.
            </p>
            <p className="text-xl text-gray-600 leading-relaxed">
              We transform environmental awareness into tangible action by showcasing creative solutions, celebrating achievements, and fostering collaboration across borders and disciplines. Every year, we unite voices from over 50 countries to amplify the message that environmental stewardship is not just a responsibility—it's an opportunity to create, innovate, and inspire.
            </p>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="mb-32">
          <h2 className="text-sm font-mono text-gray-400 uppercase tracking-wider mb-12">Mission & Vision</h2>
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <h3 className="text-3xl font-display text-gray-900 mb-6">Our Mission</h3>
              <p className="text-lg text-gray-600 leading-relaxed">
                To inspire and empower individuals and communities worldwide to take meaningful environmental action through creativity, art, and innovation. We create spaces where green heroes are recognized, celebrated, and connected to amplify their impact on our planet.
              </p>
            </div>
            <div>
              <h3 className="text-3xl font-display text-gray-900 mb-6">Our Vision</h3>
              <p className="text-lg text-gray-600 leading-relaxed">
                A world where every person recognizes their potential to be an environmental hero. Where creativity drives sustainability, art inspires action, and communities unite to protect and restore our planet for future generations.
              </p>
            </div>
          </div>
        </section>

        {/* What We Do */}
        <section className="mb-32">
          <h2 className="text-sm font-mono text-gray-400 uppercase tracking-wider mb-12">What We Do</h2>
          <div className="space-y-12">
            <div className="border-l-2 border-green-600 pl-8">
              <h3 className="text-2xl font-display text-gray-900 mb-4">Celebrate Environmental Heroes</h3>
              <p className="text-lg text-gray-600 leading-relaxed">
                We recognize and honor individuals, organizations, and communities making extraordinary contributions to environmental conservation and sustainability through our annual awards program.
              </p>
            </div>
            <div className="border-l-2 border-green-600 pl-8">
              <h3 className="text-2xl font-display text-gray-900 mb-4">Showcase Environmental Art</h3>
              <p className="text-lg text-gray-600 leading-relaxed">
                Our Art for Green forum and museum exhibitions feature powerful works that communicate environmental messages, inspire change, and demonstrate how creativity can drive sustainability.
              </p>
            </div>
            <div className="border-l-2 border-green-600 pl-8">
              <h3 className="text-2xl font-display text-gray-900 mb-4">Empower Communities</h3>
              <p className="text-lg text-gray-600 leading-relaxed">
                Through our #AmGreenAtHome initiative, we provide resources, workshops, and support to help individuals and families adopt sustainable practices in their daily lives.
              </p>
            </div>
            <div className="border-l-2 border-green-600 pl-8">
              <h3 className="text-2xl font-display text-gray-900 mb-4">Build Global Networks</h3>
              <p className="text-lg text-gray-600 leading-relaxed">
                We connect environmental advocates, artists, innovators, and organizations across continents, fostering collaboration and knowledge sharing to amplify collective impact.
              </p>
            </div>
          </div>
        </section>

        {/* SDG Alignment */}
        <section>
          <h2 className="text-sm font-mono text-gray-400 uppercase tracking-wider mb-12">UN SDG Alignment</h2>
          <p className="text-lg text-gray-600 mb-12 leading-relaxed">
            Our festival directly contributes to the United Nations Sustainable Development Goals, focusing on environmental sustainability, education, and global partnership. We align our initiatives with these critical goals to ensure our work creates meaningful, measurable impact.
          </p>
          <div className="grid md:grid-cols-2 gap-x-16 gap-y-8">
            {[
              { number: "13", title: "Climate Action", desc: "Taking urgent action to combat climate change and its impacts" },
              { number: "15", title: "Life on Land", desc: "Protecting and restoring terrestrial ecosystems and biodiversity" },
              { number: "17", title: "Partnerships for Goals", desc: "Strengthening global partnerships for sustainable development" },
              { number: "12", title: "Responsible Consumption", desc: "Promoting sustainable consumption and production patterns" },
              { number: "11", title: "Sustainable Cities", desc: "Making cities inclusive, safe, resilient and sustainable" },
              { number: "4", title: "Quality Education", desc: "Ensuring inclusive education on environmental sustainability" },
            ].map((sdg) => (
              <div key={sdg.number} className="">
                <div className="flex items-baseline gap-6 mb-3">
                  <span className="text-4xl font-display text-green-600">{sdg.number}</span>
                  <span className="text-lg font-display text-gray-900">{sdg.title}</span>
                </div>
                <p className="text-gray-600 ml-[72px]">{sdg.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <FooterSection />
    </div>
  );
}
