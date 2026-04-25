"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";

interface Registration {
  id?: number;
  user_id: string;
  name: string;
  email: string;
  phone: string;
  amount: number;
  created_at: string;
  updated_at?: string;
}

interface Donation {
  id: string;
  name: string;
  email: string;
  amount: number;
  message: string;
  timestamp: string;
  status: string;
}

export default function Dashboard() {
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [donations, setDonations] = useState<Donation[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'registrations' | 'donations'>('registrations');
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      router.push('/login');
      return;
    }
    fetchRegistrations();
    fetchDonations();
  }, [router]);

  const fetchRegistrations = async () => {
    try {
      const response = await fetch("/api/register");
      const result = await response.json();
      const data = result.data || result;
      setRegistrations(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Failed to fetch registrations:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchDonations = async () => {
    try {
      const response = await fetch("/api/donations");
      const data = await response.json();
      setDonations(data);
    } catch (error) {
      console.error("Failed to fetch donations:", error);
    }
  };

  const totalDonations = donations.reduce((sum, d) => sum + d.amount, 0);

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    router.push('/login');
  };

  const updateDonationStatus = async (donationId: string, newStatus: string) => {
    try {
      const response = await fetch('/api/donations/update-status', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: donationId, status: newStatus }),
      });

      if (response.ok) {
        fetchDonations();
      }
    } catch (error) {
      console.error('Failed to update status:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold mb-2">Dashboard</h1>
            <p className="text-gray-600">View registrations and donations</p>
          </div>
          <Button 
            onClick={handleLogout}
            variant="outline"
            className="border-black text-black hover:bg-black hover:text-white"
          >
            Logout
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card className="p-6">
            <p className="text-sm text-gray-600 mb-1">Total Registrations</p>
            <p className="text-3xl font-bold">{registrations.length}</p>
          </Card>
          <Card className="p-6">
            <p className="text-sm text-gray-600 mb-1">Total Donations</p>
            <p className="text-3xl font-bold">{donations.length}</p>
          </Card>
          <Card className="p-6">
            <p className="text-sm text-gray-600 mb-1">Total Amount</p>
            <p className="text-3xl font-bold">${totalDonations.toFixed(2)}</p>
          </Card>
        </div>

        <div className="flex gap-4 mb-6">
          <button
            onClick={() => setActiveTab('registrations')}
            className={`px-6 py-2 rounded-lg font-semibold transition-colors ${
              activeTab === 'registrations'
                ? 'bg-black text-white'
                : 'bg-white text-black border border-black/20 hover:bg-black/5'
            }`}
          >
            Registrations
          </button>
          <button
            onClick={() => setActiveTab('donations')}
            className={`px-6 py-2 rounded-lg font-semibold transition-colors ${
              activeTab === 'donations'
                ? 'bg-black text-white'
                : 'bg-white text-black border border-black/20 hover:bg-black/5'
            }`}
          >
            Donations
          </button>
        </div>

        {activeTab === 'registrations' ? (
          <Card className="p-6">
            {loading ? (
              <p>Loading...</p>
            ) : registrations.length === 0 ? (
              <p className="text-center text-gray-500 py-8">No registrations yet</p>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>User ID</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Phone</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Registered At</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {registrations.map((reg, index) => (
                    <TableRow key={reg.user_id || reg.id || index}>
                      <TableCell className="font-mono text-sm">{reg.user_id}</TableCell>
                      <TableCell>{reg.name}</TableCell>
                      <TableCell>{reg.email}</TableCell>
                      <TableCell>{reg.phone}</TableCell>
                      <TableCell>${reg.amount}</TableCell>
                      <TableCell>{new Date(reg.created_at).toLocaleString()}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </Card>
        ) : (
          <Card className="p-6">
            {loading ? (
              <p>Loading...</p>
            ) : donations.length === 0 ? (
              <p className="text-center text-gray-500 py-8">No donations yet</p>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Message</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {donations.map((donation) => (
                    <TableRow key={donation.id}>
                      <TableCell className="font-mono text-sm">{donation.id}</TableCell>
                      <TableCell>{donation.name}</TableCell>
                      <TableCell>{donation.email}</TableCell>
                      <TableCell className="font-semibold">${donation.amount}</TableCell>
                      <TableCell className="max-w-xs truncate">{donation.message || '-'}</TableCell>
                      <TableCell>
                        <select
                          value={donation.status}
                          onChange={(e) => updateDonationStatus(donation.id, e.target.value)}
                          className={`px-3 py-1 rounded-full text-xs font-semibold cursor-pointer border-0 ${
                            donation.status === 'completed'
                              ? 'bg-green-100 text-green-800'
                              : donation.status === 'rejected'
                              ? 'bg-red-100 text-red-800'
                              : 'bg-yellow-100 text-yellow-800'
                          }`}
                        >
                          <option value="pending">Pending</option>
                          <option value="completed">Completed</option>
                          <option value="rejected">Rejected</option>
                        </select>
                      </TableCell>
                      <TableCell>{new Date(donation.timestamp).toLocaleString()}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </Card>
        )}
      </div>
    </div>
  );
}
