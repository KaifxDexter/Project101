'use client';
import { useState, useEffect } from 'react';
import type { CarouselApi } from "@/components/ui/carousel"
import { campaigns } from '@/lib/data';
import CampaignCard from '@/components/CampaignCard';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { ArrowRight, QrCode } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export default function Home() {
  const [flippedCard, setFlippedCard] = useState<string | null>(null);
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
 
  useEffect(() => {
    if (!api) {
      return
    }
 
    setCurrent(api.selectedScrollSnap() + 1)
 
    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1)
    })
  }, [api])

  const handleFlip = (id: string) => {
    setFlippedCard(flippedCard === id ? null : id);
  };

  return (
    <div className="container mx-auto px-4 py-8 relative overflow-hidden h-full flex flex-col items-center justify-center">
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-900/20 via-transparent to-purple-900/20 mix-blend-screen opacity-50 z-0"></div>
      <div className="absolute -top-1/4 -left-1/4 w-1/2 h-1/2 bg-blue-500/10 rounded-full filter blur-3xl animate-pulse"></div>
      <div className="absolute -bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-purple-500/10 rounded-full filter blur-3xl animate-pulse animation-delay-4000"></div>
      
      <section className="text-center mb-8 z-10">
        <h1 className="text-4xl font-bold font-headline text-white mb-2">
          DoniFY
        </h1>
        <p className="text-lg text-muted-foreground mb-6">
          Support causes you care about, one donation at a time.
        </p>
        <Button asChild size="lg" variant="secondary" className="bg-white/10 hover:bg-white/20 text-white">
          <Link href="/scan">
            <QrCode className="mr-2 h-5 w-5" />
            Scan a QR Code
          </Link>
        </Button>
      </section>

      <Carousel
        setApi={setApi}
        opts={{
          align: 'center',
          loop: true,
        }}
        className="w-full max-w-sm md:max-w-md z-10"
      >
        <CarouselContent className="-ml-4">
          {campaigns.map((campaign, index) => (
            <CarouselItem key={campaign.id} className="basis-3/4 md:basis-full pl-4">
                <CampaignCard 
                    campaign={campaign}
                    isFlipped={flippedCard === campaign.id}
                    onFlip={() => handleFlip(campaign.id)}
                />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="hidden md:flex text-white hover:text-primary" />
        <CarouselNext className="hidden md:flex text-white hover:text-primary"/>
      </Carousel>
    </div>
  );
}
