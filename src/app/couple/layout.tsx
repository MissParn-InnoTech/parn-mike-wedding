import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'For Parn & Mike',
  robots: { index: false, follow: false },
}

export default function CoupleLayout({ children }: { children: React.ReactNode }) {
  return children
}
