import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'EMR SaaS - He thong Benh an Dien tu',
  description: 'He thong quan ly benh an dien tu da co so cho benh vien va phong kham tai Viet Nam',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
