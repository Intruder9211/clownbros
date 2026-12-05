import type { Metadata } from 'next';
import LostAtSea from '@/components/not-found/LostAtSea';

export const metadata: Metadata = {
  title: '404: Lost at Sea — ClownBros',
};

export default function NotFound() {
  return <LostAtSea />;
}
