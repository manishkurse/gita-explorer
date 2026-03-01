import type { Metadata } from "next";
import { Inter, Noto_Sans_Devanagari, Noto_Serif } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Navbar } from "@/components/Navbar";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  variable: "--font-devanagari",
  weight: ["400", "500", "600", "700"],
});
const notoSerif = Noto_Serif({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Gita Explorer — Bhagavad Gita",
  description: "Explore the timeless wisdom of the Bhagavad Gita — all 18 chapters and 700 shlokas with Sanskrit, transliteration, and English translation.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${notoDevanagari.variable} ${notoSerif.variable} font-sans antialiased`}>
        <ThemeProvider>
          <div className="min-h-screen bg-cream-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-300">
            <Navbar />
            <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              {children}
            </main>
            <footer className="text-center py-8 text-sm text-gray-500 dark:text-gray-400 border-t border-gray-200 dark:border-gray-800">
              <p className="font-devanagari text-lg mb-1">ॐ तत्सत्</p>
              <p>Gita Explorer — The eternal wisdom of the Bhagavad Gita</p>
            </footer>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
