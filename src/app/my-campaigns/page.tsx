

'use client';
import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { ArrowLeft, Edit, Trash2, Upload } from 'lucide-react';
import type { Campaign } from '@/lib/types';
import { campaigns as defaultCampaigns } from '@/lib/data';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

export default function MyCampaignsPage() {
  const router = useRouter();
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [editingCampaign, setEditingCampaign] = useState<Campaign | null>(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const storedCampaigns = localStorage.getItem('campaigns');
    if (storedCampaigns) {
      setCampaigns(JSON.parse(storedCampaigns));
    } else {
      setCampaigns(defaultCampaigns);
    }
  }, []);

  const handleEditClick = (campaign: Campaign) => {
    setEditingCampaign({ ...campaign });
    setIsEditDialogOpen(true);
  };

  const handleDeleteCampaign = (campaignId: string) => {
    const updatedCampaigns = campaigns.filter((c) => c.id !== campaignId);
    setCampaigns(updatedCampaigns);
    localStorage.setItem('campaigns', JSON.stringify(updatedCampaigns));
  };

  const handleSaveCampaign = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCampaign) return;

    const updatedCampaigns = campaigns.map((c) =>
      c.id === editingCampaign.id ? editingCampaign : c
    );
    setCampaigns(updatedCampaigns);
    localStorage.setItem('campaigns', JSON.stringify(updatedCampaigns));
    setIsEditDialogOpen(false);
    setEditingCampaign(null);
  };

  const handleEditFormChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    if (!editingCampaign) return;
    const { name, value } = e.target;
    setEditingCampaign({
      ...editingCampaign,
      [name]: name === 'goal' ? Number(value) : value,
    });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0] && editingCampaign) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditingCampaign({ ...editingCampaign, imageUrl: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="min-h-screen w-full gradient-bg p-4 md:p-8 text-white">
       <div className="absolute top-8 left-8 flex gap-2">
          <Button
            onClick={() => router.back()}
            variant="ghost"
            size="icon"
            className="glass-button"
            style={{ color: '#f5f5e0' }}
          >
            <ArrowLeft className="h-6 w-6" />
          </Button>
      </div>
      <div className="max-w-6xl mx-auto pt-16">
        <h1 className="text-4xl font-bold mb-8 text-center">My Campaigns</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {campaigns.map((campaign) => (
            <Card key={campaign.id} className="glass-card flex flex-col">
              <div className="relative h-48 w-full">
                <Image
                  src={campaign.imageUrl}
                  alt={campaign.title}
                  fill
                  className="object-cover rounded-t-lg"
                  data-ai-hint={campaign.imageHint}
                />
              </div>
              <CardContent className="p-4 flex-grow">
                <h3 className="text-lg font-bold mb-2">{campaign.title}</h3>
                <p className="text-sm text-white/80 mb-4 flex-grow">
                  {campaign.description.substring(0, 120)}...
                </p>
                <div>
                  <Progress
                    value={(campaign.currentAmount / campaign.goal) * 100}
                    className="h-2"
                  />
                  <div className="flex justify-between text-sm mt-1 text-white">
                    <span>Raised: ₹{campaign.currentAmount.toLocaleString()}</span>
                    <span>Goal: ₹{campaign.goal.toLocaleString()}</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="p-4 flex justify-end gap-2">
                <Button
                  variant="ghost"
                  size="icon"
                  className="glass-button"
                  onClick={() => handleEditClick(campaign)}
                >
                  <Edit className="h-4 w-4" />
                </Button>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="destructive" size="icon" className="glass-button bg-red-900/50 hover:bg-red-900/80">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent className="glass-card border-white/20 text-white">
                    <AlertDialogHeader>
                      <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                      <AlertDialogDescription>
                        This action cannot be undone. This will permanently delete your campaign.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel className="glass-button">Cancel</AlertDialogCancel>
                      <AlertDialogAction onClick={() => handleDeleteCampaign(campaign.id)} className="bg-red-500 hover:bg-red-600">
                        Continue
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>

      {editingCampaign && (
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent className="sm:max-w-[525px] glass-card border-white/20 text-white">
            <DialogHeader>
              <DialogTitle className="text-2xl">Edit Campaign</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSaveCampaign} className="grid gap-4 py-4">
               <div className="grid gap-2">
                <Label htmlFor="title">Campaign Title</Label>
                <Input
                  id="title"
                  name="title"
                  value={editingCampaign.title}
                  onChange={handleEditFormChange}
                  className="bg-black/50 border-white/20"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  name="description"
                  value={editingCampaign.description}
                  onChange={handleEditFormChange}
                  className="bg-black/50 border-white/20"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="goal">Fundraising Goal (₹)</Label>
                <Input
                  id="goal"
                  name="goal"
                  type="number"
                  value={editingCampaign.goal}
                  onChange={handleEditFormChange}
                  className="bg-black/50 border-white/20"
                />
              </div>
               <div className="grid gap-2">
                <Label htmlFor="imageUrl">Campaign Poster</Label>
                <div className="flex items-center gap-2">
                    <Input id="imageUrl" name="imageUrl" placeholder="Image URL" value={editingCampaign.imageUrl} onChange={handleEditFormChange} className="bg-black/50 border-white/20" />
                    <Button type="button" variant="ghost" className="glass-button" onClick={() => fileInputRef.current?.click()}>
                      <Upload className="mr-2 h-4 w-4" />
                      Upload
                    </Button>
                    <Input
                      type="file"
                      ref={fileInputRef}
                      onChange={handleImageUpload}
                      className="hidden"
                      accept="image/*"
                    />
                  </div>
                <div className="relative mt-4 h-48 w-full">
                  {editingCampaign.imageUrl && (
                    <Image
                      src={editingCampaign.imageUrl}
                      alt="Campaign poster preview"
                      fill
                      className="object-cover rounded-md border-2 border-white/20"
                    />
                  )}
                </div>
              </div>
              <DialogFooter>
                 <DialogClose asChild>
                    <Button type="button" variant="secondary" className="glass-button">Cancel</Button>
                 </DialogClose>
                <Button type="submit" className="submit-button-glow">Save Changes</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
