import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Social Media Health Check | Creativism',
  description: 'Get a comprehensive audit of your Instagram, Facebook, and TikTok presence. Receive AI-powered insights and actionable recommendations for your social media strategy.',
  keywords: ['social media', 'audit', 'health check', 'Instagram', 'Facebook', 'TikTok', 'analytics', 'AI'],
  authors: [{ name: 'Creativism' }],
  openGraph: {
    title: 'Social Media Health Check | Creativism',
    description: 'Get a comprehensive audit of your Instagram, Facebook, and TikTok presence.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Social Media Health Check | Creativism',
    description: 'Get a comprehensive audit of your Instagram, Facebook, and TikTok presence.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
