import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Sidebar from "../components/Sidebar";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Acessibilidade nos Games Modernos",
  description: "Plataforma educativa sobre configurações de acessibilidade em videogames modernos",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-screen">
        {/* Fundo escuro com detalhes rosa/roxo (não altera globals.css) */}
        <main className="min-h-screen w-full relative overflow-hidden bg-gradient-to-br from-[#030312] via-[#12021b] to-[#050513]">
          {/* detalhes decorativos */}
          <div className="absolute -right-20 top-12 w-96 h-96 bg-pink-500 rounded-full opacity-20 blur-3xl pointer-events-none"></div>
          <div className="absolute -left-24 bottom-16 w-80 h-80 bg-violet-600 rounded-full opacity-18 blur-2xl pointer-events-none"></div>
          {/* Layout: Sidebar + Conteúdo */}
          <div className="min-h-[calc(100vh-4rem)] grid grid-cols-[16rem_1fr]">
            <Sidebar />

            <div className="w-full">
              {/* Navbar dentro da coluna de conteúdo */}
              <header className="flex h-12 w-full items-center bg-transparent px-4 text-white/80 backdrop-blur-sm shadow-none"></header>

              {/* Conteúdo principal */}
              <section className="w-full p-6">
                <div className="text-white [&_a]:text-white/90 [&_a]:hover:text-pink-200 [&_a]:active:text-pink-300 [&_a]:focus-visible:text-pink-300 [&_h2]:text-pink-300 [&_h3]:text-pink-200 [&_strong]:text-pink-300 [&_button]:active:bg-pink-600 [&_article]:active:border-pink-500">
                  {children}
                </div>
              </section>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}