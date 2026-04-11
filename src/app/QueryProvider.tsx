'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState } from 'react';
import { client } from '@/api/generated/requests/client.gen';

// Wibesoft'un dokümanda özellikle belirttiği daha stabil API adresini kullanıyoruz
client.setConfig({
  baseUrl: process.env.NEXT_PUBLIC_API_URL || 'https://fakestoreapiserver.reactbd.org/api',
  throwOnError: true // Hata durumunda uygulamanın çökmesini engelleyip ekranda hata UI'ı gösterir
});

export default function QueryProvider({ children }: { children: React.ReactNode }) {
  // Her render'da yeni bir instance oluşmasını engellemek için useState kullanıyoruz
  const [queryClient] = useState(() => new QueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
}