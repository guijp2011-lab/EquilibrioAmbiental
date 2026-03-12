import type {Metadata} from 'next';
// Build hash update: 2026-03-10-1513
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

export const metadata: Metadata = {
  title: 'Equilíbrio Ambiental | Controle de Pragas e Sanitização',
  description: 'Soluções profissionais de dedetização e sanitização com responsabilidade ambiental.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="pt-BR" className={`${inter.variable}`} suppressHydrationWarning>
      <body className="font-sans antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
