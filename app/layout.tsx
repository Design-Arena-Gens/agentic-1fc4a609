import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Male Mahadeshwara Swamy - Devotional Art',
  description: 'Ultra-realistic, cinematic devotional image of Male Mahadeshwara Swamy in MM Hills at sunrise',
  icons: { icon: '/favicon.ico' },
  openGraph: {
    title: 'Male Mahadeshwara Swamy - Devotional Art',
    description: 'A cinematic devotional portrayal in warm sunrise light',
    type: 'website'
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
