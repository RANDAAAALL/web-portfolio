import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ImageGallery } from "@/components/ui/gallery/image-gallery";
import type { JournalCategory } from "@/lib/values/journal";

export default function JournalCategoryContainer({ category }: { category: JournalCategory }) {
  const { posts, title } = category;
  return (
    <section aria-labelledby="page-title">
      <Link href="/journal" className="text-link back-link">
        <ArrowLeft size={13} aria-hidden="true" /> back to journal
      </Link>
      <ImageGallery
        items={posts.map((post, index) => ({ src: post.src, alt: post.alt, title: `${title} · ${index + 1}` }))}
      />
    </section>
  );
}
