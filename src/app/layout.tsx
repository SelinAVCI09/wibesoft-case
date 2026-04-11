import type { Metadata } from 'next';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import QueryProvider from '@/app/QueryProvider';

import './globals.css';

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
    <html lang="tr">
      <body className="flex flex-col min-h-screen m-0 p-0 bg-white text-black">
        <Header />
        <QueryProvider>
          <main className="flex-grow">{children}</main>
        </QueryProvider>
        <Footer />
      </body>
    </html>
  );
}