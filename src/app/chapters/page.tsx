import { getChapters } from "@/lib/data";
import Link from "next/link";

export default function ChaptersPage() {
  const chapters = getChapters();

  return (
    <div>
      <h1 className="font-serif text-3xl font-bold text-gray-800 dark:text-gray-200 mb-2">
        All 18 Chapters
      </h1>
      <p className="text-gray-600 dark:text-gray-400 mb-8">
        The Bhagavad Gita consists of 18 chapters, each a &quot;Yoga&quot; — a path to spiritual realization.
      </p>

      <div className="space-y-4">
        {chapters.map((ch) => (
          <Link
            key={ch.number}
            href={`/chapter/${ch.number}`}
            className="block bg-white dark:bg-gray-900 rounded-xl border border-saffron-200 dark:border-gray-800 p-5 hover:shadow-lg hover:border-saffron-400 dark:hover:border-saffron-600 transition-all group"
          >
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-saffron-100 dark:bg-saffron-900/30 flex items-center justify-center">
                <span className="font-serif text-xl font-bold text-saffron-600 dark:text-saffron-400">
                  {ch.number}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-1">
                  <h2 className="font-devanagari text-lg font-semibold text-gray-800 dark:text-gray-200 group-hover:text-saffron-600 dark:group-hover:text-saffron-400 transition-colors">
                    {ch.name}
                  </h2>
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    {ch.nameTranslation}
                  </span>
                </div>
                <p className="text-sm font-medium text-saffron-600 dark:text-saffron-400 mb-2">
                  {ch.nameMeaning} · {ch.versesCount} verses
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                  {ch.summary}
                </p>
              </div>
              <span className="text-gray-400 group-hover:text-saffron-500 transition-colors text-xl">
                →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
