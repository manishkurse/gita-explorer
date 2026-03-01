import { getTheme, getThemes, getThemeVerses } from "@/lib/data";
import { VerseCard } from "@/components/VerseCard";
import Link from "next/link";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return getThemes().map((t) => ({ id: t.id }));
}

export default async function ThemePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const theme = getTheme(id);
  if (!theme) notFound();

  const verses = getThemeVerses(id);

  return (
    <div>
      <Link href="/themes" className="text-sm text-saffron-600 dark:text-saffron-400 hover:underline mb-4 inline-block">
        ← All Themes
      </Link>

      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-3xl">{theme.icon}</span>
          <div>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-gray-800 dark:text-gray-200">
              {theme.name}
            </h1>
            <p className="font-devanagari text-saffron-600 dark:text-saffron-400">
              {theme.nameSanskrit}
            </p>
          </div>
        </div>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          {theme.description}
        </p>
        <p className="text-sm text-saffron-600 dark:text-saffron-400 mt-2 font-medium">
          {verses.length} verses
        </p>
      </div>

      <div className="space-y-4">
        {verses.map((verse) => (
          <VerseCard key={verse.id} verse={verse} />
        ))}
      </div>
    </div>
  );
}
