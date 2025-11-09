import type {Metadata} from 'next';
import './globals.css';
import { CartProvider } from '@/contexts/cart-context';
import { Toaster } from "@/components/ui/toaster";
import { StoreHeader } from '@/components/store-header';

export const metadata: Metadata = {
  title: 'malotec.shop - Mobile & Electronics Store',
  description: 'Your one-stop shop for mobiles, accessories, and electronics in Pakistan.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=PT+Sans:ital,wght@0,400;0,700;1,400;1,700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased min-h-screen flex flex-col">
        <CartProvider>
          <StoreHeader />
          <main className="flex-grow">{children}</main>
          <Toaster />
        </CartProvider>
      </body>
    </html>
  );
}
