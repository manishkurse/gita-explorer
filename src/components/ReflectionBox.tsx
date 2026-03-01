"use client";
import { useState, useEffect } from "react";
import { getReflection, saveReflection } from "@/lib/favorites";

export function ReflectionBox({ verseKey }: { verseKey: string }) {
  const [note, setNote] = useState("");
  const [saved, setSaved] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const existing = getReflection(verseKey);
    if (existing) setNote(existing.note);
  }, [verseKey]);

  const handleSave = () => {
    saveReflection(verseKey, note);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  if (!mounted) return null;

  return (
    <div className="bg-spiritual-50 dark:bg-gray-800/50 rounded-xl p-5 border border-spiritual-200 dark:border-gray-700">
      <h3 className="text-sm font-semibold text-spiritual-700 dark:text-spiritual-400 mb-3">
        📝 Personal Reflection
      </h3>
      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Write your thoughts on this shloka..."
        className="w-full h-24 p-3 rounded-lg bg-white dark:bg-gray-900 border border-spiritual-200 dark:border-gray-700 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-saffron-400"
      />
      <div className="flex items-center justify-between mt-2">
        <button
          onClick={handleSave}
          className="px-4 py-1.5 bg-saffron-500 hover:bg-saffron-600 text-white text-sm rounded-lg transition-colors"
        >
          Save
        </button>
        {saved && (
          <span className="text-sm text-green-600 dark:text-green-400">✓ Saved</span>
        )}
      </div>
    </div>
  );
}
