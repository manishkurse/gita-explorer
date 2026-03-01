"use client";
import { useState } from "react";
import { searchVerses, Verse } from "@/lib/data";
import { VerseCard } from "@/components/VerseCard";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Verse[]>([]);
  const [searched, setSearched] = useState(false);

  const handleSearch = (q: string) => {
    setQuery(q);
    if (q.trim().length >= 2) {
      setResults(searchVerses(q).slice(0, 50));
      setSearched(true);
    } else {
      setResults([]);
      setSearched(false);
    }
  };

  return (
    <div>
      <h1 className="font-serif text-3xl font-bold text-gray-800 dark:text-gray-200 mb-2">
        Search the Gita
      </h1>
      <p className="text-gray-600 dark:text-gray-400 mb-6">
        Search across translations, transliterations, and word meanings. Try &quot;2:47&quot; for a specific verse.
      </p>

      <div className="relative mb-8">
        <input
          type="text"
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
          placeholder="Search verses... (e.g., 'dharma', 'action', '2:47')"
          className="w-full px-5 py-3 rounded-xl bg-white dark:bg-gray-900 border-2 border-saffron-200 dark:border-gray-700 focus:border-saffron-400 dark:focus:border-saffron-500 focus:outline-none text-lg"
          autoFocus
        />
        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xl">🔍</span>
      </div>

      {searched && (
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
          {results.length} {results.length === 1 ? "result" : "results"} found
          {results.length === 50 && " (showing first 50)"}
        </p>
      )}

      <div className="space-y-4">
        {results.map((verse) => (
          <VerseCard key={verse.id} verse={verse} />
        ))}
      </div>

      {searched && results.length === 0 && (
        <div className="text-center py-12">
          <p className="text-4xl mb-4">🕉️</p>
          <p className="text-gray-500 dark:text-gray-400">No verses found for &quot;{query}&quot;</p>
          <p className="text-sm text-gray-400 dark:text-gray-500 mt-2">
            Try different keywords or use chapter:verse format (e.g., 2:47)
          </p>
        </div>
      )}
    </div>
  );
}
