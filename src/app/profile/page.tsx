
'use client';
import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar as CalendarIcon, Edit, LogOut, Plus, Shield, ExternalLink } from 'lucide-react';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { campaigns } from '@/lib/data';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function ProfilePage() {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  const handleFormSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const newCampaign = {
      id: String(campaigns.length + 1),
      title: formData.get('title') as string,
      description: formData.get('description') as string,
      imageUrl: 'https://picsum.photos/600/400',
      imageHint: 'campaign image',
      goal: Number(formData.get('goal')),
      currentAmount: 0,
      qrCodeUrl: 'https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi://pay?pa=kaifnabeel125@oksbi'
    };
    campaigns.push(newCampaign);
    setOpen(false);
    router.push('/campaigns');
  };
  
  const [startDate, setStartDate] = useState<Date | undefined>(new Date());
  const [endDate, setEndDate] = useState<Date | undefined>();

  return (
    <div className="min-h-screen w-full gradient-bg p-4 md:p-8 text-white">
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1">
          <Card className="glass-card">
            <CardContent className="p-6 flex flex-col items-center text-center">
              <div className="relative mb-4">
                <Image
                  src="https://lh3.googleusercontent.com/gg/AAHar4emOC8RLW-Br0OKX7huLVtZ406P1meYHOySFS_DCneV95DwHseDKxZyMiwV5NGhOlGIAAJVcN1E8SZGQEM7i2mGwOrZFPoqe8GZ9py1wvs_x9CCw2O2dPfkhRLoPSAH7IjDiPlbAid9lCBT5_pe7c66sY5A5GiRLXM4aSe5N1GCdLnOOlz5L4r6ddia6p6qXpYYiGZHUIgvW8cCDvyW9kqZlWpTRg5N4Mey2zaKXILnPEj3A4_7jCcv5mTsncJHI7XuaX7xhEMZaeV7pJguK0YuH15xwzDQVF0YTnm-RdvZzfgqO7cb-xibbAK838KwuUtOyXkj6VXOflx_rfYDC9w=s1024"
                  alt="Profile Picture"
                  width={128}
                  height={128}
                  className="rounded-full border-4 border-white/20"
                  data-ai-hint="profile picture"
                />
              </div>
              <h2 className="text-2xl font-bold">Mohammad Kaif</h2>
              <p className="text-sm text-white/70">Lead Developer</p>
              <div className="mt-6 w-full space-y-2">
                <Button variant="ghost" className="w-full justify-start text-left glass-button text-white"><Edit className="mr-2 h-4 w-4" /> Edit Profile</Button>
                <Button variant="ghost" className="w-full justify-start text-left glass-button text-white"><Shield className="mr-2 h-4 w-4" /> My Campaigns</Button>
                <Button variant="ghost" className="w-full justify-start text-left glass-button text-white"><LogOut className="mr-2 h-4 w-4" /> Logout</Button>
                 <Link href="/campaigns" passHref>
                  <Button variant="ghost" className="w-full justify-start text-left glass-button text-white mt-4"><ExternalLink className="mr-2 h-4 w-4" /> View Campaigns</Button>
                 </Link>
              </div>
            </CardContent>
          </Card>
        </div>
        <div className="md:col-span-2">
          <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
          <div className="grid grid-cols-1 gap-6">
            <Dialog open={open} onOpenChange={setOpen}>
              <DialogTrigger asChild>
                <Card className="glass-card cursor-pointer hover:border-white/30 transition-all duration-300">
                  <CardContent className="p-6 flex flex-col items-center justify-center h-48">
                    <Plus className="h-12 w-12 text-white/70 mb-2" />
                    <p className="font-semibold">Add New Campaign</p>
                  </CardContent>
                </Card>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[525px] glass-card border-white/20 text-white">
                <DialogHeader>
                  <DialogTitle className="text-2xl">Create New Campaign</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleFormSubmit} className="grid gap-4 py-4">
                  <div className="grid gap-2">
                    <Label htmlFor="title">Campaign Title</Label>
                    <Input id="title" name="title" className="bg-black/50 border-white/20" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="description">Short Description</Label>
                    <Textarea id="description" name="description" className="bg-black/50 border-white/20" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="image">Upload Image/Poster</Label>
                    <Input id="image" name="image" type="file" className="bg-black/50 border-white/20 file:text-white" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor="goal">Fundraising Goal (₹)</Label>
                      <Input id="goal" name="goal" type="number" className="bg-black/50 border-white/20" />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="category">Category</Label>
                      <Select name="category">
                        <SelectTrigger className="bg-black/50 border-white/20">
                          <SelectValue placeholder="Select a category" />
                        </SelectTrigger>
                        <SelectContent className="bg-black/80 border-white/20 text-white">
                          <SelectItem value="medical">Medical</SelectItem>
                          <SelectItem value="education">Education</SelectItem>
                          <SelectItem value="animals">Animals</SelectItem>
                          <SelectItem value="environment">Environment</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                     <div className="grid gap-2">
                        <Label>Start Date</Label>
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button
                              variant={"outline"}
                              className={cn(
                                "justify-start text-left font-normal bg-black/50 border-white/20 hover:bg-black/70 hover:text-white",
                                !startDate && "text-muted-foreground"
                              )}
                            >
                              <CalendarIcon className="mr-2 h-4 w-4" />
                              {startDate ? format(startDate, "PPP") : <span>Pick a date</span>}
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0 glass-card">
                            <Calendar
                              mode="single"
                              selected={startDate}
                              onSelect={setStartDate}
                              initialFocus
                            />
                          </PopoverContent>
                        </Popover>
                      </div>
                      <div className="grid gap-2">
                         <Label>End Date</Label>
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button
                              variant={"outline"}
                              className={cn(
                                "justify-start text-left font-normal bg-black/50 border-white/20 hover:bg-black/70 hover:text-white",
                                !endDate && "text-muted-foreground"
                              )}
                            >
                              <CalendarIcon className="mr-2 h-4 w-4" />
                              {endDate ? format(endDate, "PPP") : <span>Pick a date</span>}
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0 glass-card">
                            <Calendar
                              mode="single"
                              selected={endDate}
                              onSelect={setEndDate}
                              initialFocus
                            />
                          </PopoverContent>
                        </Popover>
                      </div>
                  </div>
                  <Button type="submit" className="w-full mt-4 submit-button-glow text-lg font-bold">
                    Create Campaign
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>
    </div>
  );
}
