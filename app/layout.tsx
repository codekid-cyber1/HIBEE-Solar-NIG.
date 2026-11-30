import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, DM_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-body',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'HIBEE SOLAR NIG. ENTERPRISES | Reliable Energy, Brighter Tomorrow',
  description:
    'Your Trusted Partner in Solar Energy Solutions (B/N: 3601107). Residential Solar, Commercial Solar, Telecom Power, Water Pumping, Hybrid Inverters, and Lithium & Tubular Batteries across Nigeria.',
  openGraph: {
    title: 'HIBEE SOLAR NIG. ENTERPRISES | Reliable Energy, Brighter Tomorrow',
    description:
      'Engineered solar solutions built for uninterrupted Nigerian power. Call or WhatsApp 08146522221 / 08055051017.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'HIBEE SOLAR NIG. ENTERPRISES | Reliable Energy, Brighter Tomorrow',
    description:
      'Your Trusted Partner in Solar Energy Solutions (B/N: 3601107).',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#F6F7F5] text-[#0F1E2E] antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
