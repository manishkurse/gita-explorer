"use client";

export interface Reflection {
  note: string;
  updatedAt: string;
}

const FAVORITES_KEY = "gita-favorites";
const REFLECTIONS_KEY = "gita-reflections";
const PROGRESS_KEY = "gita-progress";

export function getFavorites(): string[] {
  if (typeof window === "undefined") return [];
  const raw = localStorage.getItem(FAVORITES_KEY);
  return raw ? JSON.parse(raw) : [];
}

export function toggleFavorite(verseKey: string): boolean {
  const favs = getFavorites();
  const idx = favs.indexOf(verseKey);
  if (idx >= 0) {
    favs.splice(idx, 1);
  } else {
    favs.push(verseKey);
  }
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favs));
  return idx < 0; // true if added
}

export function isFavorite(verseKey: string): boolean {
  return getFavorites().includes(verseKey);
}

export function getReflection(verseKey: string): Reflection | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(REFLECTIONS_KEY);
  const all = raw ? JSON.parse(raw) : {};
  return all[verseKey] || null;
}

export function saveReflection(verseKey: string, note: string): void {
  const raw = localStorage.getItem(REFLECTIONS_KEY);
  const all = raw ? JSON.parse(raw) : {};
  if (note.trim()) {
    all[verseKey] = { note, updatedAt: new Date().toISOString() };
  } else {
    delete all[verseKey];
  }
  localStorage.setItem(REFLECTIONS_KEY, JSON.stringify(all));
}

export function getAllReflections(): Record<string, Reflection> {
  if (typeof window === "undefined") return {};
  const raw = localStorage.getItem(REFLECTIONS_KEY);
  return raw ? JSON.parse(raw) : {};
}

export function markRead(verseKey: string): void {
  const raw = localStorage.getItem(PROGRESS_KEY);
  const all: string[] = raw ? JSON.parse(raw) : [];
  if (!all.includes(verseKey)) {
    all.push(verseKey);
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(all));
  }
}

export function getReadVerses(): string[] {
  if (typeof window === "undefined") return [];
  const raw = localStorage.getItem(PROGRESS_KEY);
  return raw ? JSON.parse(raw) : [];
}

export function getProgress(): { read: number; total: number } {
  const read = getReadVerses().length;
  return { read, total: 701 };
}
