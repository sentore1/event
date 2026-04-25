"use client";

import { Navigation } from "@/components/landing/navigation";
import { FooterSection } from "@/components/landing/footer-section";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import Image from "next/image";
import { useState } from "react";
import { Copy, Check } from "lucide-react";

const donationTiers = [
  { amount: 50, title: "Plant 5 Trees" },
  { amount: 100, title: "Youth Climate Training" },
  { amount: 500, title: "Fund Workshops" },
  { amount: 1000, title: "Green Hero Supporter" },
];

export default function SupportPage() {
  const [showDonateModal, setShowDonateModal] = useState(false);
  const [showPartnerModal, setShowPartnerModal] = useState(false);
  const [selectedAmount, setSelectedAmount] = useState(0);
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    amount: "",
    message: "",
  });
  const [partnerData, setPartnerData] = useState({
    organizationName: "",
    contactName: "",
    email: "",
    phone: "",
    message: "",
  });

  const bankAccount = "4030201377914";
  const bankName = "Equity Bank - Dollars Account";
  const accountHolder = "Global Investment Network";

  const handleCopy = () => {
    navigator.clipboard.writeText(bankAccount);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDonateClick = (amount: number) => {
    setSelectedAmount(amount);
    setFormData({ ...formData, amount: amount.toString() });
    setShowDonateModal(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const response = await fetch('/api/donations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        alert('Thank you for your donation! We will contact you shortly.');
        setShowDonateModal(false);
        setFormData({ name: "", email: "", amount: "", message: "" });
      }
    } catch (error) {
      alert('Something went wrong. Please try again.');
    }
  };

  const handlePartnerSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const response = await fetch('/api/partners', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(partnerData),
      });

      if (response.ok) {
        alert('Thank you for your interest! We will contact you shortly.');
        setShowPartnerModal(false);
        setPartnerData({ organizationName: "", contactName: "", email: "", phone: "", message: "" });
      }
    } catch (error) {
      alert('Something went wrong. Please try again.');
    }
  };
  return (
    <main className="min-h-screen bg-white text-black">
      <Navigation />
      
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-black">
            Support
          </h1>
          <p className="text-xl text-black/70 mb-16">
            Help us build a greener future through environmental awareness and climate action.
          </p>

          <div className="relative w-full h-96 rounded-2xl overflow-hidden mb-16">
            <Image
              src="/other images/valley and other forest image.jpg"
              alt="Support Environmental Action"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black/30" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-white">
                <h2 className="text-4xl font-bold mb-4">Make a Difference Today</h2>
                <p className="text-xl">Every contribution helps protect our planet</p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-20">
            {donationTiers.map((tier) => (
              <div key={tier.amount} className="border border-black/20 rounded-lg p-6 hover:border-black/40 transition-colors">
                <div className="text-3xl font-bold text-black mb-2">${tier.amount}</div>
                <p className="text-sm text-black/60 mb-6">{tier.title}</p>
                <Button 
                  className="w-full bg-black text-white hover:bg-black/90"
                  onClick={() => handleDonateClick(tier.amount)}
                >
                  Donate
                </Button>
              </div>
            ))}
          </div>

          <div className="border border-black/20 rounded-lg p-8 text-center">
            <h2 className="text-2xl font-bold mb-4 text-black">Become a Partner</h2>
            <p className="text-black/70 mb-6">
              Support as an organization to amplify environmental impact globally
            </p>
            <Button 
              className="bg-black text-white hover:bg-black/90"
              onClick={() => setShowPartnerModal(true)}
            >
              Partner With Us
            </Button>
          </div>
        </div>
      </section>

      <Dialog open={showDonateModal} onOpenChange={setShowDonateModal}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Complete Your Donation</DialogTitle>
            <DialogDescription>
              Please transfer ${selectedAmount} to the account below and fill in your details.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="bg-black/5 p-4 rounded-lg space-y-2">
              <div>
                <p className="text-sm text-black/60">Bank Name</p>
                <p className="font-semibold">{bankName}</p>
              </div>
              <div>
                <p className="text-sm text-black/60">Account Holder</p>
                <p className="font-semibold">{accountHolder}</p>
              </div>
              <div>
                <p className="text-sm text-black/60">Account Number</p>
                <div className="flex items-center gap-2">
                  <p className="font-mono font-bold text-lg">{bankAccount}</p>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={handleCopy}
                    className="h-8 w-8 p-0"
                  >
                    {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  </Button>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="name">Full Name *</Label>
                <Input
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="John Doe"
                />
              </div>

              <div>
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <Label htmlFor="amount">Donation Amount ($) *</Label>
                <Input
                  id="amount"
                  type="number"
                  required
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  placeholder="50"
                />
              </div>

              <div>
                <Label htmlFor="message">Message (Optional)</Label>
                <Textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Your message..."
                  rows={3}
                />
              </div>

              <Button type="submit" className="w-full bg-black text-white hover:bg-black/90">
                Submit Donation Details
              </Button>
            </form>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={showPartnerModal} onOpenChange={setShowPartnerModal}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Become a Partner</DialogTitle>
            <DialogDescription>
              Join us in making a global environmental impact. Fill in your organization details.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handlePartnerSubmit} className="space-y-4">
            <div>
              <Label htmlFor="organizationName">Organization Name *</Label>
              <Input
                id="organizationName"
                required
                value={partnerData.organizationName}
                onChange={(e) => setPartnerData({ ...partnerData, organizationName: e.target.value })}
                placeholder="Green Earth Foundation"
              />
            </div>

            <div>
              <Label htmlFor="contactName">Contact Person *</Label>
              <Input
                id="contactName"
                required
                value={partnerData.contactName}
                onChange={(e) => setPartnerData({ ...partnerData, contactName: e.target.value })}
                placeholder="John Doe"
              />
            </div>

            <div>
              <Label htmlFor="partnerEmail">Email *</Label>
              <Input
                id="partnerEmail"
                type="email"
                required
                value={partnerData.email}
                onChange={(e) => setPartnerData({ ...partnerData, email: e.target.value })}
                placeholder="contact@organization.com"
              />
            </div>

            <div>
              <Label htmlFor="phone">Phone *</Label>
              <Input
                id="phone"
                type="tel"
                required
                value={partnerData.phone}
                onChange={(e) => setPartnerData({ ...partnerData, phone: e.target.value })}
                placeholder="+250788123456"
              />
            </div>

            <div>
              <Label htmlFor="partnerMessage">Tell us about your organization</Label>
              <Textarea
                id="partnerMessage"
                value={partnerData.message}
                onChange={(e) => setPartnerData({ ...partnerData, message: e.target.value })}
                placeholder="Brief description of your organization and partnership goals..."
                rows={4}
              />
            </div>

            <Button type="submit" className="w-full bg-black text-white hover:bg-black/90">
              Submit Partnership Request
            </Button>
          </form>
        </DialogContent>
      </Dialog>

      <FooterSection />
    </main>
  );
}
