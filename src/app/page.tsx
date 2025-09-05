import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, QrCode } from 'lucide-react';
import { campaigns } from '@/lib/data';

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-8">
      <section className="text-center mb-12">
        <h1 className="text-4xl font-bold font-headline text-primary mb-2">
          GiveGreen
        </h1>
        <p className="text-lg text-muted-foreground mb-6">
          Support causes you care about, one donation at a time.
        </p>
        <Button asChild size="lg">
          <Link href="/scan">
            <QrCode className="mr-2 h-5 w-5" />
            Scan a QR Code
          </Link>
        </Button>
      </section>

      <section>
        <h2 className="text-2xl font-bold font-headline mb-6">Featured Campaigns</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {campaigns.map((campaign) => (
            <Card key={campaign.id} className="flex flex-col hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="aspect-video relative">
                  <Image
                    src={campaign.imageUrl}
                    alt={campaign.title}
                    fill
                    data-ai-hint={campaign.imageHint}
                    className="rounded-t-lg object-cover"
                  />
                </div>
              </CardHeader>
              <CardContent className="flex flex-col flex-grow">
                <CardTitle className="text-lg font-headline mb-2">{campaign.title}</CardTitle>
                <p className="text-muted-foreground text-sm mb-4 flex-grow">
                  {campaign.description.substring(0, 100)}...
                </p>
                <Button asChild variant="secondary" className="mt-auto w-full">
                  <Link href={`/campaign/${campaign.id}`}>
                    View Details <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
