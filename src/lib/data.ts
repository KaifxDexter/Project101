import type { Campaign, Donation } from './types';

export const campaigns: Campaign[] = [
  {
    id: '1',
    title: 'Reforest the Amazon',
    description: 'Help us plant 1 million trees in the Amazon rainforest to combat deforestation and restore vital habitats for wildlife. Every dollar plants a tree.',
    goal: 50000,
    currentAmount: 23500,
    imageUrl: 'https://picsum.photos/seed/reforest/600/400',
    imageHint: 'forest trees',
  },
  {
    id: '2',
    title: 'Clean Our Oceans',
    description: 'Support our mission to remove plastic waste from our oceans. We organize large-scale cleanups and develop new technologies to prevent plastic pollution.',
    goal: 100000,
    currentAmount: 45000,
    imageUrl: 'https://picsum.photos/seed/ocean/600/400',
    imageHint: 'ocean waves',
  },
  {
    id: '3',
    title: 'Community Garden Project',
    description: 'Help build a community garden that will provide fresh, organic produce for local families. This project will also serve as an educational hub for sustainable agriculture.',
    goal: 15000,
    currentAmount: 11200,
    imageUrl: 'https://picsum.photos/seed/garden/600/400',
    imageHint: 'community garden',
  },
];

export const donationHistory: Donation[] = [
  {
    id: 'd1',
    campaignId: '2',
    campaignTitle: 'Clean Our Oceans',
    amount: 50,
    date: '2024-07-15',
  },
  {
    id: 'd2',
    campaignId: '1',
    campaignTitle: 'Reforest the Amazon',
    amount: 25,
    date: '2024-06-28',
  },
  {
    id: 'd3',
    campaignId: '3',
    campaignTitle: 'Community Garden Project',
    amount: 100,
    date: '2024-05-10',
  },
    {
    id: 'd4',
    campaignId: '2',
    campaignTitle: 'Clean Our Oceans',
    amount: 75,
    date: '2024-04-22',
  },
];
