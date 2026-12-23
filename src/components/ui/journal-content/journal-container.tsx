import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { journalCategories } from "@/lib/values/journal";

export default function JournalContainer() {
  return (
    <section aria-labelledby="page-title">
      <div className="journal-list">
        {journalCategories.map(({ href, title, description, preview }) => (
          <Link key={href} href={href} className="journal-entry spotlight-entry">
            <div>
              <h3 className="item-title">
                {title} <ArrowUpRight size={13} aria-hidden="true" />
              </h3>
              <p className="item-meta">{description}</p>
            </div>
            {preview && (
              <div className="journal-preview">
                <Image
                  src={preview.src}
                  alt={title}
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
