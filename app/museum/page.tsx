import { Navigation } from "@/components/landing/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Grid3X3, Filter, Upload, Calendar, MapPin } from "lucide-react";

const galleryCategories = [
  "Festival Events",
  "Art for Green Forum",
  "Community Activities",
  "Green Heroes Clubs",
  "Partnerships",
  "Environmental Art",
];

const heroFeatures = [
  { icon: Grid3X3, title: "Interactive Gallery", description: "Clickable images that open full-screen with descriptions" },
  { icon: Filter, title: "Filter System", description: "Filter by year, activity type, or location" },
  { icon: Calendar, title: "Interactive Timeline", description: "Scrollable timeline showing key milestones" },
  { icon: Upload, title: "Community Submissions", description: "Share your photos and videos with our movement" },
];

export default function MuseumPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 lg:px-12 bg-gradient-to-b from-primary/15 to-background">
        <div className="max-w-[1200px] mx-auto">
          <div className="mb-16">
            <span className="inline-flex items-center gap-3 text-sm font-mono text-primary mb-6">
              <span className="w-12 h-px bg-accent" />
              Digital Archive
            </span>
            <h1 className="text-5xl md:text-6xl font-display leading-tight mb-6">
              Global Green Heroes Museum
            </h1>
            <p className="text-xl text-foreground/70 max-w-3xl leading-relaxed">
              A living archive of environmental action. Welcome to the digital gallery that preserves and showcases the moments, people, and initiatives that are shaping a greener future through creativity, community action, and environmental leadership.
            </p>
          </div>

          {/* What the Museum Represents */}
          <div className="bg-primary/10 border border-primary/20 rounded-2xl p-8 lg:p-12">
            <h2 className="text-2xl font-display mb-6">🌿 What the Museum Represents</h2>
            <p className="text-foreground/80 mb-6 leading-relaxed">
              The Global Green Heroes Museum is designed to document and celebrate environmental initiatives, festival highlights, youth programs, artistic expressions, and stories of individuals making an impact.
            </p>
            <p className="text-foreground/70 font-semibold">
              It serves as a visual memory of the movement, inspiring future generations to continue the mission.
            </p>
          </div>
        </div>
      </section>

      {/* Museum Features */}
      <section className="py-20 px-6 lg:px-12 bg-card/50">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="text-4xl font-display mb-16">✨ Museum Features</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {heroFeatures.map((feature) => {
              const Icon = feature.icon;
              return (
                <Card key={feature.title} className="border-foreground/10 hover:border-accent/40 transition-all">
                  <CardContent className="p-8">
                    <Icon className="w-8 h-8 text-accent mb-4" />
                    <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                    <p className="text-foreground/70">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Gallery Categories */}
      <section className="py-20 px-6 lg:px-12 bg-background">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="text-4xl font-display mb-4">📸 Gallery Categories</h2>
          <p className="text-lg text-foreground/70 mb-12 max-w-2xl">
            Browse our collection of photos and videos organized by activity type and festival components.
          </p>

          <div className="flex flex-wrap gap-4 mb-16">
            {galleryCategories.map((category) => (
              <Button
                key={category}
                variant="outline"
                className="border-foreground/20 text-foreground hover:border-accent hover:text-accent"
              >
                {category}
              </Button>
            ))}
          </div>

          {/* Gallery Grid Placeholder */}
          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="aspect-square bg-foreground/5 rounded-lg border border-foreground/10 hover:border-accent/40 hover:shadow-lg transition-all cursor-pointer flex items-center justify-center group"
              >
                <div className="text-center">
                  <Grid3X3 className="w-8 h-8 text-foreground/30 mx-auto mb-2 group-hover:text-accent transition-colors" />
                  <p className="text-sm text-foreground/40">Image {i + 1}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 px-6 lg:px-12 bg-primary/5">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="text-4xl font-display mb-16">🌍 Timeline of the Movement</h2>
          
          <div className="space-y-8">
            {[
              { year: "2026", events: ["Launch of Art for Green Initiative Forum", "Introduction of #AmGreenAtHome campaign", "First Green Heroes Clubs created", "First Global Green Heroes Festival"] },
            ].map((timeline) => (
              <div key={timeline.year} className="flex gap-8">
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-accent text-primary flex items-center justify-center font-display font-bold text-lg">
                    {timeline.year}
                  </div>
                  <div className="w-1 h-32 bg-accent/30 mt-4" />
                </div>
                <div className="flex-1 pt-4">
                  <div className="space-y-4">
                    {timeline.events.map((event) => (
                      <div key={event} className="bg-background border border-foreground/10 rounded-lg p-6">
                        <p className="text-foreground/80">{event}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Green Heroes */}
      <section className="py-20 px-6 lg:px-12 bg-background">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="text-4xl font-display mb-16">🏆 Featured Green Heroes</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {[
              { name: "Green Heroes Club – Kigali", description: "Students from a local school launched a Green Heroes Club focused on tree planting, recycling education, and environmental awareness activities. Through their efforts, hundreds of trees have been planted and environmental awareness has grown across the school community." },
              { name: "Community Environmental Initiative", description: "A grassroots movement bringing together local communities to protect biodiversity, reduce waste, and create sustainable spaces. Their impact has reached thousands of families and inspired dozens of similar initiatives." },
            ].map((hero) => (
              <Card key={hero.name} className="border-accent/20 hover:border-accent/40 transition-all">
                <CardContent className="p-8">
                  <h3 className="text-xl font-display text-primary mb-4">{hero.name}</h3>
                  <p className="text-foreground/70 leading-relaxed">{hero.description}</p>
                  <Button className="mt-6 bg-primary hover:bg-primary/90 text-white w-full">
                    View Story
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Submit Content CTA */}
      <section className="py-20 px-6 lg:px-12 bg-gradient-to-r from-primary to-primary/80 text-white">
        <div className="max-w-[1000px] mx-auto text-center">
          <h2 className="text-4xl font-display mb-6">🌱 Contribute to the Museum</h2>
          <p className="text-xl text-white/90 mb-8">
            Have photos or videos from activities connected to the festival? Share your story with our global community.
          </p>
          <Button 
            size="lg"
            className="bg-accent hover:bg-accent/90 text-primary rounded-full font-semibold"
          >
            <Upload className="w-5 h-5 mr-2" />
            Submit to the Museum
          </Button>
        </div>
      </section>
    </main>
  );
}
