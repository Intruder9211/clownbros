import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata('contact');

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
