import { getDailyShloka, getChapters, getThemes } from "@/lib/data";
import { VerseCard } from "@/components/VerseCard";
import Link from "next/link";

export default function Home() {
  const daily = getDailyShloka();
  const chapters = getChapters();
  const themes = getThemes();

  return (
    <div className="space-y-12">
      {/* Hero */}
      <section className="text-center py-8 sm:py-12">
        <h1 className="font-devanagari text-4xl sm:text-5xl font-bold text-saffron-700 dark:text-saffron-400 mb-2">
          श्रीमद्भगवद्गीता
        </h1>
        <h2 className="font-serif text-2xl sm:text-3xl text-gray-700 dark:text-gray-300 mb-4">
          Bhagavad Gita Explorer
        </h2>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
          Explore the timeless wisdom of the Bhagavad Gita — all 18 chapters and 701 shlokas
          with Sanskrit text, transliteration, and English translations.
        </p>
        <div className="flex flex-wrap gap-4 justify-center mt-6">
          <Link
            href="/chapters"
            className="px-6 py-2.5 bg-saffron-500 hover:bg-saffron-600 text-white rounded-lg font-medium transition-colors"
          >
            Browse Chapters
          </Link>
          <Link
            href="/search"
            className="px-6 py-2.5 border border-saffron-400 text-saffron-700 dark:text-saffron-400 hover:bg-saffron-50 dark:hover:bg-saffron-900/20 rounded-lg font-medium transition-colors"
          >
            Search Verses
          </Link>
        </div>
      </section>

      {/* Daily Shloka */}
      <section>
        <div className="flex items-center gap-2 mb-4">
          <span className="text-2xl">🌅</span>
          <h3 className="font-serif text-xl font-semibold text-gray-800 dark:text-gray-200">
            Today&apos;s Shloka
          </h3>
        </div>
        <VerseCard verse={daily} />
      </section>

      {/* Quick Chapters */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="text-2xl">📖</span>
            <h3 className="font-serif text-xl font-semibold text-gray-800 dark:text-gray-200">
              18 Chapters
            </h3>
          </div>
          <Link href="/chapters" className="text-sm text-saffron-600 hover:text-saffron-700 dark:text-saffron-400">
            View all →
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {chapters.map((ch) => (
            <Link
              key={ch.number}
              href={`/chapter/${ch.number}`}
              className="bg-white dark:bg-gray-900 rounded-lg border border-saffron-200 dark:border-gray-800 p-3 hover:shadow-md hover:border-saffron-400 dark:hover:border-saffron-600 transition-all text-center group"
            >
              <div className="text-2xl font-serif font-bold text-saffron-600 dark:text-saffron-400 group-hover:scale-110 transition-transform">
                {ch.number}
              </div>
              <div className="font-devanagari text-sm text-gray-700 dark:text-gray-300 mt-1 truncate">
                {ch.name}
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-500 mt-0.5">
                {ch.versesCount} verses
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Themes */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🎯</span>
            <h3 className="font-serif text-xl font-semibold text-gray-800 dark:text-gray-200">
              Explore by Theme
            </h3>
          </div>
          <Link href="/themes" className="text-sm text-saffron-600 hover:text-saffron-700 dark:text-saffron-400">
            View all →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {themes.slice(0, 8).map((theme) => (
            <Link
              key={theme.id}
              href={`/theme/${theme.id}`}
              className="bg-white dark:bg-gray-900 rounded-lg border border-saffron-200 dark:border-gray-800 p-4 hover:shadow-md hover:border-saffron-400 dark:hover:border-saffron-600 transition-all group"
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xl">{theme.icon}</span>
                <span className="font-medium text-gray-800 dark:text-gray-200 group-hover:text-saffron-600 dark:group-hover:text-saffron-400 transition-colors">
                  {theme.name}
                </span>
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2">
                {theme.description}
              </p>
              <span className="text-xs text-saffron-600 dark:text-saffron-400 mt-2 inline-block">
                {theme.verses.length} verses
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
