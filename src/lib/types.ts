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
