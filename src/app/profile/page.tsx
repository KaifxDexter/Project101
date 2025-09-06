'use client';
import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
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
import { Calendar as CalendarIcon, Edit, LogOut, Plus, Shield, ExternalLink, ArrowLeft, Upload, History } from 'lucide-react';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { campaigns as defaultCampaigns } from '@/lib/data';
import type { Campaign } from '@/lib/types';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const defaultProfile = {
  name: 'Mohammad Kaif',
  role: 'Lead Developer',
  imageUrl: 'https://lh3.googleusercontent.com/rd-gg/AAHar4d_1SWXjUPX7tP0rMRfHVsX7sFWIOALuvQuFC-OYtBlEN2NX49vcGtk-HA4Gem2mR9YOkbczhztXd2QlwuT4GU1LWETaqu9l_7ZK3FIMEzejimMhC9F8CTzee9a0xEzl8QjaOBzzM3PDGFE2YJtXDQQ9KnRuPENFleX9YVYn7JMfjvEhUOTjqwgKeQU8zqFUvPSJGXL-nAoNJzia8O0wUz4Y1dWWB2s24VPrZIBy1XmDzNo0XMnFSDO33GjCCcGBlVgNYeZtxOOXRKc1E3wDLbctQqKpxZ51b68Wfi-aEi9qojRr3aaRdNQqy2qxR55E0h7D75vasI01huEAAXmmmqVQNnRn9wUCZHgmYGTzC4EiaOWlpCJbU0LG5NKsbkAxTMtoNnrUPALrPyDBGyVVl_iXhNg1_Jyskd3mjBimOGIPRsj84dDUUKzbz3-GvT6l1yVA1C1v_MW-InfLtyGBvXOzSsCwaMkdscC__-N65s_7Qb71e6rwcxpVJ67iQ2uo7lXeNmTEzPQYcWTjGqY2uk5UUjuzs6JF2RXll4khw5j_be-mhomjRBuylZuM9IgVOO09JNepxJx0fXkcdyRL9sOIctc_LAmIdQAfVXQ7o8m6puImwYtmG-suZm4FF4PeClHIH5CeziRFwxVYEGuUGQPjAQjK8mTza0oPJXRjt8e5adnpEbtf6mWVaovAqA2zn0ZlEkZVzMWW-txJV00I0NhoSJT7SJPeHibX7hj_yQHZqbMFDJDbDd2aBLixu7r5L4boGatNQ2MAg5_r1md8JDrTuCZS6d9-YyYaZEd6Lvya_SlqP-fN4TxUYILvVbFxuNTOW8ZVeAHLia4SzOKo_aaLMG3w73vKeYZ6XsSHjjUjih2v1GgKbfuW5jV1YvP339H5zdYJaVZSNmhVzDn3MH5CyLvxvSyax5PXUEbuoPFerEBJ9rcdRRt0hj8FYM1MjkVjmWFaspYo8PICZzIhUHOd_kdEmpjSxoTcguIohBhf7Mf0A5wOudpLKk6iwijlYfvBruZmJuBqt2kfjbgPaH-NYPc2vHLIBydWzFiIHwDCbqlzfsmQP08SZJ2RURLrHKVIvHr5o8hJUHok9eownPdRW0YpK2RpvHxCE30o3fNcHxj5egpZcepIQOfMXtcOXmwALUS7bblxgj73SAvkl4LJQPVb7to-h-UfXv0g9hHHYFvAayxCtv7NRN-4r8kyequ58L36qO4LwbJlENGBfaVug_mPkF1M5V9271ha9K3JeCCmH39eXR31HiOEbRLDy9vDed-d_RX_SD9g=s1024'
};

