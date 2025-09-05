import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { donationHistory } from "@/lib/data";
import { DollarSign, Hash, Calendar } from "lucide-react";

export default function HistoryPage() {
  const totalDonated = donationHistory.reduce((acc, donation) => acc + donation.amount, 0);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold font-headline mb-8 text-white">Donation History</h1>

      <Card className="mb-8 glass-card">
        <CardHeader>
          <CardTitle className="text-xl font-bold font-headline">Total Contributions</CardTitle>
          <CardDescription className="font-bold">Thank you for your generosity!</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-4xl font-bold text-primary">
            ${totalDonated.toLocaleString()}
          </p>
        </CardContent>
      </Card>

      <div className="space-y-4">
        <h2 className="text-2xl font-bold font-headline text-white">Your Donations</h2>
        {donationHistory.map((donation) => (
          <Card key={donation.id} className="glass-card hover:bg-white/10 transition-colors">
            <CardContent className="p-4 grid grid-cols-3 items-center gap-4">
              <div className="col-span-2">
                <p className="font-bold">{donation.campaignTitle}</p>
                <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                   <span className="flex items-center gap-1.5 font-bold"><Calendar className="w-4 h-4"/>{donation.date}</span>
                   <span className="flex items-center gap-1.5 font-bold"><Hash className="w-4 h-4"/>{donation.id}</span>
                </div>
              </div>
              <div className="flex items-center justify-end text-right">
                <p className="font-bold text-lg text-primary flex items-center">
                    <DollarSign className="w-5 h-5 mr-1"/>{donation.amount}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
