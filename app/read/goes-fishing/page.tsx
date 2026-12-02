import type { Metadata } from 'next';
import Reader from './Reader';

export const metadata: Metadata = {
  title: 'Christebob Goes Fishing | Scroll and Read',
  description:
    'Read Christebob Goes Fishing one page at a time. Swipe up to turn the page.',
  alternates: { canonical: '/read/goes-fishing' },
  openGraph: {
    title: 'Christebob Goes Fishing',
    description: 'Swipe up to turn the page.',
    images: [{ url: '/books/goes-fishing/spread-01.jpg', width: 2400, height: 1350 }],
  },
};

export default function Page() {
  return <Reader />;
}
