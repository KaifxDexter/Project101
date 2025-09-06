'use client';
import { useSearchParams, useRouter } from 'next/navigation';
import { Suspense, useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Home, Share2 } from 'lucide-react';
import { generatePersonalizedThankYou } from '@/ai/flows/personalized-thank-you-messages';

function ThankYouContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  
  const campaignTitle = searchParams.get('campaignTitle') || 'the cause';
  const amount = searchParams.get('amount');
  const donorName = searchParams.get('donorName') || 'Friend';

  useEffect(() => {
    async function getThankYouMessage() {
      if (!campaignTitle || !amount || !donorName) {
        setMessage(`Thank you for your generous donation of ₹${amount} to ${campaignTitle}!`);
        setLoading(false);
        return;
      }
      try {
        setLoading(true);
        const result = await generatePersonalizedThankYou({ campaignName: campaignTitle, donorName, donationAmount: Number(amount) });
        setMessage(result.thankYouMessage);
      } catch (e) {
        console.error(e);
        setError('Could not generate a personalized message, but we thank you for your donation!');
        setMessage(`Thank you for your generous donation of ₹${amount} to ${campaignTitle}! Your support makes a huge difference.`);
      } finally {
        setLoading(false);
      }
    }
    getThankYouMessage();
  }, [campaignTitle, amount, donorName]);
  
  const handleShare = () => {
    const shareText = `I just donated to "${campaignTitle}"! Join me in supporting this cause.`;
    const shareUrl = window.location.origin + '/campaigns';
    if (navigator.share) {
      navigator.share({
        title: 'I Supported a Cause!',
        text: shareText,
        url: shareUrl,
      });
    } else {
      navigator.clipboard.writeText(`${shareText} ${shareUrl}`);
      alert('Link copied to clipboard!');
    }
  };

  return (
    <div className="min-h-screen w-full gradient-bg flex flex-col items-center justify-center p-4 text-white">
      <Card className="glass-card w-full max-w-lg text-center p-4 md:p-8">
        <CardHeader>
          <CardTitle className="text-3xl md:text-4xl font-bold">Thank You for Your Donation!</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
           {loading ? (
            <div className="space-y-2">
              <div className="w-full h-4 bg-white/20 animate-pulse rounded-md"></div>
              <div className="w-3/4 h-4 bg-white/20 animate-pulse rounded-md"></div>
              <div className="w-full h-4 bg-white/20 animate-pulse rounded-md"></div>
            </div>
          ) : (
            <p className="text-lg text-white/90">
              {message}
            </p>
          )}
          {error && <p className="text-red-400">{error}</p>}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button onClick={() => router.push('/')} className="glass-button">
              <Home className="mr-2 h-4 w-4" /> Go to Homepage
            </Button>
            <Button onClick={handleShare} className="submit-button-glow">
              <Share2 className="mr-2 h-4 w-4" /> Share with Friends
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default function ThankYouPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <ThankYouContent />
        </Suspense>
    )
}
