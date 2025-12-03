// app/layout.tsx
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Footer from './components/layouts/Footer';
import { Providers } from './Providers';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'CV Website',
  description: 'Professional CV built with Next.js',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className="scroll-smooth">
      <body className={`${inter.className} antialiased bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100`}>
        {/* Background pattern */}
        <div className="fixed inset-0 -z-10 
          bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] 
          from-gray-100/50 to-transparent 
          dark:from-gray-800/20 dark:to-transparent" 
        />
        
        <Providers>
          <div className="relative z-10 min-h-screen flex flex-col">
            <main className="flex-grow">
              {children}
            </main>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}