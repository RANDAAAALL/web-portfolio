import type { Metadata } from "next";
import JournalContainer from "@/components/ui/journal-content/journal-container";
import { pageMetadata } from "@/lib/values/metadata";

export const metadata: Metadata = pageMetadata.journal();

export default function JournalPage() {
  return <JournalContainer />;
}
