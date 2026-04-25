import { Navigation } from "@/components/landing/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { FooterSection } from "@/components/landing/footer-section";
import Image from "next/image";
import Link from "next/link";

const steps = [
  {
    number: 1,
    title: "Show Your Green Action",
    description: "Record a short video or take photos showing how you practice sustainability at home.",
    examples: ["Home garden", "Planting trees", "Recycling or upcycling", "Water conservation", "Solar energy use", "Urban farming", "Any eco-friendly habit"],
  },
  {
    number: 2,
    title: "Post on Social Media",
    description: "Upload your video or photos and include the hashtag #AmGreenAtHome",
    examples: ["Instagram", "TikTok", "Facebook", "X (Twitter)"],
  },
  {
    number: 3,
    title: "Challenge Someone Else",
    description: "Tag or challenge another friend, artist, creator, or neighbor to share their green action at home.",
    examples: ["Create a chain reaction", "Build community impact", "Inspire others locally"],
  },
];

const impactStats = [
  { label: "Homes participating", value: "1,200" },
  { label: "Trees planted", value: "3,850" },
  { label: "Recycling projects", value: "940" },
  { label: "Countries participating", value: "18" },
];



export default function GreenAtHomePage() {
  return (
    <main className="min-h-screen bg-white">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 lg:px-12 bg-white">
        <div className="max-w-[1200px] mx-auto text-black">
          <div className="mb-16">
            <span className="inline-flex items-center gap-3 text-sm font-mono text-accent mb-6">
              <span className="w-12 h-px bg-white" />
              Community Campaign
            </span>
            <h1 className="text-5xl md:text-6xl font-display leading-tight mb-6">
              #AmGreenAtHome
            </h1>
            <p className="text-xl text-white/90 max-w-3xl leading-relaxed mb-8">
              Environmental change does not only happen in big conferences or global summits. It begins in our kitchens, gardens, balconies, rooftops, and backyards.
            </p>
            
            <div className="bg-white border border-black/20 rounded-xl p-6 backdrop-blur-sm">
              <p className="text-lg font-semibold mb-2">The Challenge</p>
              <p className="text-black/90">
                <span className="font-semibold">The planet does not need a few people doing sustainability perfectly. It needs millions of people doing it imperfectly but consistently.</span> Start where you are. Start with what you have. Start at home.
              </p>
            </div>
          </div>

          {/* Image Section */}
          <div className="bg-black/10 backdrop-blur-sm rounded-2xl overflow-hidden border border-black/20">
            <div className="relative w-full h-96">
              <Image
                src="/other images/deep forest.jpg"
                alt="Green at Home Campaign"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/40" />
            </div>
          </div>
        </div>
      </section>

      {/* How to Participate */}
      <section className="py-20 px-6 lg:px-12 bg-white">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="text-4xl font-display mb-16">Participating is Simple</h2>
          
          <div className="grid md:grid-cols-3 gap-8 mb-20">
            {steps.map((step) => (
              <div key={step.number} className="group">
                <div className="text-6xl font-display text-accent/30 mb-4">0{step.number}</div>
                <h3 className="text-2xl font-display mb-3 text-foreground">{step.title}</h3>
                <p className="text-foreground/70 mb-6 leading-relaxed">{step.description}</p>
                
                <div className="space-y-2">
                  {step.examples.map((example) => (
                    <div key={example} className="text-sm text-foreground/60 flex items-start gap-2">
                      <span className="text-accent">•</span>
                      <span>{example}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Why It Matters */}
          <div className="bg-white border border-primary/20 rounded-2xl p-8 lg:p-12 mb-20">
            <h3 className="text-3xl font-display mb-8">Why This Matters</h3>
            <p className="text-lg text-foreground/80 leading-relaxed mb-6">
              Small actions at home can lead to big global impact. The #AmGreenAtHome movement encourages communities to:
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                "Grow their own food",
                "Reduce waste",
                "Protect biodiversity",
                "Inspire others",
                "Build sustainable habits",
                "Create lasting change",
              ].map((reason) => (
                <div key={reason} className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-accent rounded-full" />
                  <span className="text-foreground/70">{reason}</span>
                </div>
              ))}
            </div>
            <p className="text-lg text-foreground/80 mt-8 font-semibold">
              When thousands of homes act together, the impact becomes powerful.
            </p>
          </div>
        </div>
      </section>

      {/* Impact Counter */}
      <section className="py-20 px-6 lg:px-12 bg-white">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="text-4xl font-display mb-16">Movement Impact</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {impactStats.map((stat) => (
              <Card key={stat.label} className="border-accent/20 hover:border-accent/40 transition-all">
                <CardContent className="p-8 text-center">
                  <div className="text-4xl font-display text-primary mb-2">{stat.value}</div>
                  <p className="text-sm text-foreground/60">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>



      {/* CTA Section */}
      <section className="py-20 px-6 lg:px-12 bg-white">
        <div className="max-w-[1000px] mx-auto text-center text-black">
          <h2 className="text-4xl font-display mb-6">Ready to Share Your Green Action?</h2>
          <p className="text-xl text-black/70 mb-8">
            Post your video or photos with #AmGreenAtHome and inspire others to become Green Heroes.
          </p>
          <Link href="/support">
            <Button 
              size="lg"
              className="bg-accent hover:bg-accent/90 text-white rounded-full font-semibold"
            >
              Share Your Story
            </Button>
          </Link>
        </div>
      </section>

      <FooterSection />
    </main>
  );
}
