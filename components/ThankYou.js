'use client';
import {HeroPortrait} from './Photography';
import Link from 'next/link';
import { Heart, ArrowLeft } from 'lucide-react';

export default function ThankYou() {
  return (
    <main className="mesh flex min-h-[calc(100vh-81px)] items-center justify-center px-5 py-12">
      <div className="card thank-you-enter max-w-2xl px-8 py-16 text-center md:px-16">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[#f2e0dd] text-[#a8757b]">
          <Heart size={29} fill="currentColor" strokeWidth={1} />
        </div>
        <div className="mx-auto mt-6 max-w-xs"><HeroPortrait/></div><p className="eyebrow mt-8">Your words are with us</p>
        <h1 className="serif mt-4 text-4xl md:text-5xl">
          Your words have been heard.
        </h1>
        <p className="mt-6 leading-8 text-muted">
          Your words matter. Every honest observation, kind thought and meaningful
          suggestion can help someone see themselves a little more clearly.
        </p>
        <p className="mt-5 leading-8 text-muted">
          Thank you for being part of Khushi&apos;s growth journey. ❤️
        </p>
        <Link href="/" className="btn-outline mt-9">
          <ArrowLeft size={16} /> Back to home
        </Link>
      </div>
    </main>
  );
}
