import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'DFA Nasi Ayam Kampus Simulator',
  description: 'Simulasi Deterministic Finite Automata untuk pemesanan Nasi Ayam Kampus',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
