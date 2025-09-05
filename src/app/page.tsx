import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 text-center gradient-bg">
      <div className="flex flex-col items-center justify-center space-y-6">
        <h1
          className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight"
          style={{
            color: '#f5f5e0',
            textShadow: '0 0 20px rgba(245, 245, 224, 0.2)',
          }}
        >
          Fund Raising Platform
        </h1>
        <p className="text-lg md:text-xl max-w-2xl" style={{ color: '#f5f5e0' }}>
          Empowering causes with trust and transparency
        </p>
        <Link href="/campaigns" passHref>
          <Button
            className="glass-button text-lg px-8 py-6 rounded-full hover:bg-opacity-20 transition-all duration-300"
            style={{ color: '#f5f5e0' }}
          >
            Get Started
          </Button>
        </Link>
      </div>
    </main>
  );
}
