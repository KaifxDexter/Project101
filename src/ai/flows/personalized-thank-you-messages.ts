'use server';
/**
 * @fileOverview Flow to generate personalized thank you messages for donors.
 * 
 * - generatePersonalizedThankYou - A function that creates a custom thank you message.
 */

import { ai } from '@/ai/genkit';
import { ThankYouInput, ThankYouInputSchema, ThankYouOutput, ThankYouOutputSchema } from '@/lib/types';

const thankYouPrompt = ai.definePrompt({
    name: 'thankYouPrompt',
    input: { schema: ThankYouInputSchema },
    output: { schema: ThankYouOutputSchema },
    prompt: `You are a gratitude agent for a fundraising platform. A user named {{{donorName}}} has just donated ₹{{{donationAmount}}} to the campaign "{{{campaignName}}}".

    Generate a short, heartfelt, and personalized thank you message (2-3 sentences).
    
    Acknowledge the specific campaign they supported and the impact of their donation. Be warm and inspiring, but not overly dramatic.
    
    Start the message by addressing the donor by their name.
    `,
});


const thankYouFlow = ai.defineFlow(
  {
    name: 'thankYouFlow',
    inputSchema: ThankYouInputSchema,
    outputSchema: ThankYouOutputSchema,
  },
  async (input) => {
    const { output } = await thankYouPrompt(input);
    return output!;
  }
);

export async function generatePersonalizedThankYou(input: ThankYouInput): Promise<ThankYouOutput> {
  return await thankYouFlow(input);
}
