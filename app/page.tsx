import { Navigation } from "@/components/landing/navigation";
import { HeroSection } from "@/components/landing/hero-section";
import { FeaturesSection } from "@/components/landing/features-section";
import { HowItWorksSection } from "@/components/landing/how-it-works-section";
import { InfrastructureSection } from "@/components/landing/infrastructure-section";
import { MetricsSection } from "@/components/landing/metrics-section";
import { IntegrationsSection } from "@/components/landing/integrations-section";
import { SecuritySection } from "@/components/landing/security-section";
import { DevelopersSection } from "@/components/landing/developers-section";
import { TestimonialsSection } from "@/components/landing/testimonials-section";
import { PricingSection } from "@/components/landing/pricing-section";
import { CtaSection } from "@/components/landing/cta-section";
import { FooterSection } from "@/components/landing/footer-section";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <Navigation />
      <HeroSection />
      <FeaturesSection />
      <ContactSection />
      <FooterSection />
    </main>
  );
}

function ContactSection() {
  return (
    <section className="py-20 px-6 lg:px-12 bg-primary text-white">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="text-4xl font-display mb-6">Get in Touch</h2>
            <p className="text-lg text-white/80 leading-relaxed">
              Have questions about the festival? Want to partner with us? Or just want to say hello? We'd love to hear from you!
            </p>
          </div>
          
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <span className="text-2xl">📱</span>
              <div>
                <p className="font-semibold">Phone</p>
                <a href="tel:+250784444439" className="text-white/70 hover:text-white transition-colors">
                  +250 784 444 439
                </a>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <span className="text-2xl">📍</span>
              <div>
                <p className="font-semibold">Address</p>
                <p className="text-white/70">KN 4 Ave, Kigali, Rwanda</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <span className="text-2xl">✉️</span>
              <div>
                <p className="font-semibold">Email</p>
                <a href="mailto:info@globalgreenheroesfestival.org" className="text-white/70 hover:text-white transition-colors">
                  info@globalgreenheroesfestival.org
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 pt-12">
          <h3 className="text-2xl font-display mb-6">Newsletter</h3>
          <form className="max-w-md flex gap-4">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="flex-1 px-4 py-3 rounded-full bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:border-white/40 transition-colors"
            />
            <button 
              type="submit"
              className="px-8 py-3 rounded-full bg-accent text-primary font-semibold hover:bg-accent/90 transition-colors"
            >
              Subscribe
            </button>
          </form>
          <p className="text-sm text-white/60 mt-3">Stay updated on festival news and environmental initiatives</p>
        </div>
      </div>
    </section>
  );
}
