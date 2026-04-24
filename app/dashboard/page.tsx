"use client";

import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

interface Registration {
  userId: string;
  name: string;
  email: string;
  phone: string;
  amount: string;
  registeredAt: string;
}

export default function Dashboard() {
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRegistrations();
  }, []);

  const fetchRegistrations = async () => {
    try {
      const response = await fetch("/api/register");
      const data = await response.json();
      setRegistrations(data);
    } catch (error) {
      console.error("Failed to fetch registrations:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Registration Dashboard</h1>
          <p className="text-gray-600">View all registered users</p>
        </div>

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
                {registrations.map((reg) => (
                  <TableRow key={reg.userId}>
                    <TableCell className="font-mono text-sm">{reg.userId}</TableCell>
                    <TableCell>{reg.name}</TableCell>
                    <TableCell>{reg.email}</TableCell>
                    <TableCell>{reg.phone}</TableCell>
                    <TableCell>${reg.amount}</TableCell>
                    <TableCell>{new Date(reg.registeredAt).toLocaleString()}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </Card>

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">Total Registrations: {registrations.length}</p>
        </div>
      </div>
    </div>
  );
}
