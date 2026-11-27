import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Balka Vishal — Building beyond the obvious', description: 'Computer Science Engineer exploring Python, backend systems, data pipelines and AI-powered applications.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
