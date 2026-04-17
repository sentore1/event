"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

const navLinks = [
  { name: "Home",          href: "/"               },
  { name: "Support",       href: "/support"        },
  { name: "#AmGreenAtHome",href: "/green-at-home"  },
  { name: "Art Forum",     href: "/art-forum"      },
  { name: "Awards",        href: "/awards"         },
  { name: "Museum",        href: "/museum"         },
];

export function Navigation() {
  const pathname = usePathname();
  const isLandingPage = pathname === "/";
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isTicketModalOpen, setIsTicketModalOpen] = useState(false);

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
              <a
                key={link.name}
                href={link.href}
                className={`text-sm relative group ${isLandingPage ? 'text-white/70 hover:text-white' : 'text-black/70 hover:text-black'}`}
              >
                {link.name}
                <span className={`absolute -bottom-1 left-0 w-0 h-px group-hover:w-full ${isLandingPage ? 'bg-white' : 'bg-black'}`} />
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <Button
              size="sm"
              variant="outline"
              className="rounded-full border-primary text-primary hover:bg-primary/10"
            >
              Donate
            </Button>
            <Button
              size="sm"
              className={`rounded-full px-8 h-12 text-base ${isLandingPage ? 'bg-white hover:bg-white/90 text-black' : 'bg-black hover:bg-black/90 text-white'}`}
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
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-5xl font-display text-foreground hover:text-muted-foreground"
              >
                {link.name}
              </a>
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
            className="bg-white rounded-3xl p-8 max-w-md w-full relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setIsTicketModalOpen(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            
            <h3 className="text-2xl font-display font-bold text-gray-900 mb-2">Get Your Tickets</h3>
            <p className="text-gray-600 mb-6">Scan the QR code to purchase tickets</p>
            
            <div className="bg-gray-100 p-6 rounded-2xl flex items-center justify-center mb-6">
              <img 
                src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=https://greenheroesfestival.com/tickets" 
                alt="Ticket QR Code"
                className="w-48 h-48"
              />
            </div>
            
            <p className="text-sm text-gray-500 text-center mb-4">
              Or visit: <span className="font-mono text-green-600">greenheroesfestival.com/tickets</span>
            </p>
            
            <button
              onClick={() => setIsTicketModalOpen(false)}
              className="w-full bg-black hover:bg-gray-900 text-white py-3 rounded-xl transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
