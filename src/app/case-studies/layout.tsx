import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata('case-studies');

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
