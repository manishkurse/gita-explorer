import chaptersData from "../../data/chapters.json";
import versesData from "../../data/verses.json";
import themesData from "../../data/themes.json";

export interface Chapter {
  number: number;
  name: string;
  nameTranslation: string;
  nameMeaning: string;
  nameTransliterated: string;
  summary: string;
  versesCount: number;
}

export interface Verse {
  id: number;
  chapter: number;
  verse: number;
  text: string;
  transliteration: string;
  wordMeanings: string;
  translation: string;
  commentary: string;
}

export interface Theme {
  id: string;
  name: string;
  nameSanskrit: string;
  description: string;
  icon: string;
  verses: { chapter: number; verse: number }[];
}

export function getChapters(): Chapter[] {
  return chaptersData as Chapter[];
}

export function getChapter(num: number): Chapter | undefined {
  return (chaptersData as Chapter[]).find((c) => c.number === num);
}

export function getVerses(): Verse[] {
  return versesData as Verse[];
}

export function getVersesForChapter(chapterNum: number): Verse[] {
  return (versesData as Verse[]).filter((v) => v.chapter === chapterNum);
}

export function getVerse(chapter: number, verse: number): Verse | undefined {
  return (versesData as Verse[]).find(
    (v) => v.chapter === chapter && v.verse === verse
  );
}

export function getThemes(): Theme[] {
  return themesData.themes as Theme[];
}

export function getTheme(id: string): Theme | undefined {
  return (themesData.themes as Theme[]).find((t) => t.id === id);
}

export function getThemeVerses(themeId: string): Verse[] {
  const theme = getTheme(themeId);
  if (!theme) return [];
  return theme.verses
    .map((ref) => getVerse(ref.chapter, ref.verse))
    .filter((v): v is Verse => v !== undefined);
}

export function getDailyShloka(): Verse {
  const all = versesData as Verse[];
  // Use day of year as seed for daily rotation
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const diff = now.getTime() - start.getTime();
  const dayOfYear = Math.floor(diff / (1000 * 60 * 60 * 24));
  return all[dayOfYear % all.length];
}

export function searchVerses(query: string): Verse[] {
  const q = query.toLowerCase().trim();
  if (!q) return [];

  // Check for chapter:verse format
  const chapterVerseMatch = q.match(/^(\d+)[:\.](\d+)$/);
  if (chapterVerseMatch) {
    const ch = parseInt(chapterVerseMatch[1]);
    const vs = parseInt(chapterVerseMatch[2]);
    const verse = getVerse(ch, vs);
    return verse ? [verse] : [];
  }

  const all = versesData as Verse[];
  return all.filter(
    (v) =>
      v.translation.toLowerCase().includes(q) ||
      v.transliteration.toLowerCase().includes(q) ||
      v.text.includes(q) ||
      v.wordMeanings.toLowerCase().includes(q)
  );
}
