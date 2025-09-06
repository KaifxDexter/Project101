'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, History } from 'lucide-react';
import type { Donation } from '@/lib/types';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

export default function HistoryPage() {
  const router = useRouter();
  const [donations, setDonations] = useState<Donation[]>([]);

  useEffect(() => {
    const storedDonations = localStorage.getItem('donationHistory');
    if (storedDonations) {
      setDonations(JSON.parse(storedDonations));
    }
  }, []);

  return (
    <div className="min-h-screen w-full gradient-bg p-4 md:p-8 text-white relative">
      <div className="absolute top-8 left-8 flex gap-2">
        <Button
          onClick={() => router.back()}
          variant="ghost"
          size="icon"
          className="glass-button"
          style={{ color: '#f5f5e0' }}
        >
          <ArrowLeft className="h-6 w-6" />
        </Button>
      </div>
      <div className="max-w-4xl mx-auto pt-16">
        <h1 className="text-4xl font-bold mb-8 text-center flex items-center justify-center gap-3">
          <History className="h-10 w-10" /> Donation History
        </h1>
        <Card className="glass-card">
          <CardContent className="p-0">
            {donations.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow className="border-b-white/20">
                    <TableHead className="text-white">Campaign</TableHead>
                    <TableHead className="text-white text-right">Amount</TableHead>
                    <TableHead className="text-white text-right">Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {donations.map((donation) => (
                    <TableRow key={donation.id} className="border-b-white/10">
                      <TableCell className="font-medium">{donation.campaignTitle}</TableCell>
                      <TableCell className="text-right">₹{donation.amount.toLocaleString()}</TableCell>
                      <TableCell className="text-right">{new Date(donation.date).toLocaleDateString()}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <div className="text-center p-12 text-white/70">
                <p>You haven't made any donations yet.</p>
                <Button onClick={() => router.push('/campaigns')} className="mt-4 submit-button-glow">
                  Find a Cause to Support
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
