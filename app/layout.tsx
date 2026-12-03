import type { Metadata } from 'next';
import '@/styles/globals.css';
import '@/styles/jarvis.css';

export const metadata: Metadata = {
  title: 'JARVIS | Personal command center',
  description: 'A little more intention. A little less friction.',
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body>{children}</body>
    </html>
  );
}
