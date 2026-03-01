"use client";
import Link from "next/link";
import { useTheme } from "./ThemeProvider";
import { useState } from "react";

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-saffron-200 dark:border-gray-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 group">
            <span className="text-2xl">🙏</span>
            <span className="font-serif text-xl font-semibold text-saffron-700 dark:text-saffron-400 group-hover:text-saffron-600 transition-colors">
              Gita Explorer
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-6">
            <Link href="/chapters" className="text-sm font-medium hover:text-saffron-600 dark:hover:text-saffron-400 transition-colors">
              Chapters
            </Link>
            <Link href="/themes" className="text-sm font-medium hover:text-saffron-600 dark:hover:text-saffron-400 transition-colors">
              Themes
            </Link>
            <Link href="/search" className="text-sm font-medium hover:text-saffron-600 dark:hover:text-saffron-400 transition-colors">
              Search
            </Link>
            <Link href="/favorites" className="text-sm font-medium hover:text-saffron-600 dark:hover:text-saffron-400 transition-colors">
              ♥ Favorites
            </Link>
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-saffron-100 dark:hover:bg-gray-800 transition-colors"
              aria-label="Toggle theme"
            >
              {theme === "light" ? "🌙" : "☀️"}
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-saffron-100 dark:hover:bg-gray-800 transition-colors"
            >
              {theme === "light" ? "🌙" : "☀️"}
            </button>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-2 rounded-lg hover:bg-saffron-100 dark:hover:bg-gray-800"
            >
              <span className="text-xl">{menuOpen ? "✕" : "☰"}</span>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden pb-4 space-y-2">
            {[
              { href: "/chapters", label: "Chapters" },
              { href: "/themes", label: "Themes" },
              { href: "/search", label: "Search" },
              { href: "/favorites", label: "♥ Favorites" },
            ].map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="block px-3 py-2 rounded-lg hover:bg-saffron-100 dark:hover:bg-gray-800 text-sm font-medium"
              >
                {label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
