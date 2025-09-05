import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { campaigns } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import DonationForm from '@/components/DonationForm';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

export default function CampaignPage({ params }: { params: { id: string } }) {
  const campaign = campaigns.find((c) => c.id === params.id);

  if (!campaign) {
    notFound();
  }

  const progress = (campaign.currentAmount / campaign.goal) * 100;

  return (
    <div className="container mx-auto px-4 py-8">
        <Button asChild variant="ghost" className="mb-4 text-white hover:text-primary">
            <Link href="/">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Go Back
            </Link>
        </Button>
      <Card className="glass-card">
        <CardHeader className="p-0">
          <div className="aspect-video relative">
            <Image
              src={campaign.imageUrl}
              alt={campaign.title}
              fill
              data-ai-hint={campaign.imageHint}
              className="object-cover rounded-t-lg"
              priority
            />
          </div>
        </CardHeader>
        <CardContent className="p-6">
          <CardTitle className="text-3xl font-bold font-headline mb-4 uppercase">{campaign.title}</CardTitle>
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2 text-sm text-muted-foreground">
              <span className='font-bold'>
                <span className="font-bold text-foreground">${campaign.currentAmount.toLocaleString()}</span> raised
              </span>
              <span className="font-bold text-foreground">${campaign.goal.toLocaleString()}</span>
            </div>
            <Progress value={progress} className="h-3" />
            <p className="text-right text-sm mt-1 text-muted-foreground font-bold">{Math.round(progress)}% of goal</p>
          </div>
          <CardDescription className="text-base leading-relaxed mb-8 font-bold">
            {campaign.description}
          </CardDescription>

          <DonationForm campaignName={campaign.title} />

        </CardContent>
      </Card>
    </div>
  );
}