export default function ProfilePage() {
  const [open, setOpen] = useState(false);
  const [editProfileOpen, setEditProfileOpen] = useState(false);
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [profile, setProfile] = useState(defaultProfile);
  const [campaigns, setCampaigns] = useState<Campaign[]>(defaultCampaigns);

  useEffect(() => {
    const savedProfile = localStorage.getItem('userProfile');
    if (savedProfile) {
      setProfile(JSON.parse(savedProfile));
    }
    const savedCampaigns = localStorage.getItem('campaigns');
    if (savedCampaigns) {
      setCampaigns(JSON.parse(savedCampaigns));
    } else {
      localStorage.setItem('campaigns', JSON.stringify(defaultCampaigns));
    }
  }, []);

  const [editForm, setEditForm] = useState(profile);

  const handleProfileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  };
  
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditForm({ ...editForm, imageUrl: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    setProfile(editForm);
    localStorage.setItem('userProfile', JSON.stringify(editForm));
    setEditProfileOpen(false);
  };
  
  const handleOpenEditDialog = () => {
    setEditForm(profile);
    setEditProfileOpen(true);
  };

  const handleFormSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const newCampaign: Campaign = {
      id: String(campaigns.length + 1),
      title: formData.get('title') as string,
      description: formData.get('description') as string,
      imageUrl: 'https://picsum.photos/600/400',
      imageHint: 'campaign image',
      goal: Number(formData.get('goal')),
      currentAmount: 0,
      qrCodeUrl: 'https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi://pay?pa=kaifnabeel125@oksbi',
      category: formData.get('category') as string,
      startDate: startDate ? format(startDate, 'yyyy-MM-dd') : undefined,
      endDate: endDate ? format(endDate, 'yyyy-MM-dd') : undefined,
    };
    
    const updatedCampaigns = [...campaigns, newCampaign];
    setCampaigns(updatedCampaigns);
    localStorage.setItem('campaigns', JSON.stringify(updatedCampaigns));

    setOpen(false);
    router.push('/campaigns');
  };
  
  const [startDate, setStartDate] = useState<Date | undefined>(new Date());
  const [endDate, setEndDate] = useState<Date | undefined>();

  return (
    <div className="min-h-screen w-full gradient-bg p-4 md:p-8 text-white relative">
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
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 pt-16">
        <div className="md:col-span-1">
          <Card className="glass-card">
            <CardContent className="p-6 flex flex-col items-center text-center">
              <div className="relative mb-4 h-32 w-32">
                <Image
                  src={profile.imageUrl}
                  alt="Profile Picture"
                  fill
                  className="rounded-full border-4 border-white/20 object-cover"
                  data-ai-hint="profile picture"
                  key={profile.imageUrl}
                />
              </div>
              <h2 className="text-2xl font-bold">{profile.name}</h2>
              <p className="text-sm text-white/70">{profile.role}</p>
              <div className="mt-6 w-full flex flex-col space-y-2">
                <Dialog open={editProfileOpen} onOpenChange={setEditProfileOpen}>
                  <DialogTrigger asChild>
                    <Button variant="ghost" className="w-full justify-start text-left glass-button text-white" onClick={handleOpenEditDialog}><Edit className="mr-2 h-4 w-4" /> Edit Profile</Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[525px] glass-card border-white/20 text-white">
                    <DialogHeader>
                      <DialogTitle className="text-2xl">Edit Profile</DialogTitle>
                    </DialogHeader>
                    <form onSubmit={handleProfileSave}>
                      <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                          <Label htmlFor="imageUrl">Profile Photo</Label>
                          <div className="flex items-center gap-2">
                            <Input id="imageUrl" name="imageUrl" placeholder="Image URL" value={editForm.imageUrl} onChange={handleProfileChange} className="bg-black/50 border-white/20" />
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
                             <div className="relative mt-4 h-32 w-32 self-center">
                                <Image
                                  src={editForm.imageUrl || 'https://picsum.photos/300'}
                                  alt="Profile Picture Preview"
                                  fill
                                  className="rounded-full border-4 border-white/20 object-cover"
                                  key={editForm.imageUrl}
                                />
                            </div>
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="name">Name</Label>
                          <Input id="name" name="name" value={editForm.name} onChange={handleProfileChange} className="bg-black/50 border-white/20" />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="role">Designation</Label>
                          <Input id="role" name="role" value={editForm.role} onChange={handleProfileChange} className="bg-black/50 border-white/20" />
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
                <Link href="/my-campaigns" passHref>
                  <Button variant="ghost" className="w-full justify-start text-left glass-button text-white"><Shield className="mr-2 h-4 w-4" /> My Campaigns</Button>
                </Link>
                 <Link href="/history" passHref>
                  <Button variant="ghost" className="w-full justify-start text-left glass-button text-white"><History className="mr-2 h-4 w-4" /> Donation History</Button>
                </Link>
                <Button variant="ghost" className="w-full justify-start text-left glass-button text-white"><LogOut className="mr-2 h-4 w-4" /> Logout</Button>
                <div className="border-t border-white/10 my-2"></div>
                 <Link href="/campaigns" passHref>
                  <Button variant="ghost" className="w-full justify-start text-left glass-button text-white"><ExternalLink className="mr-2 h-4 w-4" /> View Campaigns</Button>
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
