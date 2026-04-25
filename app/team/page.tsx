"use client";

import { Navigation } from "@/components/landing/navigation";
import { FooterSection } from "@/components/landing/footer-section";

const team = [
  { name: "KAYUMBA Vianney", title: "Founder and Festival Director" },
  { name: "MWITENEZA MICHAELLINE", title: "Partnership Director" },
  { name: "Mugisha Freddy", title: "Communication Marketing Lead" },
  { name: "Rurangirwa Ben", title: "Operations & Logistics manager" },
  { name: "Kayitare Rosine", title: "Finance & Administration" },
  { name: "Tracy Hoffman", title: "Programs" },
  { name: "ANIR BAN MITRA", title: "Artistic director" },
];

export default function TeamPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      <main className="pt-32 pb-32 px-6 lg:px-12 max-w-[1200px] mx-auto">
        <h1 className="text-6xl lg:text-8xl font-display font-bold text-gray-900 mb-12">Our Team</h1>
        <p className="text-xl text-gray-600 leading-relaxed mb-32">
          Meet the dedicated individuals behind the Global Green Heroes Festival, working together to celebrate and empower environmental champions worldwide.
        </p>

        <div className="grid md:grid-cols-2 gap-12">
          {team.map((member, index) => (
            <div key={index} className="border-l-2 border-green-600 pl-8">
              <h3 className="text-2xl font-display text-gray-900 mb-2">{member.name}</h3>
              <p className="text-lg text-gray-600">{member.title}</p>
            </div>
          ))}
        </div>
      </main>

      <FooterSection />
    </div>
  );
}
