import type { Metadata } from 'next';
import { Poppins, Baloo_Bhai_2 } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/context/ThemeProvider';
import { CartProvider } from '@/context/CartProvider';
import { Toaster } from '@/components/ui/toaster';
import { ScrollToTop } from '@/components/ScrollToTop';
import { FirebaseClientProvider } from '@/firebase/client-provider';
import AppLayout from './AppLayout';

const poppins = Poppins({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-poppins',
  weight: ['400', '700'],
});

const balooBhai2 = Baloo_Bhai_2({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-baloo-bhai-2',
});

export const metadata: Metadata = {
  title: 'FoodieFast - Fast Food Delivery',
  description: 'Your favorite food, delivered fast to your door.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${poppins.variable} ${balooBhai2.variable}`}>
      <body className="font-body antialiased">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <FirebaseClientProvider>
            <CartProvider>
              <AppLayout>
                {children}
              </AppLayout>
              <Toaster />
              <ScrollToTop />
            </CartProvider>
          </FirebaseClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
