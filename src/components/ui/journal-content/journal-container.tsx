import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Images } from "lucide-react";
import { EntryDate } from "@/components/ui/entry-date";
import { journalCategories } from "@/lib/values/journal";

export default function JournalContainer() {
  return (
    <section aria-labelledby="page-title">
      <div className="journal-list">
        {journalCategories.map(({ href, title, publishedMonth, posts, preview }) => (
          <Link key={href} href={href} className="journal-entry spotlight-entry">
            <div className="journal-summary">
              <h3 className="item-title">
                {title.replace(/ \d{4}$/, "")} <ArrowUpRight size={13} aria-hidden="true" />
              </h3>
              <div className="journal-meta">
                <EntryDate date={publishedMonth} />
                <span className="journal-count">
                  <Images size={13} aria-hidden="true" />
                  {posts.length}
                  <span className="sr-only"> photos</span>
                </span>
              </div>
            </div>
            {preview && (
              <div className="journal-preview">
                <Image
                  src={preview.src}
                  alt=""
                  fill
                  sizes="(max-width: 639px) calc(100vw - 48px), (min-width: 1024px) 500px, 280px"
                  className="object-cover"
                />
              </div>
            )}
          </Link>
        ))}
      </div>
    </section>
  );
}
