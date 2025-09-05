'use client';

import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import type { Campaign } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Share2, FlipHorizontal } from 'lucide-react';

interface CampaignCardProps {
  campaign: Campaign;
  isFlipped: boolean;
  onFlip: () => void;
}

export default function CampaignCard({ campaign, isFlipped, onFlip }: CampaignCardProps) {
  const progress = (campaign.currentAmount / campaign.goal) * 100;

  return (
    <div className="perspective-1000 w-full h-[500px]">
      <div
        className={cn('relative w-full h-full text-white transition-transform duration-700 transform-style-3d', {
          'rotate-y-180': isFlipped,
        })}
      >
        {/* Card Front */}
        <div className="absolute w-full h-full backface-hidden overflow-hidden rounded-3xl shadow-2xl shadow-black/30 glass-card">
          <div className="relative w-full h-1/2">
            <Image
              src={campaign.imageUrl}
              alt={campaign.title}
              fill
              data-ai-hint={campaign.imageHint}
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
            <h2 className="absolute bottom-4 left-4 text-2xl font-bold uppercase tracking-wider">{campaign.title}</h2>
          </div>
          <div className="p-6 flex flex-col justify-between h-1/2">
            <div>
              <p className="text-muted-foreground mb-4 font-bold">{campaign.description.substring(0, 100)}...</p>
              <div className="space-y-2">
                <Progress value={progress} className="h-2 bg-white/20" />
                <div className="flex justify-between text-xs text-muted-foreground font-bold">
                  <span>${campaign.currentAmount.toLocaleString()}</span>
                  <span>${campaign.goal.toLocaleString()}</span>
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <Button asChild className="w-full h-12 text-lg font-bold btn-donate-gradient">
                <Link href={`/campaign/${campaign.id}`}>
                  Donate Now
                </Link>
              </Button>
              <Button onClick={onFlip} variant="outline" size="icon" className="h-12 w-12 bg-white/10 hover:bg-white/20">
                <FlipHorizontal />
              </Button>
            </div>
          </div>
        </div>

        {/* Card Back */}
        <div className="absolute w-full h-full backface-hidden rotate-y-180 overflow-hidden rounded-3xl shadow-2xl shadow-black/30 p-6 flex flex-col justify-between glass-card">
            <div className='flex flex-col gap-4'>
                <h3 className="text-xl font-bold uppercase">{campaign.title}</h3>
                <h4 className="font-semibold text-primary">The Full Story</h4>
                <p className="text-sm text-muted-foreground leading-relaxed font-bold">
                    {campaign.description} This is an extended story providing more details about the cause. We aim to make a significant impact by addressing the root problems and creating long-lasting change. Your support is crucial for our success. Join us in making a difference.
                </p>
            </div>
            <div className="flex flex-col gap-2">
                 <Button variant="outline" className="w-full bg-white/10 hover:bg-white/20">
                    <Share2 className="mr-2 h-4 w-4" />
                    Share Campaign
                </Button>
                 <Button onClick={onFlip} variant="secondary" className="w-full bg-white/10 hover:bg-white/20">
                    <FlipHorizontal className="mr-2 h-4 w-4" />
                    Flip Back
                </Button>
            </div>
        </div>
      </div>
    </div>
  );
}
