import { getChapter, getChapters, getVersesForChapter } from "@/lib/data";
import { VerseCard } from "@/components/VerseCard";
import Link from "next/link";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return getChapters().map((ch) => ({ num: String(ch.number) }));
}

export default async function ChapterPage({ params }: { params: Promise<{ num: string }> }) {
  const { num } = await params;
  const chapterNum = parseInt(num);
  const chapter = getChapter(chapterNum);
  if (!chapter) notFound();

  const verses = getVersesForChapter(chapterNum);
  const prevCh = chapterNum > 1 ? chapterNum - 1 : null;
  const nextCh = chapterNum < 18 ? chapterNum + 1 : null;

  return (
    <div>
      <div className="mb-8">
        <Link href="/chapters" className="text-sm text-saffron-600 dark:text-saffron-400 hover:underline mb-4 inline-block">
          ← All Chapters
        </Link>
        <div className="flex items-center gap-3 mb-2">
          <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-saffron-100 dark:bg-saffron-900/30 font-serif font-bold text-saffron-600 dark:text-saffron-400">
            {chapter.number}
          </span>
          <div>
            <h1 className="font-devanagari text-2xl sm:text-3xl font-bold text-gray-800 dark:text-gray-200">
              {chapter.name}
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {chapter.nameTranslation} — {chapter.nameMeaning}
            </p>
          </div>
        </div>
        <p className="text-gray-600 dark:text-gray-400 mt-4 leading-relaxed text-sm">
          {chapter.summary}
        </p>
        <p className="text-sm text-saffron-600 dark:text-saffron-400 mt-2 font-medium">
          {chapter.versesCount} verses
        </p>
      </div>

      <div className="space-y-4">
        {verses.map((verse) => (
          <VerseCard key={verse.id} verse={verse} />
        ))}
      </div>

      {/* Navigation */}
      <div className="flex justify-between mt-8 pt-6 border-t border-gray-200 dark:border-gray-800">
        {prevCh ? (
          <Link href={`/chapter/${prevCh}`} className="text-saffron-600 dark:text-saffron-400 hover:underline">
            ← Chapter {prevCh}
          </Link>
        ) : <div />}
        {nextCh ? (
          <Link href={`/chapter/${nextCh}`} className="text-saffron-600 dark:text-saffron-400 hover:underline">
            Chapter {nextCh} →
          </Link>
        ) : <div />}
      </div>
    </div>
  );
}
