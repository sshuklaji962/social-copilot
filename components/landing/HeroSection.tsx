'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Rocket, ShieldCheck, Lock, FileText } from 'lucide-react';

const trustBadges = [
  { icon: <ShieldCheck className="size-4" />, label: 'IRDAI Compliant' },
  { icon: <Lock className="size-4" />, label: '256-bit Encrypted' },
  { icon: <FileText className="size-4" />, label: '10,000+ Quotes Generated' },
];

export default function HeroSection() {
  return (
    <section
      id="hero-section"
      className="relative overflow-hidden text-white"
      style={{
        background: 'linear-gradient(135deg, #1F4E79 0%, #2E75B6 100%)',
      }}
    >
      {/* Subtle background circles for depth */}
      <div className="pointer-events-none absolute -top-24 -right-24 size-96 rounded-full bg-white/5" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 size-[28rem] rounded-full bg-white/5" />

      <div className="relative mx-auto flex max-w-3xl flex-col items-center px-6 py-20 text-center md:py-28">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-extrabold leading-tight tracking-tight md:text-5xl md:leading-tight"
        >
          Get Your AI-Powered Health Insurance Quote in Minutes
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-5 max-w-xl text-base leading-relaxed text-white/85 md:text-lg"
        >
          Personalized coverage recommendations powered by advanced AI. No
          paperwork. No agents. Just smart insurance.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-8"
        >
          <Link href="/quote">
            <button
              id="hero-get-started"
              className="inline-flex items-center gap-2 rounded-xl px-8 py-3.5 text-base font-bold shadow-lg transition-all hover:scale-[1.03] hover:shadow-xl active:scale-[0.98]"
              style={{ backgroundColor: 'white', color: '#1F4E79' }}
            >
              <Rocket className="size-5" />
              Get Started — It&apos;s Free
            </button>
          </Link>
        </motion.div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-10 flex flex-wrap justify-center gap-3 md:gap-4"
        >
          {trustBadges.map((badge) => (
            <span
              key={badge.label}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/15 px-4 py-1.5 text-xs font-medium backdrop-blur-sm md:text-sm"
            >
              {badge.icon}
              {badge.label}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
