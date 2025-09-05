'use server';

/**
 * @fileOverview Generates personalized thank you messages for donors based on donation amount and frequency.
 *
 * - generatePersonalizedThankYouMessage - A function that generates a personalized thank you message.
 * - PersonalizedThankYouMessageInput - The input type for the generatePersonalizedThankYouMessage function.
 * - PersonalizedThankYouMessageOutput - The return type for the generatePersonalizedThankYouMessage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedThankYouMessageInputSchema = z.object({
  donationAmount: z
    .number()
    .describe('The amount of the donation in USD.'),
  donationFrequency: z
    .string()
    .describe(
      'How often the donor has donated, e.g., first-time, monthly, yearly.'
    ),
  campaignName: z.string().describe('The name of the campaign the user donated to.'),
  donorName: z.string().describe('The name of the donor.'),
});
export type PersonalizedThankYouMessageInput = z.infer<
  typeof PersonalizedThankYouMessageInputSchema
>;

const PersonalizedThankYouMessageOutputSchema = z.object({
  thankYouMessage: z.string().describe('The personalized thank you message.'),
});
export type PersonalizedThankYouMessageOutput = z.infer<
  typeof PersonalizedThankYouMessageOutputSchema
>;

export async function generatePersonalizedThankYouMessage(
  input: PersonalizedThankYouMessageInput
): Promise<PersonalizedThankYouMessageOutput> {
  return personalizedThankYouMessageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedThankYouMessagePrompt',
  input: {schema: PersonalizedThankYouMessageInputSchema},
  output: {schema: PersonalizedThankYouMessageOutputSchema},
  prompt: `You are a fundraising expert who specializes in writing thank you messages to donors.

You will generate a personalized thank you message based on the donation amount, donation frequency, campaign name, and donor name.

Consider the following when crafting the message:
- Express sincere gratitude for the donation.
- Acknowledge the impact of the donation on the campaign.
- Reinforce positive behavior by highlighting the importance of the donor's contribution.
- Keep the message concise and easy to read.

Here are the details:
Donor Name: {{{donorName}}}
Donation Amount: ${{{donationAmount}}} USD
Donation Frequency: {{{donationFrequency}}}
Campaign Name: {{{campaignName}}}

Thank You Message:`,
});

const personalizedThankYouMessageFlow = ai.defineFlow(
  {
    name: 'personalizedThankYouMessageFlow',
    inputSchema: PersonalizedThankYouMessageInputSchema,
    outputSchema: PersonalizedThankYouMessageOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
