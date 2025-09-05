'use client';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { CampaignCard } from '@/components/CampaignCard';
import { campaigns } from '@/lib/data';

export default function CampaignsPage() {
  return (
    <div className="min-h-screen w-full gradient-bg flex flex-col items-center justify-center p-4 overflow-hidden">
      <h1 className="text-4xl font-bold text-center mb-8" style={{ color: '#f5f5e0' }}>
        Support a Cause
      </h1>
      <Carousel
        opts={{
          align: 'start',
          loop: true,
        }}
        className="w-full max-w-sm md:max-w-4xl"
      >
        <CarouselContent className="-ml-1">
          {campaigns.map((campaign, index) => (
            <CarouselItem key={campaign.id} className="pl-4 md:basis-1/2 lg:basis-1/3">
              <div className="p-1">
                <CampaignCard campaign={campaign} />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="hidden md:flex" />
        <CarouselNext className="hidden md:flex" />
      </Carousel>
    </div>
  );
}
