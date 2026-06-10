import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], weight: ['300', '400', '500', '600', '700', '800', '900'] });

export const metadata: Metadata = {
  title: 'Weacan — Leading Egypt\'s Industrial Transformation',
  description: 'Nefertary Weacan is at the forefront of Egypt\'s industrial transformation, dedicated to revolutionizing the country\'s manufacturing sector through innovation, sustainability, and operational excellence.',
  icons: {
    icon: '/weacan-square-logo.PNG',
  },
  openGraph: {
    title: 'Weacan — Leading Egypt\'s Industrial Transformation',
    description: 'Empowering Egypt\'s economy through advanced manufacturing, cutting-edge technologies, and sustainable practices.',
    images: [{ url: 'https://bolt.new/static/og_default.png' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Weacan — Leading Egypt\'s Industrial Transformation',
    description: 'Empowering Egypt\'s economy through advanced manufacturing, cutting-edge technologies, and sustainable practices.',
    images: [{ url: 'https://bolt.new/static/og_default.png' }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
