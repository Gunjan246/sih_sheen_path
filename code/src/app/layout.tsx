import '../styles/globals.css';
import { Inter } from 'next/font/google';
import { Metadata, Viewport } from 'next';
import React from 'react';
import HeaderWrapper from '../components/layout/HeaderWrapper';
import I18nClientInit from '../components/layout/I18nClientInit';
import { ThemeProvider } from '@/context/ThemeContext';
// i18n will be imported in client components only

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Sheen Path - Career & Education Advisor',
  description: 'One-Stop Personalized Career & Education Advisor for students',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Sheen Path',
  },
};

export const viewport: Viewport = {
  themeColor: '#14b8a6',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};



export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ThemeProvider>
          <I18nClientInit />
          <div className="min-h-screen flex flex-col bg-white dark:bg-dark-900 text-charcoal-500 dark:text-dark-50 transition-colors duration-200">
            {/* Header with language toggle */}
            <div className="flex-shrink-0">
              <HeaderWrapper />
            </div>
            <main className="flex-grow">
              {children}
            </main>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}