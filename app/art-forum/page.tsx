import { Navigation } from "@/components/landing/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Zap, Users, BookOpen, Leaf, Sparkles } from "lucide-react";

const whyArtForGreen = [
  {
    icon: Sparkles,
    title: "Raise Environmental Awareness",
    description: "Creative expression becomes a powerful tool for environmental communication",
  },
  {
    icon: Leaf,
    title: "Inspire Sustainable Lifestyles",
    description: "Art influences behavior and culture around environmental topics",
  },
  {
    icon: Zap,
    title: "Empower Youth to Take Action",
    description: "Young people lead the way toward climate action and solutions",
  },
  {
    icon: Sparkles,
    title: "Encourage Creative Solutions",
    description: "Innovation and creativity unlock new approaches to environmental challenges",
  },
  {
    icon: Users,
    title: "Build a Community of Heroes",
    description: "Artists and activists unite around shared environmental values",
  },
];

const forumActivities = [
  { icon: "🎤", title: "Keynote Talks", description: "On art and environmental responsibility" },
  { icon: "🎨", title: "Art Showcases", description: "Environmental art exhibitions and displays" },
  { icon: "🧠", title: "Panel Discussions", description: "With artists, activists, and innovators" },
  { icon: "🌱", title: "Youth Leadership", description: "Climate leadership conversations" },
  { icon: "🎶", title: "Creative Performances", description: "Promoting environmental awareness" },
  { icon: "🤝", title: "Networking", description: "Between creatives, organizations, and communities" },
];

const youthPrograms = [
  {
    title: "🌿 The Green Heroes Club",
    description: "Youth movement emerging from the Art for Green Initiative Forum",
    activities: [
      "Lead local environmental initiatives",
      "Plant trees and protect green spaces",
      "Promote recycling and waste reduction",
      "Use creativity to raise environmental awareness",
      "Become ambassadors for sustainability",
    ],
  },
  {
    title: "🏫 In-School Program",
    description: "Green Heroes School Initiative",
    activities: [
      "Environmental awareness talks",
      "Creative workshops for environmental storytelling",
      "Tree-planting and sustainability education",
      "Formation of Green Heroes Clubs in schools",
    ],
  },
  {
    title: "🌍 Out-of-School Youth Program",
    description: "District Community Outreach",
    activities: [
      "Environmental awareness sessions",
      "Community dialogue on sustainability",
      "Creative workshops and activities",
      "Community-based Green Heroes Clubs",
    ],
  },
];

