"use client";

import "./globals.css";
import { ThemeProvider } from "next-themes";
import { Inter } from "next/font/google";
import Link from "next/link";
import type { ReactNode } from "react";
import ThemeToggle from "@/components/ThemeToggle";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap"
});

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-slate-900 text-slate-100 antialiased">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <div className="flex min-h-screen flex-col">
            <header className="sticky top-0 z-30 border-b border-slate-800 bg-slate-950/80 backdrop-blur">
              <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
                <Link
                  href="/"
                  className="text-lg font-semibold tracking-tight text-white"
                >
                  Agentic Studio
                </Link>
                <nav className="flex items-center gap-6 text-sm text-slate-300">
                  <Link
                    href="/insights"
                    className="transition hover:text-white"
                  >
                    Insights
                  </Link>
                  <Link
                    href="/roadmap"
                    className="transition hover:text-white"
                  >
                    Roadmap
                  </Link>
                  <Link
                    href="/#contact"
                    className="transition hover:text-white"
                  >
                    Contact
                  </Link>
                  <ThemeToggle />
                </nav>
              </div>
            </header>
            <main className="flex-1">{children}</main>
            <footer className="border-t border-slate-800 bg-slate-950/80">
              <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-6 py-8 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
                <p>&copy; {new Date().getFullYear()} Agentic Studio. All rights reserved.</p>
                <div className="flex gap-4">
                  <Link href="/privacy" className="hover:text-white">
                    Privacy
                  </Link>
                  <Link href="/terms" className="hover:text-white">
                    Terms
                  </Link>
                  <Link
                    href="https://github.com"
                    className="hover:text-white"
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub
                  </Link>
                </div>
              </div>
            </footer>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
