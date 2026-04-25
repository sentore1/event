import { Navigation } from "@/components/landing/navigation";
import { FooterSection } from "@/components/landing/footer-section";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

const galleryImages = [
  "/other images/planting tree.jpeg",
  "/other images/woman planting a tree.jpeg",
  "/other images/man planting tree.jpeg",
  "/other images/trees with community.jpeg",
  "/other images/women with trees.jpeg",
  "/other images/woman having a tree.jpeg",
];





export default function MuseumPage() {
  return (
    <main className="min-h-screen bg-white text-black">
      <Navigation />
      
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-black">
            Global Green Heroes Museum
          </h1>
          <p className="text-xl text-black/70 mb-12">
            A living archive of environmental action. Welcome to the digital gallery that preserves and showcases the moments, people, and initiatives that are shaping a greener future.
          </p>
          
          <div className="border border-black/20 rounded-lg p-8">
            <h2 className="text-2xl font-bold mb-4 text-black">What the Museum Represents</h2>
            <p className="text-black/70">
              The Global Green Heroes Museum documents and celebrates environmental initiatives, festival highlights, youth programs, artistic expressions, and stories of individuals making an impact.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-8 text-black">Gallery</h2>
          <p className="text-black/70 mb-12">
            Browse our collection of photos and videos from environmental initiatives and festival events.
          </p>

          <div className="grid md:grid-cols-3 gap-4">
            {galleryImages.map((image, i) => (
              <div
                key={i}
                className="aspect-square bg-black/5 rounded-lg border border-black/20 hover:border-black/40 transition-all cursor-pointer overflow-hidden relative"
              >
                <Image
                  src={image}
                  alt={`Gallery image ${i + 1}`}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-black">Timeline of the Movement</h2>
          
          <div className="space-y-6">
            <div className="border border-black/20 rounded-lg p-6">
              <div className="text-2xl font-bold mb-4 text-black">2026</div>
              <ul className="space-y-3 text-black/70">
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
          <h2 className="text-4xl font-bold mb-6 text-black">Contribute to the Museum</h2>
          <p className="text-black/70 mb-8">
            Have photos or videos from activities connected to the festival? Share your story with our global community.
          </p>
          <Link href="/support">
            <Button className="bg-black text-white hover:bg-black/90">
              Submit to the Museum
            </Button>
          </Link>
        </div>
      </section>

      <FooterSection />
    </main>
  );
}
