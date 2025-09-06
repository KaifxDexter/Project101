import { z } from 'zod';

export interface Campaign {
  id: string;
  title: string;
  description: string;
  goal: number;
  currentAmount: number;
  imageUrl: string;
  imageHint: string;
  qrCodeUrl?: string;
  category?: string;
  startDate?: string;
  endDate?: string;
}

export interface Donation {
  id: string;
  campaignId: string;
  campaignTitle: string;
  amount: number;
  date: string;
}

export const ThankYouInputSchema = z.object({
  donorName: z.string().describe('The name of the person who donated.'),
  donationAmount: z.number().describe('The amount of money donated.'),
  campaignName: z.string().describe('The name of the campaign that was donated to.'),
});
export type ThankYouInput = z.infer<typeof ThankYouInputSchema>;

export const ThankYouOutputSchema = z.object({
  thankYouMessage: z.string().describe('The personalized thank you message for the donor.'),
});
export type ThankYouOutput = z.infer<typeof ThankYouOutputSchema>;
