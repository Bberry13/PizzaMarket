import type { Metadata } from "next";
import { Nunito } from 'next/font/google'
import "./globals.css";

const nunito = Nunito({ 
  subsets: ['cyrillic', 'latin'],
  variable: '--font-nunito',
  weight: ['400', '500', '600', '700', '800', '900'],
})

export const metadata: Metadata = {
  title: "PizzaMarket | Главная",
  description: "Лучшая пицца в городе",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={nunito.variable}>
      <body className="antialiased">
        <main className="min-h-screen">
          {children}
        </main>
        
      </body>
    </html>
  );
}