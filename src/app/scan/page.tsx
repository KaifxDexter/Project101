'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { QrCode, Upload } from 'lucide-react';

export default function ScanPage() {
  const router = useRouter();

  const handleSimulateScan = () => {
    // In a real app, this would be the result of a QR scan
    const campaignId = '1'; 
    router.push(`/campaign/${campaignId}`);
  };

  return (
    <div className="container mx-auto px-4 py-8 flex items-center justify-center h-full">
      <Card className="w-full max-w-md text-center glass-card">
        <CardHeader>
          <CardTitle className="text-2xl font-bold font-headline">Scan to Donate</CardTitle>
          <CardDescription className="font-bold">
            Point your camera at a campaign's QR code to get started.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-6">
          <div className="w-64 h-64 border-4 border-dashed border-primary/50 rounded-lg flex items-center justify-center bg-primary/10">
            <QrCode className="w-24 h-24 text-primary/70" />
          </div>
          <p className="text-muted-foreground text-sm font-bold">
            Place the QR code inside the frame.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 w-full">
            <Button onClick={handleSimulateScan} className="w-full btn-donate-gradient text-white">
              Simulate Scan
            </Button>
            <Button variant="secondary" className="w-full bg-black/50 hover:bg-black/70 text-white">
              <Upload className="mr-2 h-4 w-4" />
              Upload from Photos
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
