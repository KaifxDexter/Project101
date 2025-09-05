'use server';

import { redirect } from 'next/navigation';
import { z } from 'zod';

const donationSchema = z.object({
  amount: z.coerce.number().positive('Please enter a valid amount.'),
  donorName: z.string().min(1, 'Please enter your name.'),
});

export async function handleDonation(campaignName: string, formData: FormData) {
  const validatedFields = donationSchema.safeParse({
    amount: formData.get('amount'),
    donorName: formData.get('donorName'),
  });

  if (!validatedFields.success) {
    // In a real app, you'd handle errors more gracefully,
    // perhaps by returning state to the client component.
    console.error(validatedFields.error.flatten().fieldErrors);
    return;
  }
  
  const { amount, donorName } = validatedFields.data;

  // In a real app, you would process the payment here.

  const params = new URLSearchParams({
    amount: amount.toString(),
    donorName,
    campaignName,
    // For this example, we'll assume a first-time donation.
    donationFrequency: 'first-time',
  });

  redirect(`/thank-you?${params.toString()}`);
}
