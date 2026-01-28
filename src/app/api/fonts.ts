import { Galada, Hind_Siliguri, Tiro_Bangla } from 'next/font/google';

export const hindSiliguri = Hind_Siliguri({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-hind-siliguri',
});

export const tiroBangla = Tiro_Bangla({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-tiro-bangla',
});

export const galada = Galada({
  subsets: ['latin'],
  weight: ['400'],
  display: 'swap',
  variable: '--font-galada',
});
