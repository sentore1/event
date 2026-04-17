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
    <main className="min-h-screen bg-white text-black">
      <Navigation />
      
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-black">
            Support
          </h1>
          <p className="text-xl text-black/70 mb-16">
            Help us build a greener future through environmental awareness and climate action.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-20">
            {donationTiers.map((tier) => (
              <div key={tier.amount} className="border border-black/20 rounded-lg p-6 hover:border-black/40 transition-colors">
                <div className="text-3xl font-bold text-black mb-2">${tier.amount}</div>
                <p className="text-sm text-black/60 mb-6">{tier.title}</p>
                <Button className="w-full bg-black text-white hover:bg-black/90">
                  Donate
                </Button>
              </div>
            ))}
          </div>

          <div className="border border-black/20 rounded-lg p-8 text-center">
            <h2 className="text-2xl font-bold mb-4 text-black">Become a Partner</h2>
            <p className="text-black/70 mb-6">
              Support as an organization to amplify environmental impact globally
            </p>
            <Button className="bg-black text-white hover:bg-black/90">
              Partner With Us
            </Button>
          </div>
        </div>
      </section>

      <FooterSection />
    </main>
  );
}
