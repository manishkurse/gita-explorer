"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { Verse } from "@/lib/data";
import { isFavorite, toggleFavorite, markRead } from "@/lib/favorites";

export function VerseCard({ verse, showFull = false }: { verse: Verse; showFull?: boolean }) {
  const verseKey = `${verse.chapter}:${verse.verse}`;
  const [fav, setFav] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setFav(isFavorite(verseKey));
    if (showFull) markRead(verseKey);
  }, [verseKey, showFull]);

  const handleFav = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const added = toggleFavorite(verseKey);
    setFav(added);
  };

  const content = (
    <div className="group bg-white dark:bg-gray-900 rounded-xl border border-saffron-200 dark:border-gray-800 p-5 sm:p-6 hover:shadow-lg hover:border-saffron-400 dark:hover:border-saffron-600 transition-all duration-300">
      <div className="flex items-start justify-between mb-3">
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-saffron-100 text-saffron-800 dark:bg-saffron-900/30 dark:text-saffron-400">
          Chapter {verse.chapter}, Verse {verse.verse}
        </span>
        {mounted && (
          <button
            onClick={handleFav}
            className="text-lg hover:scale-125 transition-transform"
            aria-label={fav ? "Remove from favorites" : "Add to favorites"}
          >
            {fav ? "❤️" : "🤍"}
          </button>
        )}
      </div>

      {/* Sanskrit */}
      <p className="font-devanagari text-lg sm:text-xl leading-relaxed text-gray-800 dark:text-gray-200 mb-3 whitespace-pre-line">
        {verse.text}
      </p>

      {/* Transliteration */}
      {verse.transliteration && (
        <p className="text-sm italic text-spiritual-600 dark:text-spiritual-400 mb-3 whitespace-pre-line">
          {verse.transliteration}
        </p>
      )}

      {/* Translation */}
      <p className="font-serif text-gray-700 dark:text-gray-300 leading-relaxed">
        {showFull ? verse.translation : verse.translation.slice(0, 200) + (verse.translation.length > 200 ? "..." : "")}
      </p>

      {/* Word meanings - only in full view */}
      {showFull && verse.wordMeanings && (
        <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
          <h4 className="text-sm font-semibold text-saffron-700 dark:text-saffron-400 mb-2">Word Meanings</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">{verse.wordMeanings}</p>
        </div>
      )}

      {/* Commentary - only in full view */}
      {showFull && verse.commentary && (
        <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
          <h4 className="text-sm font-semibold text-saffron-700 dark:text-saffron-400 mb-2">Commentary (Swami Sivananda)</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed whitespace-pre-line">
            {verse.commentary.slice(0, 1000)}{verse.commentary.length > 1000 ? "..." : ""}
          </p>
        </div>
      )}
    </div>
  );

  if (showFull) return content;

  return (
    <Link href={`/verse/${verse.chapter}/${verse.verse}`}>
      {content}
    </Link>
  );
}
