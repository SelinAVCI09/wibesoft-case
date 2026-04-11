import type { Metadata } from 'next';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import QueryProvider from '@/app/QueryProvider';
import { Inter } from 'next/font/google';

import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-satoshi',
});

export const metadata: Metadata = {
  title: 'Shop.co - E-Commerce',
  description: 'Find clothes that matches your style',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr" className={inter.variable}>
      <body className="flex flex-col min-h-screen m-0 p-0 bg-white text-black font-['var(--font-satoshi)']">
        <Header />
        <QueryProvider>
          <main className="flex-grow">{children}</main>
        </QueryProvider>
        <Footer />
      </body>
    </html>
  );
}