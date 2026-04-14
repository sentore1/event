import { Navigation } from "@/components/landing/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Trophy, Star, Film, Music, Palette, Leaf } from "lucide-react";

const awardCategories = [
  {
    icon: Film,
    title: "🎬 Film & Storytelling Awards",
    description: "Recognizing filmmakers and storytellers using cinema to highlight environmental issues",
    awards: [
      "Best Environmental Feature Film",
      "Best Environmental Short Film",
      "Best Climate Documentary",
      "Best Youth Environmental Film",
      "Best Environmental Storytelling",
      "Audience Choice Film Award",
    ],
  },
  {
    icon: Music,
    title: "🎵 Music Awards",
    description: "Music is powerful for mobilizing people around environmental causes",
    awards: [
      "Green Anthem of the Year",
      "Best Environmental Music Video",
      "Green Artist of the Year",
      "Best Eco-Inspired Composition",
      "Green Collaboration Award",
    ],
  },
  {
    icon: Palette,
    title: "👗 Sustainable Fashion Awards",
    description: "Highlighting designers using sustainable materials and ethical production",
    awards: [
      "Best Sustainable Fashion Designer",
      "Best Recycled Fashion Design",
      "Green Fashion Innovation Award",
      "Best Eco Fashion Collection",
      "Youth Sustainable Fashion Award",
    ],
  },
  {
    icon: Palette,
    title: "🎨 Visual Arts Awards",
    description: "Celebrating artists who use visual arts to communicate environmental messages",
    awards: [
      "Best Environmental Artwork",
      "Best Recycled Art Project",
      "Best Environmental Photography",
      "Best Environmental Mural",
      "Green Digital Art Award",
    ],
  },
  {
    icon: Leaf,
    title: "🌱 Community & Impact Awards",
    description: "Honoring real-world environmental action and leadership",
    awards: [
      "Green Heroes Community Award",
      "Green School of the Year",
      "Youth Green Hero Award",
      "Green Innovation Award",
      "Lifetime Environmental Impact Award",
    ],
  },
  {
    icon: Star,
    title: "🌍 Festival Special Awards",
    description: "Unique awards recognizing exceptional environmental leadership",
    awards: [
      "Global Green Hero Award",
      "Art for Green Impact Award",
      "Planet Protector Award",
    ],
  },
];

const selectionProcess = [
  { step: "1", title: "Public Nominations", description: "Anyone can nominate deserving candidates" },
  { step: "2", title: "Festival Committee Review", description: "Initial screening and verification" },
  { step: "3", title: "Shortlist Announcement", description: "Public announcement of finalists" },
  { step: "4", title: "Final Jury Selection", description: "Expert judges choose winners" },
  { step: "5", title: "Audience Voting", description: "Public votes on selected categories" },
];

