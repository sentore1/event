"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import QRCode from "qrcode";

export function QrPaymentSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    amount: "",
  });
  const [qrCode, setQrCode] = useState("");
  const [userId, setUserId] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      
      if (data.success) {
        setUserId(data.userId);
        const qrData = JSON.stringify({
          userId: data.userId,
          name: formData.name,
          email: formData.email,
          amount: formData.amount,
        });
        const qr = await QRCode.toDataURL(qrData);
        setQrCode(qr);
      }
    } catch (error) {
      console.error("Registration failed:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative py-32 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-6xl md:text-7xl lg:text-[140px] font-display tracking-tight leading-[0.95] mb-4">
            Plant a
            <br />
            <span className="text-black/30">Tree.</span>
          </h2>
          <p className="text-lg text-black/60">
            Register and scan QR code to make your payment
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-lg border border-black/10 min-h-[600px]">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>
              <div>
                <Label htmlFor="phone">Phone</Label>
                <Input
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                />
              </div>
              <div>
                <Label htmlFor="amount">Amount ($)</Label>
                <Input
                  id="amount"
                  type="number"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  required
                />
              </div>
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? "Generating..." : "Generate QR Code"}
              </Button>
            </form>
          </div>

          <div className="bg-white p-8 rounded-lg border border-black/10 min-h-[600px] flex flex-col items-center justify-center">
            {qrCode ? (
              <div className="text-center space-y-4">
                <img src={qrCode} alt="Payment QR Code" className="w-64 h-64" />
                <p className="text-sm text-black/60">User ID: {userId}</p>
                <p className="text-sm text-black/60">Scan to complete payment</p>
              </div>
            ) : (
              <div className="text-center text-black/40">
                <p>Fill the form to generate QR code</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
