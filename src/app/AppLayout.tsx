"use client";

import { usePathname } from 'next/navigation';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const authRoutes = ['/login', '/signup', '/forgot-password'];
  const showLayout = !authRoutes.includes(pathname);

  return (
    <div className="relative flex min-h-screen flex-col">
      {showLayout && <Header />}
      <main className="flex-1">{children}</main>
      {showLayout && <Footer />}
    </div>
  );
}
