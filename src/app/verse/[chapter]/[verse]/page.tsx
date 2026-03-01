import { getVerse, getChapter, getChapters, getVersesForChapter } from "@/lib/data";
import { VerseCard } from "@/components/VerseCard";
import { ReflectionBox } from "@/components/ReflectionBox";
import Link from "next/link";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  const chapters = getChapters();
  const params: { chapter: string; verse: string }[] = [];
  for (const ch of chapters) {
    const verses = getVersesForChapter(ch.number);
    for (const v of verses) {
      params.push({ chapter: String(v.chapter), verse: String(v.verse) });
    }
  }
  return params;
}

export default async function VersePage({ params }: { params: Promise<{ chapter: string; verse: string }> }) {
  const { chapter: chStr, verse: vStr } = await params;
  const chNum = parseInt(chStr);
  const vNum = parseInt(vStr);
  const verse = getVerse(chNum, vNum);
  const chapter = getChapter(chNum);
  if (!verse || !chapter) notFound();

  const chapterVerses = getVersesForChapter(chNum);
  const currentIdx = chapterVerses.findIndex((v) => v.verse === vNum);
  const prevVerse = currentIdx > 0 ? chapterVerses[currentIdx - 1] : null;
  const nextVerse = currentIdx < chapterVerses.length - 1 ? chapterVerses[currentIdx + 1] : null;

  const verseKey = `${chNum}:${vNum}`;

  return (
    <div className="max-w-3xl mx-auto">
      <Link href={`/chapter/${chNum}`} className="text-sm text-saffron-600 dark:text-saffron-400 hover:underline mb-4 inline-block">
        ← {chapter.name} ({chapter.nameTranslation})
      </Link>

      <VerseCard verse={verse} showFull />

      <div className="mt-6">
        <ReflectionBox verseKey={verseKey} />
      </div>

      {/* Navigation */}
      <div className="flex justify-between mt-8 pt-6 border-t border-gray-200 dark:border-gray-800">
        {prevVerse ? (
          <Link href={`/verse/${chNum}/${prevVerse.verse}`} className="text-saffron-600 dark:text-saffron-400 hover:underline text-sm">
            ← Verse {chNum}:{prevVerse.verse}
          </Link>
        ) : chNum > 1 ? (
          <Link href={`/chapter/${chNum - 1}`} className="text-saffron-600 dark:text-saffron-400 hover:underline text-sm">
            ← Chapter {chNum - 1}
          </Link>
        ) : <div />}
        {nextVerse ? (
          <Link href={`/verse/${chNum}/${nextVerse.verse}`} className="text-saffron-600 dark:text-saffron-400 hover:underline text-sm">
            Verse {chNum}:{nextVerse.verse} →
          </Link>
        ) : chNum < 18 ? (
          <Link href={`/chapter/${chNum + 1}`} className="text-saffron-600 dark:text-saffron-400 hover:underline text-sm">
            Chapter {chNum + 1} →
          </Link>
        ) : <div />}
      </div>
    </div>
  );
}
