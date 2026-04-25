import { Navigation } from "@/components/landing/navigation";
import { FooterSection } from "@/components/landing/footer-section";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

const whyArtForGreen = [
  {
    title: "Raise Environmental Awareness",
    description: "Creative expression becomes a powerful tool for environmental communication",
  },
  {
    title: "Inspire Sustainable Lifestyles",
    description: "Art influences behavior and culture around environmental topics",
  },
  {
    title: "Empower Youth to Take Action",
    description: "Young people lead the way toward climate action and solutions",
  },
  {
    title: "Encourage Creative Solutions",
    description: "Innovation and creativity unlock new approaches to environmental challenges",
  },
  {
    title: "Build a Community of Heroes",
    description: "Artists and activists unite around shared environmental values",
  },
];

const forumActivities = [
  { title: "Keynote Talks", description: "On art and environmental responsibility" },
  { title: "Art Showcases", description: "Environmental art exhibitions and displays" },
  { title: "Panel Discussions", description: "With artists, activists, and innovators" },
  { title: "Youth Leadership", description: "Climate leadership conversations" },
  { title: "Creative Performances", description: "Promoting environmental awareness" },
  { title: "Networking", description: "Between creatives, organizations, and communities" },
];

const youthPrograms = [
  {
    title: "The Green Heroes Club",
    description: "Youth movement emerging from the Art for Green Initiative Forum",
  },
  {
    title: "In-School Program",
    description: "Green Heroes School Initiative",
  },
  {
    title: "Out-of-School Youth Program",
    description: "District Community Outreach",
  },
];

export default function ArtForumPage() {
  return (
    <main className="min-h-screen bg-white text-black">
      <Navigation />
      
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-black">
            Art for Green Initiative Forum
          </h1>
          <p className="text-xl text-black/70 mb-12">
            Where Creativity Meets Environmental Action
          </p>
          
          <div className="border border-black/20 rounded-lg p-8 mb-12">
            <p className="text-black/80 leading-relaxed">
              The Art for Green Initiative Forum brings together artists, environmental advocates, youth, innovators, and communities to explore how creativity can drive environmental awareness and sustainable change.
            </p>
          </div>

          <div className="relative w-full h-96 rounded-2xl overflow-hidden mb-12">
            <Image
              src="/other images/section image.jpeg"
              alt="Art for Green Initiative"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-8 text-black">Why Art for Green?</h2>
          <p className="text-black/70 mb-12">
            Art has the power to inspire emotions, shape culture, and influence behavior.
          </p>
          
          <div className="grid md:grid-cols-2 gap-4">
            {whyArtForGreen.map((item) => (
              <div key={item.title} className="border border-black/20 rounded-lg p-6 hover:border-black/40 transition-colors">
                <h3 className="text-lg font-semibold mb-2 text-black">{item.title}</h3>
                <p className="text-black/60 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-4 text-black">June 5 – World Environment Day</h2>
          <p className="text-black/70 mb-12">
            Each year on June 5, the Art for Green Initiative Forum hosts a special gathering bringing together artists, youth leaders, environmental organizations, and the public.
          </p>

          <div className="grid md:grid-cols-2 gap-4 mb-12">
            {forumActivities.map((activity) => (
              <div key={activity.title} className="border border-black/20 rounded-lg p-6">
                <h3 className="text-lg font-semibold mb-2 text-black">{activity.title}</h3>
                <p className="text-black/60 text-sm">{activity.description}</p>
              </div>
            ))}
          </div>

          <div className="border border-black/20 rounded-lg p-8 text-center">
            <h3 className="text-2xl font-bold mb-4 text-black">Participate in the Forum</h3>
            <p className="text-black/70 mb-6">
              The Art for Green Initiative Forum welcomes everyone who believes in the power of creativity to protect the planet.
            </p>
            <Link href="/support">
              <Button className="bg-black text-white hover:bg-black/90">
                Get Tickets
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-4 text-black">Year-Round Youth Outreach</h2>
          <p className="text-black/70 mb-12">
            Beyond the annual event, the Art for Green Initiative Forum operates as an ongoing outreach initiative dedicated to engaging young people.
          </p>

          <div className="relative w-full h-80 rounded-2xl overflow-hidden mb-12">
            <Image
              src="/other images/forest imagess.jpg"
              alt="Youth Outreach Program"
              fill
              className="object-cover"
            />
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            {youthPrograms.map((program) => (
              <div key={program.title} className="border border-black/20 rounded-lg p-6">
                <h3 className="text-lg font-semibold mb-2 text-black">{program.title}</h3>
                <p className="text-black/60 text-sm">{program.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6 text-black">Ready to Join the Movement?</h2>
          <p className="text-black/70 mb-8">
            Whether you are an artist, youth leader, student, or organization, your creativity can inspire environmental change.
          </p>
          <Link href="/support">
            <Button className="bg-black text-white hover:bg-black/90">
              Join Today
            </Button>
          </Link>
        </div>
      </section>

      <FooterSection />
    </main>
  );
}
