import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { galada, hindSiliguri, tiroBangla } from './api/fonts';
import './globals.css';

export const metadata: Metadata = {
  title: 'Bashudha Atelier',
  description: 'Luxury fashion experiences powered by a Gemini stylist.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="bn">
      <body
        className={`bg-bashudha-charcoal text-bashudha-silver antialiased ${hindSiliguri.variable} ${tiroBangla.variable} ${galada.variable}`}
      >
        <div className="parallax-bg" />
        <div className="aura-blob aura-teal" />
        <div className="aura-blob aura-violet" />
        {children}
      </body>
    </html>
  );
}
