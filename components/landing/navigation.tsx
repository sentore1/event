"use client";

import { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Menu, X, ChevronDown } from "lucide-react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about", submenu: [
    { name: "About Us", href: "/about" },
    { name: "Our Team", href: "/team" },
  ]},
  { name: "#AmGreenAtHome", href: "/green-at-home" },
  { name: "Art for Green", href: "/art-forum" },
  { name: "Awards", href: "/awards" },
  { name: "Museum", href: "/museum" },
  { name: "Support", href: "/support" },
];

export function Navigation() {
  const pathname = usePathname();
  const router = useRouter();
  const isLandingPage = pathname === "/";
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isTicketModalOpen, setIsTicketModalOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    amount: "50",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleRegistrationSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        alert('Registration successful! We will contact you shortly.');
        setIsTicketModalOpen(false);
        setFormData({ name: "", email: "", phone: "", amount: "50" });
      } else {
        alert('Registration failed. Please try again.');
      }
    } catch (error) {
      alert('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <header className="absolute top-0 left-0 right-0 z-50">
      <nav className="mx-auto bg-transparent max-w-[1400px]">
        <div className="flex items-center justify-between h-20 px-6 lg:px-8">
          {/* Logo */}
          <a href="/" className="flex items-center gap-3 group">
            <div className="flex flex-col leading-none">
              <span className={`font-display font-bold tracking-tight text-base ${isLandingPage ? 'text-white' : 'text-black'}`}>Global Green Heroes</span>
              <span className={`font-mono text-[10px] ${isLandingPage ? 'text-white/70' : 'text-black/70'}`}>Festival</span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-12">
            {navLinks.map((link) => (
              <div key={link.name} className="relative"
                onMouseEnter={() => link.submenu && setOpenDropdown(link.name)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <a
                  href={link.href}
                  className={`text-sm relative group flex items-center gap-1 ${isLandingPage ? 'text-white/70 hover:text-white' : 'text-black/70 hover:text-black'}`}
                >
                  {link.name}
                  {link.submenu && <ChevronDown className="w-3 h-3" />}
                  <span className={`absolute -bottom-1 left-0 w-0 h-px group-hover:w-full ${isLandingPage ? 'bg-white' : 'bg-black'}`} />
                </a>
                {link.submenu && openDropdown === link.name && (
                  <div className="absolute top-full left-0 mt-2 bg-white shadow-lg rounded-lg py-2 min-w-[160px] z-50">
                    {link.submenu.map((sublink) => (
                      <a
                        key={sublink.name}
                        href={sublink.href}
                        className="block px-4 py-2 text-sm text-black/70 hover:text-black hover:bg-gray-50"
                      >
                        {sublink.name}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <Button
              size="sm"
              variant="outline"
              className="rounded-full border-primary text-primary hover:bg-primary/10"
              onClick={() => router.push('/support')}
            >
              Donate
            </Button>
            <Button
              size="sm"
              className={`rounded-full px-8 h-12 text-base ${isLandingPage ? 'bg-white hover:bg-white/90 text-black' : 'bg-black hover:bg-black/90 text-white'}`}
              onClick={() => setIsTicketModalOpen(true)}
            >
              Get Tickets
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`md:hidden p-2 ${isLandingPage ? 'text-white' : 'text-black'}`}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

      </nav>
      
      {/* Mobile Menu - Full Screen Overlay */}
      <div
        className={`md:hidden fixed inset-0 bg-background z-40 ${
          isMobileMenuOpen 
            ? "opacity-100 pointer-events-auto" 
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex flex-col h-full px-8 pt-28 pb-8">
          {/* Navigation Links */}
          <div className="flex-1 flex flex-col justify-center gap-8">
            {navLinks.map((link) => (
              <div key={link.name}>
                <a
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-5xl font-display text-foreground hover:text-muted-foreground"
                >
                  {link.name}
                </a>
                {link.submenu && (
                  <div className="ml-8 mt-4 space-y-3">
                    {link.submenu.map((sublink) => (
                      <a
                        key={sublink.name}
                        href={sublink.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="block text-2xl text-foreground/70 hover:text-foreground"
                      >
                        {sublink.name}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
          
          {/* Bottom CTAs */}
          <div className="flex gap-4 pt-8 border-t border-foreground/10">
            <Button 
              variant="outline" 
              className="flex-1 rounded-full h-14 text-base"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Sign in
            </Button>
            <Button 
              className="flex-1 bg-foreground text-background rounded-full h-14 text-base"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Deploy agent
            </Button>
          </div>
        </div>
      </div>
      
      {/* Floating Action Button */}
      <button
        onClick={() => setIsTicketModalOpen(true)}
        className="fixed bottom-8 right-8 z-50 bg-black hover:bg-gray-900 text-white px-6 py-4 rounded-2xl shadow-2xl transition-all duration-300 hover:scale-105 flex items-center gap-3 group border border-white/20"
      >
        <span className="font-semibold">Get Tickets</span>
        <svg 
          className="w-5 h-5 transition-transform group-hover:translate-x-1" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
        </svg>
      </button>

      {/* Ticket Modal */}
      {isTicketModalOpen && (
        <div 
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4"
          onClick={() => setIsTicketModalOpen(false)}
        >
          <div 
            className="bg-white rounded-3xl p-8 max-w-2xl w-full relative max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setIsTicketModalOpen(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            
            <div className="grid md:grid-cols-2 gap-8">
              {/* Left: Form */}
              <div>
                <h3 className="text-3xl font-display font-bold text-gray-900 mb-2">Plant a Tree.</h3>
                <p className="text-gray-600 mb-6">Register and make your payment</p>
                
                <form onSubmit={handleRegistrationSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                      placeholder="John Doe"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                      placeholder="john@example.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone *</label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                      placeholder="+250788123456"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Amount ($) *</label>
                    <select
                      value={formData.amount}
                      onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                    >
                      <option value="50">$50 - Plant 5 Trees</option>
                      <option value="100">$100 - Plant 10 Trees</option>
                      <option value="500">$500 - Plant 50 Trees</option>
                      <option value="1000">$1000 - Green Hero</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-black hover:bg-gray-900 text-white py-3 rounded-xl transition-colors disabled:opacity-50"
                  >
                    {isSubmitting ? 'Registering...' : 'Register Now'}
                  </button>
                </form>
              </div>

              {/* Right: QR Code */}
              <div className="flex flex-col items-center justify-center">
                <p className="text-sm text-gray-600 mb-4 text-center">Or scan QR code to register on mobile</p>
                <div className="bg-gray-100 p-6 rounded-2xl">
                  <img 
                    src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=https://greenheroesfestival.com/register" 
                    alt="Registration QR Code"
                    className="w-48 h-48"
                  />
                </div>
                <p className="text-xs text-gray-500 mt-4 text-center">
                  Scan with your phone camera
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
