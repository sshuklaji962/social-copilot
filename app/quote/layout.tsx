import { QuoteProvider } from '@/context/QuoteContext';

export default function QuoteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <QuoteProvider>{children}</QuoteProvider>;
}
