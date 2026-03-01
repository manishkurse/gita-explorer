"use client";
import { useState, useEffect } from "react";
import { getFavorites, getProgress, getAllReflections } from "@/lib/favorites";
import { getVerse, Verse } from "@/lib/data";
import { VerseCard } from "@/components/VerseCard";

export default function FavoritesPage() {
  const [favVerses, setFavVerses] = useState<Verse[]>([]);
  const [progress, setProgress] = useState({ read: 0, total: 701 });
  const [reflectionCount, setReflectionCount] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const favKeys = getFavorites();
    const verses: Verse[] = [];
    for (const key of favKeys) {
      const [ch, vs] = key.split(":").map(Number);
      const v = getVerse(ch, vs);
      if (v) verses.push(v);
    }
    setFavVerses(verses);
    setProgress(getProgress());
    setReflectionCount(Object.keys(getAllReflections()).length);
  }, []);

  if (!mounted) return null;

  const pct = Math.round((progress.read / progress.total) * 100);

  return (
    <div>
      <h1 className="font-serif text-3xl font-bold text-gray-800 dark:text-gray-200 mb-6">
        Your Journey
      </h1>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="bg-white dark:bg-gray-900 rounded-xl border border-saffron-200 dark:border-gray-800 p-5 text-center">
          <div className="text-3xl mb-2">❤️</div>
          <div className="text-2xl font-bold text-saffron-600 dark:text-saffron-400">{favVerses.length}</div>
          <div className="text-sm text-gray-500 dark:text-gray-400">Favorite Verses</div>
        </div>
        <div className="bg-white dark:bg-gray-900 rounded-xl border border-saffron-200 dark:border-gray-800 p-5 text-center">
          <div className="text-3xl mb-2">📝</div>
          <div className="text-2xl font-bold text-saffron-600 dark:text-saffron-400">{reflectionCount}</div>
          <div className="text-sm text-gray-500 dark:text-gray-400">Reflections Written</div>
        </div>
        <div className="bg-white dark:bg-gray-900 rounded-xl border border-saffron-200 dark:border-gray-800 p-5 text-center">
          <div className="text-3xl mb-2">📖</div>
          <div className="text-2xl font-bold text-saffron-600 dark:text-saffron-400">{progress.read}/{progress.total}</div>
          <div className="text-sm text-gray-500 dark:text-gray-400">Verses Read ({pct}%)</div>
          <div className="mt-2 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-saffron-500 rounded-full transition-all duration-500"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Favorite Verses */}
      {favVerses.length > 0 ? (
        <div className="space-y-4">
          <h2 className="font-serif text-xl font-semibold text-gray-800 dark:text-gray-200">
            Favorite Verses
          </h2>
          {favVerses.map((verse) => (
            <VerseCard key={verse.id} verse={verse} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-4xl mb-4">🕉️</p>
          <p className="text-gray-500 dark:text-gray-400">No favorite verses yet.</p>
          <p className="text-sm text-gray-400 dark:text-gray-500 mt-2">
            Click the heart icon on any verse to save it here.
          </p>
        </div>
      )}
    </div>
  );
}
