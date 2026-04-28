import type { Metadata } from 'next';
import { Fraunces, Inter, JetBrains_Mono } from 'next/font/google';
import Header from '@/components/Header';
import ProgressBar from '@/components/ProgressBar';
import Sidebar from '@/components/Sidebar';
import './globals.css';

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  axes: ['opsz'],
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'How It Works. A field guide to invisible machinery.',
    template: '%s · How It Works',
  },
  description:
    'A scroll-driven field guide to invisible machinery. Pinned scenes, animated diagrams, and a writing voice that actually wants you to understand.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} ${jetbrains.variable}`}
    >
      <body>
        <ProgressBar />
        <Header />
        <Sidebar />
        <div className="app-shell">{children}</div>
      </body>
    </html>
  );
}
