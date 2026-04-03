'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function TrustIndicators() {
  return (
    <section id="cta-section" className="bg-white py-16 md:py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-2xl px-6 text-center"
      >
        <h2
          className="text-2xl font-bold tracking-tight md:text-3xl"
          style={{ color: '#1F4E79' }}
        >
          Ready to find your perfect health plan?
        </h2>
        <p className="mt-3 text-base text-slate-500">
          Individual, Family, and Student plans available. Takes less than 5
          minutes.
        </p>
        <div className="mt-8">
          <Link href="/quote">
            <button
              id="cta-start-quote"
              className="inline-flex items-center gap-2 rounded-xl px-8 py-3.5 text-base font-bold text-white shadow-lg transition-all hover:scale-[1.03] hover:shadow-xl active:scale-[0.98]"
              style={{ backgroundColor: '#1F4E79' }}
            >
              Start My Quote
              <ArrowRight className="size-5" />
            </button>
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
