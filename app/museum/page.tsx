import { Navigation } from "@/components/landing/navigation";
import { FooterSection } from "@/components/landing/footer-section";
import { Button } from "@/components/ui/button";





export default function MuseumPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Navigation />
      
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-white">
            Global Green Heroes Museum
          </h1>
          <p className="text-xl text-white/70 mb-12">
            A living archive of environmental action. Welcome to the digital gallery that preserves and showcases the moments, people, and initiatives that are shaping a greener future.
          </p>
          
          <div className="border border-white/20 rounded-lg p-8">
            <h2 className="text-2xl font-bold mb-4 text-white">What the Museum Represents</h2>
            <p className="text-white/70">
              The Global Green Heroes Museum documents and celebrates environmental initiatives, festival highlights, youth programs, artistic expressions, and stories of individuals making an impact.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-8 text-white">Gallery</h2>
          <p className="text-white/70 mb-12">
            Browse our collection of photos and videos from environmental initiatives and festival events.
          </p>

          <div className="grid md:grid-cols-3 gap-4">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="aspect-square bg-white/5 rounded-lg border border-white/20 hover:border-white/40 transition-all cursor-pointer flex items-center justify-center"
              >
                <p className="text-white/40">Image {i + 1}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-white">Timeline of the Movement</h2>
          
          <div className="space-y-6">
            <div className="border border-white/20 rounded-lg p-6">
              <div className="text-2xl font-bold mb-4 text-white">2026</div>
              <ul className="space-y-3 text-white/70">
                <li>Launch of Art for Green Initiative Forum</li>
                <li>Introduction of #AmGreenAtHome campaign</li>
                <li>First Green Heroes Clubs created</li>
                <li>First Global Green Heroes Festival</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6 text-white">Contribute to the Museum</h2>
          <p className="text-white/70 mb-8">
            Have photos or videos from activities connected to the festival? Share your story with our global community.
          </p>
          <Button className="bg-white text-black hover:bg-white/90">
            Submit to the Museum
          </Button>
        </div>
      </section>

      <FooterSection />
    </main>
  );
}
