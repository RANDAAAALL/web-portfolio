import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JournalCategoryContainer from "@/components/ui/journal-content/journal-category-container";
import { journalCategories } from "@/lib/values/journal";
import { metadataInfos } from "@/lib/values/metadata";

type CategoryPageProps = { params: Promise<{ category: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return journalCategories.map(({ slug }) => ({ category: slug }));
}

async function getCategory({ params }: CategoryPageProps) {
  const { category: slug } = await params;
  const category = journalCategories.find((entry) => entry.slug === slug);
  if (!category) notFound();
  return category;
}

export async function generateMetadata(props: CategoryPageProps): Promise<Metadata> {
  const { title } = await getCategory(props);
  return metadataInfos.titles.pages.journal(title);
}

export default async function JournalCategoryPage(props: CategoryPageProps) {
  return <JournalCategoryContainer category={await getCategory(props)} />;
}
