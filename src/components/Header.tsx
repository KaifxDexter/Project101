import Link from 'next/link';
import { Leaf } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 bg-background/80 backdrop-blur-sm border-b z-10">
      <div className="container mx-auto flex items-center justify-between h-16 px-4">
        <Link href="/" className="flex items-center gap-2">
          <Leaf className="h-6 w-6 text-primary" />
          <span className="font-bold text-lg font-headline">GiveGreen</span>
        </Link>
        <Avatar>
          <AvatarImage src="https://picsum.photos/100/100" data-ai-hint="person" alt="User Avatar" />
          <AvatarFallback>GG</AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}
