import { Navigation } from "@/components/landing/navigation";
import { FooterSection } from "@/components/landing/footer-section";
import { Button } from "@/components/ui/button";

const donationTiers = [
  { amount: 50, title: "Plant 5 Trees" },
  { amount: 100, title: "Youth Climate Training" },
  { amount: 500, title: "Fund Workshops" },
  { amount: 1000, title: "Green Hero Supporter" },
];

export default function SupportPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Navigation />
      
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-white">
            Support
          </h1>
          <p className="text-xl text-white/70 mb-16">
            Help us build a greener future through environmental awareness and climate action.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-20">
            {donationTiers.map((tier) => (
              <div key={tier.amount} className="border border-white/20 rounded-lg p-6 hover:border-white/40 transition-colors">
                <div className="text-3xl font-bold text-white mb-2">${tier.amount}</div>
                <p className="text-sm text-white/60 mb-6">{tier.title}</p>
                <Button className="w-full bg-white text-black hover:bg-white/90">
                  Donate
                </Button>
              </div>
            ))}
          </div>

          <div className="border border-white/20 rounded-lg p-8 text-center">
            <h2 className="text-2xl font-bold mb-4 text-white">Become a Partner</h2>
            <p className="text-white/70 mb-6">
              Support as an organization to amplify environmental impact globally
            </p>
            <Button className="bg-white text-black hover:bg-white/90">
              Partner With Us
            </Button>
          </div>
        </div>
      </section>

      <FooterSection />
    </main>
  );
}
