import type { Metadata } from 'next';

import './globals.css';

export const metadata: Metadata = {
  title: 'Clan Manager',
  description: 'Clan roster management app built with Next.js + Supabase'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
