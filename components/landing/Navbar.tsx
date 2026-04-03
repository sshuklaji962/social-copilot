'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Shield, Rocket } from 'lucide-react';

export default function Navbar() {
  return (
    <nav
      id="navbar"
      className="sticky top-0 z-50 flex items-center justify-between px-6 py-3 md:px-10"
      style={{ backgroundColor: '#1F4E79' }}
    >
      <Link href="/" className="flex items-center gap-2 text-white no-underline">
        <Shield className="size-6" />
        <span className="text-lg font-bold tracking-tight">InsureWise</span>
      </Link>

      <Link href="/quote">
        <Button
          id="nav-get-quote"
          className="rounded-lg bg-white px-5 py-2 text-sm font-semibold transition-all hover:bg-white/90"
          style={{ color: '#1F4E79' }}
        >
          <Rocket className="size-4" />
          Get a Quote
        </Button>
      </Link>
    </nav>
  );
}
