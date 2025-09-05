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
    <div className="min-h-screen w-full gradient-bg flex flex-col items-center justify-center p-4">
      <h1 className="text-4xl font-bold text-center mb-8" style={{ color: '#f5f5e0' }}>
        Support a Cause
      </h1>
      <Carousel
        opts={{
          align: 'start',
          loop: true,
          slidesToScroll: 1,
        }}
        className="w-full max-w-sm md:max-w-4xl"
      >
        <CarouselContent>
          {campaigns.map((campaign) => (
            <CarouselItem key={campaign.id} className="md:basis-1/2">
              <div className="p-1">
                <CampaignCard campaign={campaign} />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  );
}
