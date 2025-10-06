
import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'TRiPYpro',
  description: 'Smart urban itineraries & guides for Saudi cities.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <div className="container py-6">
          <header className="flex items-center justify-between mb-8">
            <h1 className="text-2xl font-semibold">TRiPY<span className="text-tripy.turquoise">pro</span></h1>
            <nav className="flex gap-3">
              <a className="btn" href="/">الرئيسية</a>
              <a className="btn" href="/itinerary">مولّد المسارات</a>
              <a className="btn" href="/library">مكتبتي</a>
              <a className="btn" href="/account">حسابي</a>
            </nav>
          </header>
          {children}
        </div>
      </body>
    </html>
  );
}
