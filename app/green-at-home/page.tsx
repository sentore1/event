import { Navigation } from "@/components/landing/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PlayCircle, MapPin, Share2, Users } from "lucide-react";

const steps = [
  {
    number: 1,
    title: "Show Your Green Action",
    description: "Record a short video or take photos showing how you practice sustainability at home.",
    examples: ["🌱 Home garden", "🌳 Planting trees", "♻️ Recycling or upcycling", "💧 Water conservation", "🌞 Solar energy use", "🍅 Urban farming", "🌍 Any eco-friendly habit"],
  },
  {
    number: 2,
    title: "Post on Social Media",
    description: "Upload your video or photos and include the hashtag #AmGreenAtHome",
    examples: ["📱 Instagram", "📱 TikTok", "📱 Facebook", "📱 X (Twitter)"],
  },
  {
    number: 3,
    title: "Challenge Someone Else",
    description: "Tag or challenge another friend, artist, creator, or neighbor to share their green action at home.",
    examples: ["Create a chain reaction", "Build community impact", "Inspire others locally"],
  },
];

const impactStats = [
  { label: "Homes participating", value: "1,200", icon: "🏠" },
  { label: "Trees planted", value: "3,850", icon: "🌳" },
  { label: "Recycling projects", value: "940", icon: "♻️" },
  { label: "Countries participating", value: "18", icon: "🌍" },
];

const featuredHomes = [
  {
    name: "Ben",
    location: "Kigali, Rwanda",
    caption: "My small backyard garden grows vegetables for my family and helps reduce food waste.",
  },
  {
    name: "Maria",
    location: "Nairobi, Kenya",
    caption: "Started composting at home and reduced our waste by 60% in just three months.",
  },
  {
    name: "Alex",
    location: "Kampala, Uganda",
    caption: "Built a rainwater harvesting system to support sustainable water use.",
  },
];

export default function GreenAtHomePage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 lg:px-12 bg-gradient-to-b from-primary to-primary/90">
        <div className="max-w-[1200px] mx-auto text-white">
          <div className="mb-16">
            <span className="inline-flex items-center gap-3 text-sm font-mono text-accent mb-6">
              <span className="w-12 h-px bg-accent" />
              Community Campaign
            </span>
            <h1 className="text-5xl md:text-6xl font-display leading-tight mb-6">
              #AmGreenAtHome
            </h1>
            <p className="text-xl text-white/90 max-w-3xl leading-relaxed mb-8">
              Environmental change does not only happen in big conferences or global summits. It begins in our kitchens, gardens, balconies, rooftops, and backyards.
            </p>
            
            <div className="bg-white/10 border border-white/20 rounded-xl p-6 backdrop-blur-sm">
              <p className="text-lg font-semibold mb-2">💡 The Challenge</p>
              <p className="text-white/90">
                <span className="font-semibold">The planet does not need a few people doing sustainability perfectly. It needs millions of people doing it imperfectly but consistently.</span> Start where you are. Start with what you have. Start at home.
              </p>
            </div>
          </div>

          {/* Video Section */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 lg:p-12 border border-white/20">
            <div className="flex items-center justify-center h-64 bg-white/5 rounded-xl cursor-pointer group hover:bg-white/10 transition-all">
              <div className="text-center">
                <PlayCircle className="w-16 h-16 text-accent mx-auto mb-4 group-hover:scale-110 transition-transform" />
                <p className="text-white/80">Play Tutorial Video</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How to Participate */}
      <section className="py-20 px-6 lg:px-12 bg-background">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="text-4xl font-display mb-16">✨ Participating is Simple</h2>
          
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
          <div className="bg-primary/10 border border-primary/20 rounded-2xl p-8 lg:p-12 mb-20">
            <h3 className="text-3xl font-display mb-8">🌱 Why This Matters</h3>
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
      <section className="py-20 px-6 lg:px-12 bg-card/50">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="text-4xl font-display mb-16">📊 Movement Impact</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {impactStats.map((stat) => (
              <Card key={stat.label} className="border-accent/20 hover:border-accent/40 transition-all">
                <CardContent className="p-8 text-center">
                  <div className="text-5xl mb-4">{stat.icon}</div>
                  <div className="text-4xl font-display text-primary mb-2">{stat.value}</div>
                  <p className="text-sm text-foreground/60">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Map placeholder */}
          <div className="bg-primary/5 border border-primary/20 rounded-2xl p-12 text-center mb-20">
            <MapPin className="w-8 h-8 text-accent mx-auto mb-4" />
            <h3 className="text-2xl font-display mb-4">Interactive World Map</h3>
            <p className="text-foreground/70 mb-6">
              Live map showing where #AmGreenAtHome participants are joining from
            </p>
            <div className="h-96 bg-foreground/5 rounded-xl flex items-center justify-center">
              <p className="text-foreground/50">Map visualization would appear here</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Green Homes */}
      <section className="py-20 px-6 lg:px-12 bg-background">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="text-4xl font-display mb-16">🏆 Featured Green Homes</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {featuredHomes.map((home) => (
              <Card key={home.name} className="overflow-hidden hover:shadow-lg transition-all">
                <div className="bg-accent/10 aspect-video flex items-center justify-center text-6xl">
                  🏠
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Users className="w-4 h-4 text-accent" />
                    <span className="font-semibold text-primary">{home.name}</span>
                  </div>
                  <div className="flex items-center gap-2 mb-4">
                    <MapPin className="w-4 h-4 text-foreground/50" />
                    <span className="text-sm text-foreground/60">{home.location}</span>
                  </div>
                  <p className="text-foreground/70 leading-relaxed mb-4">"{home.caption}"</p>
                  <Button 
                    variant="outline" 
                    className="w-full border-accent text-accent hover:bg-accent/10"
                  >
                    <Share2 className="w-4 h-4 mr-2" />
                    Share Story
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 lg:px-12 bg-primary">
        <div className="max-w-[1000px] mx-auto text-center text-white">
          <h2 className="text-4xl font-display mb-6">Ready to Share Your Green Action?</h2>
          <p className="text-xl text-white/90 mb-8">
            Post your video or photos with #AmGreenAtHome and inspire others to become Green Heroes.
          </p>
          <Button 
            size="lg"
            className="bg-accent hover:bg-accent/90 text-primary rounded-full font-semibold"
          >
            Share Your Story
          </Button>
        </div>
      </section>
    </main>
  );
}
