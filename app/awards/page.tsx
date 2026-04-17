import { Navigation } from "@/components/landing/navigation";
import { FooterSection } from "@/components/landing/footer-section";
import { Button } from "@/components/ui/button";

const awardCategories = [
  {
    title: "Film & Storytelling Awards",
    description: "Recognizing filmmakers and storytellers using cinema to highlight environmental issues",
  },
  {
    title: "Music Awards",
    description: "Music is powerful for mobilizing people around environmental causes",
  },
  {
    title: "Sustainable Fashion Awards",
    description: "Highlighting designers using sustainable materials and ethical production",
  },
  {
    title: "Visual Arts Awards",
    description: "Celebrating artists who use visual arts to communicate environmental messages",
  },
  {
    title: "Community & Impact Awards",
    description: "Honoring real-world environmental action and leadership",
  },
  {
    title: "Festival Special Awards",
    description: "Unique awards recognizing exceptional environmental leadership",
  },
];



export default function AwardsPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Navigation />
      
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-white">
            Global Green Heroes Awards
          </h1>
          <p className="text-xl text-white/70 mb-12">
            Honoring outstanding individuals, organizations, and creative works that use art, culture, innovation, and storytelling to promote environmental protection and sustainable living.
          </p>
          
          <div className="border border-white/20 rounded-lg p-8">
            <p className="text-white/80">
              These awards celebrate one powerful idea: Creativity can change the planet.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-8 text-white">Award Categories</h2>
          <p className="text-white/70 mb-12">
            Our comprehensive awards program recognizes excellence across film, music, fashion, visual arts, and community impact.
          </p>

          <div className="grid md:grid-cols-2 gap-4">
            {awardCategories.map((category) => (
              <div key={category.title} className="border border-white/20 rounded-lg p-6 hover:border-white/40 transition-colors">
                <h3 className="text-lg font-semibold mb-2 text-white">{category.title}</h3>
                <p className="text-white/60 text-sm">{category.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6 text-white">Join The Movement</h2>
          <p className="text-white/70 mb-8">
            Be part of a global celebration of creativity and environmental action.
          </p>
          <Button className="bg-white text-black hover:bg-white/90">
            Nominate Someone
          </Button>
        </div>
      </section>

      <FooterSection />
    </main>
  );
}
