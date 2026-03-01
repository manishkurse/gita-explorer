import { getThemes } from "@/lib/data";
import Link from "next/link";

export default function ThemesPage() {
  const themes = getThemes();

  return (
    <div>
      <h1 className="font-serif text-3xl font-bold text-gray-800 dark:text-gray-200 mb-2">
        Explore by Theme
      </h1>
      <p className="text-gray-600 dark:text-gray-400 mb-8">
        Discover the key teachings of the Gita organized by spiritual themes.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {themes.map((theme) => (
          <Link
            key={theme.id}
            href={`/theme/${theme.id}`}
            className="bg-white dark:bg-gray-900 rounded-xl border border-saffron-200 dark:border-gray-800 p-6 hover:shadow-lg hover:border-saffron-400 dark:hover:border-saffron-600 transition-all group"
          >
            <div className="text-3xl mb-3">{theme.icon}</div>
            <h2 className="font-serif text-lg font-semibold text-gray-800 dark:text-gray-200 group-hover:text-saffron-600 dark:group-hover:text-saffron-400 transition-colors mb-1">
              {theme.name}
            </h2>
            <p className="font-devanagari text-sm text-saffron-600 dark:text-saffron-400 mb-2">
              {theme.nameSanskrit}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
              {theme.description}
            </p>
            <span className="inline-block mt-3 text-xs font-medium text-saffron-600 dark:text-saffron-400 bg-saffron-50 dark:bg-saffron-900/20 px-2 py-1 rounded-full">
              {theme.verses.length} verses
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
