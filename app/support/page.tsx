import { Navigation } from "@/components/landing/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, Leaf, Trees, Globe, ShoppingBag, Check } from "lucide-react";

const donationTiers = [
  {
    amount: 50,
    icon: Leaf,
    title: "Plant 5 Trees",
    description: "Support tree planting initiatives",
    benefits: ["Tree planting support", "Digital certificate", "Supporter recognition"],
  },
  {
    amount: 100,
    icon: Trees,
    title: "Youth Climate Training",
    description: "Support youth climate leadership",
    features: ["Youth program funding", "Impact report access", "Monthly updates"],
    highlighted: true,
  },
  {
    amount: 500,
    icon: Globe,
    title: "Fund Workshops",
    description: "Fund environmental workshops",
    features: ["Multiple workshops", "Partner recognition", "Annual impact report"],
  },
  {
    amount: 1000,
    icon: Heart,
    title: "Green Hero Supporter",
    description: "Become a major contributor",
    features: ["All benefits", "VIP festival access", "Lifetime supporter status"],
  },
];

const shopProducts = [
  {
    id: 1,
    name: "Global Green Heroes T-Shirt",
    description: "100% organic cotton featuring the festival logo",
    price: 25,
    image: "🌍",
    features: ["Sustainable production", "Multiple sizes", "Eco-friendly cotton"],
  },
];

export default function SupportPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 px-6 lg:px-12 bg-gradient-to-b from-primary/10 to-background">
        <div className="max-w-[1200px] mx-auto">
          <div className="mb-16">
            <span className="inline-flex items-center gap-3 text-sm font-mono text-primary mb-6">
              <span className="w-12 h-px bg-accent" />
              Support Our Movement
            </span>
            <h1 className="text-5xl md:text-6xl font-display leading-tight mb-6">
              Be Part of the Change
            </h1>
            <p className="text-xl text-foreground/70 max-w-3xl leading-relaxed">
              The Global Green Heroes Festival is more than an event—it is a growing movement dedicated to environmental awareness, climate action, and sustainable living through art and culture.
            </p>
          </div>

          {/* Mission Statement */}
          <div className="bg-card border border-accent/20 rounded-2xl p-8 lg:p-12 mb-20">
            <p className="text-lg text-foreground/80 leading-relaxed">
              <span className="font-semibold text-primary">Every contribution, every purchase, every donation, and every act of support helps build a greener future for our planet.</span> By supporting this initiative, you are helping empower communities, inspire youth, and amplify global environmental action. Together, we are building a future where creativity, culture, and sustainability work hand in hand.
            </p>
          </div>
        </div>
      </section>

      {/* Donation Section */}
      <section className="py-20 px-6 lg:px-12 bg-background">
        <div className="max-w-[1200px] mx-auto">
          <div className="mb-16">
            <h2 className="text-4xl font-display mb-4">🌿 Make a Donation</h2>
            <p className="text-lg text-foreground/70 max-w-2xl">
              Your donation directly supports environmental education programs, tree planting initiatives, youth climate leadership programs, sustainable art projects, and eco-friendly festival operations.
            </p>
          </div>

          {/* Donation Tiers */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {donationTiers.map((tier) => {
              const Icon = tier.icon;
              return (
                <Card 
                  key={tier.amount}
                  className={`group transition-all duration-300 hover:shadow-lg ${
                    tier.highlighted ? "border-accent lg:scale-105" : ""
                  }`}
                >
                  <CardContent className="p-8">
                    <Icon className="w-8 h-8 text-accent mb-4" />
                    <div className="text-4xl font-display text-primary mb-2">${tier.amount}</div>
                    <h3 className="text-lg font-semibold mb-2">{tier.title}</h3>
                    <p className="text-sm text-foreground/60 mb-6">{tier.description}</p>
                    
                    <div className="space-y-3 mb-8">
                      {(tier.benefits || tier.features || []).map((benefit) => (
                        <div key={benefit} className="flex items-start gap-2">
                          <Check className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-foreground/70">{benefit}</span>
                        </div>
                      ))}
                    </div>

                    <Button 
                      className="w-full bg-primary hover:bg-primary/90 text-white"
                      size="lg"
                    >
                      Donate ${tier.amount}
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Impact Highlight */}
          <div className="bg-primary/5 border border-primary/20 rounded-2xl p-8 lg:p-12 text-center mb-20">
            <h3 className="text-2xl font-display mb-4">Your Impact Matters</h3>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Every contribution, big or small, makes a difference in protecting our planet and inspiring communities worldwide to become Green Heroes.
            </p>
          </div>
        </div>
      </section>

      {/* Shop Section */}
      <section className="py-20 px-6 lg:px-12 bg-card/50">
        <div className="max-w-[1200px] mx-auto">
          <div className="mb-16">
            <h2 className="text-4xl font-display mb-4 flex items-center gap-3">
              <ShoppingBag className="w-8 h-8 text-accent" />
              Festival Shop
            </h2>
            <p className="text-lg text-foreground/70 max-w-2xl">
              Support the movement while spreading the message. All proceeds help fund the Global Green Heroes Festival and its environmental initiatives.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {shopProducts.map((product) => (
              <Card key={product.id} className="overflow-hidden hover:shadow-lg transition-all duration-300">
                <div className="bg-accent/10 aspect-square flex items-center justify-center text-6xl">
                  {product.image}
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
                  <p className="text-sm text-foreground/60 mb-4">{product.description}</p>
                  
                  <div className="space-y-2 mb-6">
                    {product.features.map((feature) => (
                      <div key={feature} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-foreground/70">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between mb-6">
                    <span className="text-2xl font-display text-primary">${product.price}</span>
                  </div>

                  <Button className="w-full bg-accent hover:bg-accent/90 text-primary" size="lg">
                    Add to Cart
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Partner CTA */}
      <section className="py-16 px-6 lg:px-12 bg-gradient-to-r from-primary to-primary/80">
        <div className="max-w-[1000px] mx-auto text-center text-white">
          <h2 className="text-3xl lg:text-4xl font-display mb-6">Support as an Organization</h2>
          <p className="text-lg text-white/90 mb-8">
            Partner with us to amplify environmental impact on a global scale
          </p>
          <Button 
            size="lg"
            className="bg-accent hover:bg-accent/90 text-primary rounded-full font-semibold"
          >
            Become a Partner
          </Button>
        </div>
      </section>
    </main>
  );
}
