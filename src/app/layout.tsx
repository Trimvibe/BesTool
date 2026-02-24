import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "BesTool | Your All-in-One File Utility",
  description: "Compress, merge, split PDFs, convert images and more with BesTool.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>
        <div className="relative min-h-screen">
          <header className="sticky top-0 z-50 w-full border-b border-white/10 glass">
            <div className="max-w-7xl mx-auto flex h-20 items-center justify-between px-6 sm:px-8">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-xl bg-blue-600 flex items-center justify-center font-bold text-white shadow-lg shadow-blue-500/20">
                  B
                </div>
                <span className="text-2xl font-bold tracking-tight bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300 bg-clip-text text-transparent">
                  BesTool
                </span>
              </div>
              <nav className="flex items-center gap-6 md:gap-10">
                <a href="/" className="text-sm font-medium hover:text-blue-500 transition-colors">Home</a>
                <a href="/#tools" className="text-sm font-medium hover:text-blue-500 transition-colors">Tools</a>
                <a href="/about" className="text-sm font-medium hover:text-blue-500 transition-colors">About</a>
              </nav>
            </div>
          </header>
          <main className="w-full flex-grow">{children}</main>
          <footer className="mt-20 border-t border-white/10 py-12 glass">
            <div className="max-w-7xl mx-auto px-4 text-center text-sm text-slate-500">
              <p>© {new Date().getFullYear()} BesTool. Built for performance.</p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