export default function ArtForumPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 lg:px-12 bg-gradient-to-b from-primary/20 to-background">
        <div className="max-w-[1200px] mx-auto">
          <div className="mb-16">
            <span className="inline-flex items-center gap-3 text-sm font-mono text-primary mb-6">
              <span className="w-12 h-px bg-accent" />
              Annual Festival Event
            </span>
            <h1 className="text-5xl md:text-6xl font-display leading-tight mb-6">
              Art for Green Initiative Forum
            </h1>
            <p className="text-xl text-foreground/70 max-w-3xl leading-relaxed mb-8">
              Where Creativity Meets Environmental Action
            </p>
            
            <div className="bg-primary/10 border border-primary/20 rounded-2xl p-8">
              <p className="text-lg text-foreground/80 leading-relaxed">
                The Art for Green Initiative Forum is a powerful platform that brings together artists, environmental advocates, youth, innovators, and communities to explore how creativity can drive environmental awareness and sustainable change. The forum is part of the Global Green Heroes Festival ecosystem, serving both as an annual gathering on <span className="font-semibold">June 5 (World Environment Day)</span> and a year-round outreach program engaging young people across communities and schools.
              </p>
            </div>
          </div>

          {/* Countdown to June 5 */}
          <div className="grid md:grid-cols-4 gap-4 text-white mb-16">
            <div className="bg-primary rounded-xl p-6 text-center">
              <div className="text-4xl font-display mb-2">52</div>
              <p className="text-sm text-white/70">Days Until Forum</p>
            </div>
            <div className="bg-primary rounded-xl p-6 text-center">
              <div className="text-4xl font-display mb-2">June</div>
              <p className="text-sm text-white/70">Global Event</p>
            </div>
            <div className="bg-primary rounded-xl p-6 text-center">
              <div className="text-4xl font-display mb-2">5</div>
              <p className="text-sm text-white/70">World Env. Day</p>
            </div>
            <div className="bg-primary rounded-xl p-6 text-center">
              <div className="text-4xl font-display mb-2">10AM</div>
              <p className="text-sm text-white/70">Official Start</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Art for Green */}
      <section className="py-20 px-6 lg:px-12 bg-background">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="text-4xl font-display mb-16">🎨 Why Art for Green?</h2>
          <p className="text-xl text-foreground/70 mb-16 max-w-3xl leading-relaxed">
            Art has the power to inspire emotions, shape culture, and influence behavior. The Art for Green Initiative Forum uses creative expression to address environmental challenges through music, visual arts, storytelling, and innovation.
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyArtForGreen.map((item, i) => {
              const Icon = item.icon;
              return (
                <Card 
                  key={item.title}
                  className="border-foreground/10 hover:border-accent/40 hover:shadow-lg transition-all group cursor-pointer"
                >
                  <CardContent className="p-8">
                    <Icon className="w-8 h-8 text-accent mb-4 group-hover:scale-110 transition-transform" />
                    <h3 className="text-lg font-semibold mb-3">{item.title}</h3>
                    <p className="text-foreground/70">{item.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Annual Forum Event */}
      <section className="py-20 px-6 lg:px-12 bg-card/50">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="text-4xl font-display mb-4">🎉 June 5 – World Environment Day</h2>
          <p className="text-lg text-foreground/70 mb-16 max-w-3xl">
            Each year on June 5, the Art for Green Initiative Forum hosts a special gathering bringing together artists, youth leaders, environmental organizations, and the public. The event marks the official launch of the Global Green Heroes Festival activities for the year.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
            {forumActivities.map((activity) => (
              <div 
                key={activity.title}
                className="bg-background border border-foreground/10 rounded-xl p-8 hover:border-accent/40 transition-all"
              >
                <div className="text-4xl mb-4">{activity.icon}</div>
                <h3 className="text-lg font-semibold mb-2">{activity.title}</h3>
                <p className="text-foreground/70">{activity.description}</p>
              </div>
            ))}
          </div>

          {/* Participation Info */}
          <div className="bg-primary/10 border border-primary/20 rounded-2xl p-8 lg:p-12 text-center">
            <h3 className="text-2xl font-display mb-4">🎟️ Participate in the Forum</h3>
            <p className="text-lg text-foreground/80 mb-8 max-w-2xl mx-auto leading-relaxed">
              The Art for Green Initiative Forum welcomes everyone who believes in the power of creativity to protect the planet. Artists, students, professionals, organizations, and community members are invited to attend.
            </p>
            <Button 
              size="lg"
              className="bg-primary hover:bg-primary/90 text-white rounded-full font-semibold"
            >
              Get Tickets
            </Button>
          </div>
        </div>
      </section>

      {/* Youth Programs */}
      <section className="py-20 px-6 lg:px-12 bg-background">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="text-4xl font-display mb-4">🌱 Year-Round Youth Outreach</h2>
          <p className="text-lg text-foreground/70 mb-16 max-w-3xl leading-relaxed">
            Beyond the annual event, the Art for Green Initiative Forum operates as an ongoing outreach initiative dedicated to engaging young people across Rwanda and beyond. The program focuses on building environmental awareness and leadership among youth both in school and outside the school system.
          </p>

          <div className="space-y-8">
            {youthPrograms.map((program) => (
              <Card key={program.title} className="border-accent/20 overflow-hidden">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-display mb-2">{program.title}</h3>
                  <p className="text-foreground/70 mb-6">{program.description}</p>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    {program.activities.map((activity) => (
                      <div key={activity} className="flex items-start gap-3">
                        <span className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                        <span className="text-foreground/70">{activity}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 lg:px-12 bg-primary text-white">
        <div className="max-w-[1000px] mx-auto text-center">
          <h2 className="text-4xl font-display mb-6">Ready to Join the Movement?</h2>
          <p className="text-xl text-white/90 mb-8">
            Whether you are an artist, youth leader, student, or organization, your creativity can inspire environmental change.
          </p>
          <Button 
            size="lg"
            className="bg-accent hover:bg-accent/90 text-primary rounded-full font-semibold"
          >
            Join Today
          </Button>
        </div>
      </section>
    </main>
  );
}
