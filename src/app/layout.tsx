import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "Plant Store",
  description: "A store for all your plant needs",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <header className="sticky top-0 z-30 backdrop-blur supports-[backdrop-filter]:bg-white/70 bg-white/80 border-b border-zinc-200">
          <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
            <Link href="/" className="text-lg font-semibold tracking-tight">
              Garden Gnome Plant Store
            </Link>
            <nav className="flex items-center gap-3">
              <Link
                href="/"
                className="px-3 py-1.5 rounded-md hover:bg-zinc-100 text-sm"
              >
                Home
              </Link>
              <Link
                href="/admin"
                className="px-3 py-1.5 rounded-md bg-emerald-600 text-white text-sm hover:bg-emerald-700"
              >
                Add Plant
              </Link>
            </nav>
          </div>
        </header>
        {children}
        <footer className="mt-16 border-t border-zinc-200/80 bg-white/70 backdrop-blur">
          <div className="mx-auto max-w-7xl px-4 py-6 text-sm text-zinc-600 flex flex-col sm:flex-row items-center justify-between gap-2">
            <span>
              © {new Date().getFullYear()} Garden Gnome • Plants make spaces
              better
            </span>
            <span className="flex items-center gap-3">
              <a href="/" className="hover:underline">
                Home
              </a>
              <a href="/admin" className="hover:underline">
                Add Plant
              </a>
            </span>
          </div>
        </footer>
      </body>
    </html>
  );
}
