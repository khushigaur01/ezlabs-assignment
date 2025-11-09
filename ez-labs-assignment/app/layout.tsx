import './globals.css';
import { ReactNode } from 'react';
import ThemeToggle from '@/components/ThemeToggle';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-100 transition-colors duration-500">
        <ThemeToggle />
        {children}
      </body>
    </html>
  );
}
