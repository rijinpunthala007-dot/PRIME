import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: {
    default: 'PRIME Hydration | The Ultimate Refuel',
    template: '%s | PRIME Hydration'
  },
  description: 'Experience the ultimate hydration with PRIME. Bold flavors, zero added sugar, and packed with electrolytes and BCAAs.',
  keywords: ['PRIME', 'Hydration', 'Energy Drink', 'Logan Paul', 'KSI', 'Electrolytes', 'BCAAs', 'Sports Drink'],
  openGraph: {
    title: 'PRIME Hydration',
    description: 'The Ultimate Refuel. Hydration evolved.',
    type: 'website',
    locale: 'en_US',
    url: 'https://drinkprime.com',
    siteName: 'PRIME',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PRIME Hydration',
    description: 'The Ultimate Refuel.',
  },
  viewport: 'width=device-width, initial-scale=1, maximum-scale=1',
};

import SmoothScroll from '@/components/SmoothScroll';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans`}>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
