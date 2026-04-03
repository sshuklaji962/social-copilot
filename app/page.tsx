import Navbar from '@/components/landing/Navbar';
import HeroSection from '@/components/landing/HeroSection';
import FeatureHighlights from '@/components/landing/FeatureHighlights';
import TrustIndicators from '@/components/landing/TrustIndicators';

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex flex-1 flex-col">
        <HeroSection />
        <FeatureHighlights />
        <TrustIndicators />
      </main>
      <footer
        className="py-6 text-center text-xs text-white/70"
        style={{ backgroundColor: '#1F4E79' }}
      >
        © {new Date().getFullYear()} InsureWise. All rights reserved. This is a
        demo application — no real insurance policies are issued.
      </footer>
    </>
  );
}