export default function AwardsPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 lg:px-12 bg-gradient-to-b from-accent/20 to-background">
        <div className="max-w-[1200px] mx-auto">
          <div className="mb-16">
            <span className="inline-flex items-center gap-3 text-sm font-mono text-primary mb-6">
              <span className="w-12 h-px bg-accent" />
              Recognition & Celebration
            </span>
            <h1 className="text-5xl md:text-6xl font-display leading-tight mb-6">
              Global Green Heroes Awards
            </h1>
            <p className="text-xl text-foreground/70 max-w-3xl leading-relaxed mb-8">
              Honoring outstanding individuals, organizations, and creative works that use art, culture, innovation, and storytelling to promote environmental protection and sustainable living.
            </p>
            
            <div className="bg-accent/10 border border-accent/30 rounded-2xl p-8">
              <p className="text-lg text-foreground/80 font-semibold">
                These awards celebrate one powerful idea: <span className="text-accent">Creativity can change the planet.</span>
              </p>
            </div>
          </div>

          {/* Key Stats */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <Card className="border-accent/20">
              <CardContent className="p-8 text-center">
                <Trophy className="w-8 h-8 text-accent mx-auto mb-4" />
                <div className="text-3xl font-display text-primary mb-2">35+</div>
                <p className="text-foreground/60">Award Categories</p>
              </CardContent>
            </Card>
            <Card className="border-accent/20">
              <CardContent className="p-8 text-center">
                <Star className="w-8 h-8 text-accent mx-auto mb-4" />
                <div className="text-3xl font-display text-primary mb-2">Global</div>
                <p className="text-foreground/60">International Recognition</p>
              </CardContent>
            </Card>
            <Card className="border-accent/20">
              <CardContent className="p-8 text-center">
                <Film className="w-8 h-8 text-accent mx-auto mb-4" />
                <div className="text-3xl font-display text-primary mb-2">Inspiring</div>
                <p className="text-foreground/60">Next Generation Leaders</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Awards Matter */}
      <section className="py-20 px-6 lg:px-12 bg-primary/5">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="text-4xl font-display mb-16">🌍 Why These Awards Matter</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
            {[
              { icon: "🌱", text: "Amplify environmental voices" },
              { icon: "🎨", text: "Celebrate creative climate action" },
              { icon: "🌍", text: "Inspire global participation" },
              { icon: "💡", text: "Support sustainable innovation" },
              { icon: "🤝", text: "Build a community of Green Heroes" },
            ].map((item) => (
              <div key={item.text} className="text-center">
                <div className="text-4xl mb-4">{item.icon}</div>
                <p className="text-foreground/70 font-semibold">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Selection Process */}
      <section className="py-20 px-6 lg:px-12 bg-background">
        <div className="max-w-[1200px] mx-auto mb-24">
          <h2 className="text-4xl font-display mb-16">🏆 Selection Process</h2>
          
          <div className="flex flex-col md:flex-row items-center gap-6 overflow-x-auto pb-6">
            {selectionProcess.map((item, i) => (
              <div key={item.step} className="flex items-center gap-4 flex-shrink-0">
                <div className="bg-accent text-primary rounded-full w-12 h-12 flex items-center justify-center font-display font-bold">
                  {item.step}
                </div>
                <div>
                  <p className="font-semibold text-foreground">{item.title}</p>
                  <p className="text-sm text-foreground/60">{item.description}</p>
                </div>
                {i < selectionProcess.length - 1 && (
                  <span className="text-accent text-3xl ml-4 hidden md:inline">→</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Award Categories */}
      <section className="py-20 px-6 lg:px-12 bg-card/50">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="text-4xl font-display mb-4">🌟 Award Categories</h2>
          <p className="text-lg text-foreground/70 mb-16 max-w-3xl">
            Our comprehensive awards program recognizes excellence across film, music, fashion, visual arts, and community impact.
          </p>

          <div className="space-y-8">
            {awardCategories.map((category) => {
              const Icon = category.icon;
              return (
                <Card key={category.title} className="border-foreground/10 hover:border-accent/40 transition-all overflow-hidden">
                  <CardContent className="p-8">
                    <div className="flex items-start gap-4 mb-6">
                      <Icon className="w-8 h-8 text-accent flex-shrink-0" />
                      <div className="flex-1">
                        <h3 className="text-2xl font-display mb-2">{category.title}</h3>
                        <p className="text-foreground/70">{category.description}</p>
                      </div>
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-3 pl-12">
                      {category.awards.map((award) => (
                        <div key={award} className="flex items-start gap-2">
                          <span className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                          <span className="text-foreground/70">{award}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <p className="text-sm text-foreground/50 text-center mt-8 italic">
            * This award list can be amended based on festival developments
          </p>
        </div>
      </section>

      {/* Eligibility */}
      <section className="py-20 px-6 lg:px-12 bg-background">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="text-4xl font-display mb-16">✨ Who Can Be Nominated?</h2>
          
          <div className="grid md:grid-cols-2 gap-6 mb-20">
            {[
              "Artists",
              "Filmmakers",
              "Musicians",
              "Designers",
              "Schools",
              "Communities",
              "Organizations",
              "Youth leaders",
            ].map((category) => (
              <div 
                key={category}
                className="bg-primary/10 border border-primary/20 rounded-xl p-6 flex items-center gap-4"
              >
                <span className="text-3xl">✓</span>
                <span className="text-lg font-semibold text-foreground">{category}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 lg:px-12 bg-gradient-to-r from-primary to-primary/80 text-white">
        <div className="max-w-[1000px] mx-auto text-center">
          <h2 className="text-4xl font-display mb-6">🌟 Join The Movement</h2>
          <p className="text-xl text-white/90 mb-8">
            Be part of a global celebration of creativity and environmental action. Whether you are an artist, innovator, student, or organization, your work can inspire change.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button 
              size="lg"
              className="bg-accent hover:bg-accent/90 text-primary rounded-full font-semibold"
            >
              Nominate Someone
            </Button>
            <Button 
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white/10 rounded-full font-semibold"
            >
              Learn More
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
