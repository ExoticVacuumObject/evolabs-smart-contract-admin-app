import { Inter, Instrument_Sans, Mulish, Noto_Sans_Mono, Roboto_Mono } from 'next/font/google';
import { cn } from '@/lib/utils';

// Replace Geist with Inter as the sans font
const fontSans = Inter({
  subsets: ['latin'],
  variable: '--font-sans'
});

// Replace Geist Mono with Roboto Mono as the mono font
const fontMono = Roboto_Mono({
  subsets: ['latin'],
  variable: '--font-mono'
});

const fontInstrument = Instrument_Sans({
  subsets: ['latin'],
  variable: '--font-instrument'
});

const fontNotoMono = Noto_Sans_Mono({
  subsets: ['latin'],
  variable: '--font-noto-mono'
});

const fontMullish = Mulish({
  subsets: ['latin'],
  variable: '--font-mullish'
});

const fontInter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-inter'
});

export const fontVariables = cn(
  fontSans.variable,
  fontMono.variable,
  fontInstrument.variable,
  fontNotoMono.variable,
  fontMullish.variable,
  fontInter.variable
);