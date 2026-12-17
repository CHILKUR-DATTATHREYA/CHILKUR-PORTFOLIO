import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Chilkur Dattathreya — Full Stack Developer',
  description:
    'Portfolio of Chilkur Dattathreya, a full stack developer building AI-powered applications and thoughtful digital experiences.',
  keywords: [
    'Chilkur Dattathreya',
    'Full Stack Developer',
    'Python',
    'Next.js',
    'AI',
    'Flask',
    'ServiceNow',
  ],
  openGraph: {
    title: 'Chilkur Dattathreya — Full Stack Developer',
    description: 'Building useful products with code, AI and thoughtful design.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}