import { Suspense } from 'react';
import Link from 'next/link';
import { generatePersonalizedThankYouMessage } from '@/ai/flows/personalized-thank-you-messages';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { CheckCircle, Heart } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

interface ThankYouPageProps {
  searchParams: {
    donationAmount?: string;
    donationFrequency?: string;
    campaignName?: string;
    donorName?: string;
  };
}

async function GratitudeMessage({
  donationAmount,
  donationFrequency,
  campaignName,
  donorName,
}: {
  donationAmount: number;
  donationFrequency: string;
  campaignName: string;
  donorName: string;
}) {
  const { thankYouMessage } = await generatePersonalizedThankYouMessage({
    donationAmount,
    donationFrequency,
    campaignName,
    donorName,
  });

  return (
    <p className="text-lg leading-relaxed text-center font-bold">
      &ldquo;{thankYouMessage}&rdquo;
    </p>
  );
}

function GratitudeMessageSkeleton() {
    return (
        <div className="space-y-3 text-center">
            <Skeleton className="h-4 w-3/4 mx-auto bg-white/10" />
            <Skeleton className="h-4 w-full mx-auto bg-white/10" />
            <Skeleton className="h-4 w-5/6 mx-auto bg-white/10" />
        </div>
    )
}

export default function ThankYouPage({ searchParams }: ThankYouPageProps) {
  const { donationAmount, donationFrequency, campaignName, donorName } = searchParams;

  const parsedAmount = Number(donationAmount);

  const isValid =
    !isNaN(parsedAmount) &&
    parsedAmount > 0 &&
    donationFrequency &&
    campaignName &&
    donorName;

  return (
    <div className="container mx-auto px-4 py-8 flex items-center justify-center h-full">
      <Card className="w-full max-w-lg text-center shadow-lg glass-card">
        <CardHeader className="items-center">
            <div className="bg-primary rounded-full p-3 mb-4">
                <Heart className="h-10 w-10 text-primary-foreground" fill="currentColor"/>
            </div>
          <CardTitle className="text-3xl font-bold font-headline">Thank You, {donorName || 'Giver'}!</CardTitle>
          <CardDescription className="text-base font-bold">Your contribution makes a world of difference.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-8">
            <div className="w-full bg-black/20 p-6 rounded-lg">
          {isValid ? (
            <Suspense fallback={<GratitudeMessageSkeleton />}>
              <GratitudeMessage
                donationAmount={parsedAmount}
                donationFrequency={donationFrequency}
                campaignName={campaignName}
                donorName={donorName}
              />
            </Suspense>
          ) : (
            <p className="font-bold">Thank you for your donation!</p>
          )}
          </div>
          <div className="flex items-center text-green-400 font-bold text-xl">
            <CheckCircle className="mr-2 h-6 w-6"/>
            <span>Donation of ${donationAmount} successful!</span>
          </div>
          <Button asChild size="lg" className="w-full btn-donate-gradient text-white">
            <Link href="/">Done</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
