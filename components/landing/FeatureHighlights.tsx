'use client';

import { motion } from 'framer-motion';
import { Bot, Zap, FileDown } from 'lucide-react';

const features = [
  {
    icon: <Bot className="size-7" />,
    title: 'AI Recommendation',
    description:
      'Gemini AI analyzes your health profile and recommends the perfect coverage plan with full reasoning.',
  },
  {
    icon: <Zap className="size-7" />,
    title: 'Instant Quote',
    description:
      'Get a detailed premium breakdown with all loadings, discounts, and GST calculated in real time.',
  },
  {
    icon: <FileDown className="size-7" />,
    title: 'PDF Policy Document',
    description:
      'Download a professional 6-page corporate-style quote document ready to share or archive.',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function FeatureHighlights() {
  return (
    <section id="features-section" className="py-16 md:py-24" style={{ backgroundColor: '#f8fafc' }}>
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={containerVariants}
          className="grid gap-6 md:grid-cols-3 md:gap-8"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={cardVariants}
              className="group rounded-2xl bg-white p-8 text-center shadow-sm transition-shadow hover:shadow-md"
            >
              <div
                className="mx-auto mb-5 flex size-16 items-center justify-center rounded-full"
                style={{ backgroundColor: '#E8F4FD', color: '#1F4E79' }}
              >
                {feature.icon}
              </div>
              <h3
                className="mb-3 text-lg font-bold"
                style={{ color: '#1F4E79' }}
              >
                {feature.title}
              </h3>
              <p className="text-sm leading-relaxed text-slate-500">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
