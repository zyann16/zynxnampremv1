import './globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'Zynnxannamprem', description: 'Zynnxannamprem — Tools & Alight Motion Premium' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="id"><body>{children}</body></html>; }
