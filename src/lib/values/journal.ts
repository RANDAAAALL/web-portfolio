import { formatCategoryName } from "@/lib/helper/format-category-name";

type JournalPost = {
  id: number;
  src: string;
  alt: string;
  preview?: boolean;
};

const journalPosts = {
  AWS_community_day_2026: [
    {
      id: 1,
      src: "/aws_community_day/aws_community_day_1.webp",
      alt: "aws_community_day_1",
    },
    {
      id: 2,
      src: "/aws_community_day/aws_community_day_2.webp",
      alt: "aws_community_day_2",
    },
    {
      id: 3,
      src: "/aws_community_day/aws_community_day_3.webp",
      alt: "aws_community_day_3",
    },
    {
      id: 4,
      src: "/aws_community_day/aws_community_day_4.webp",
      alt: "aws_community_day_4",
    },
    {
      id: 5,
      src: "/aws_community_day/aws_community_day_5.webp",
      alt: "aws_community_day_5",
    },
    {
      id: 6,
      src: "/aws_community_day/aws_community_day_6.webp",
      alt: "aws_community_day_6",
    },
    {
      id: 7,
      src: "/aws_community_day/aws_community_day_7.webp",
      alt: "aws_community_day_7",
    },
    {
      id: 8,
      src: "/aws_community_day/aws_community_day_8.webp",
      alt: "aws_community_day_8",
    },
    {
      id: 9,
      src: "/aws_community_day/aws_community_day_9.webp",
      alt: "aws_community_day_9",
    },
    {
      id: 10,
      src: "/aws_community_day/aws_community_day_10.webp",
      alt: "aws_community_day_10",
    },
    {
      id: 11,
      src: "/aws_community_day/aws_community_day_11.webp",
      alt: "aws_community_day_11",
    },
    {
      id: 12,
      src: "/aws_community_day/aws_community_day_12.webp",
      alt: "aws_community_day_12",
    },
  ],
  build_with_ai_2026: [
    {
      id: 1,
      src: "/build_with_ai/build_with_ai_1.webp",
      alt: "build_with_ai_1",
    },
    {
      id: 2,
      src: "/build_with_ai/build_with_ai_2.webp",
      alt: "build_with_ai_2",
    },
    {
      id: 3,
      src: "/build_with_ai/build_with_ai_3.webp",
      alt: "build_with_ai_3",
    },
    {
      id: 4,
      src: "/build_with_ai/build_with_ai_4.webp",
      alt: "build_with_ai_4",
    },
    {
      id: 5,
      src: "/build_with_ai/build_with_ai_5.webp",
      alt: "build_with_ai_5",
    },
    {
      id: 6,
      src: "/build_with_ai/build_with_ai_6.webp",
      alt: "build_with_ai_6",
    },
    {
      id: 7,
      src: "/build_with_ai/build_with_ai_7.webp",
      alt: "build_with_ai_7",
    },
    {
      id: 8,
      src: "/build_with_ai/build_with_ai_8.webp",
      alt: "build_with_ai_8",
    },
    {
      id: 9,
      src: "/build_with_ai/build_with_ai_9.webp",
      alt: "build_with_ai_9",
    },
    {
      id: 10,
      src: "/build_with_ai/build_with_ai_10.webp",
      alt: "build_with_ai_10",
    },
    {
      id: 11,
      src: "/build_with_ai/build_with_ai_11.webp",
      alt: "build_with_ai_11",
    },
  ],
  AWS_cloud_catchup_2026: [
    {
      id: 1,
      src: "/aws_cloud_catchup/aws_cloud_catchup_2.webp",
      alt: "aws_cloud_catchup_2",
    },
    {
      id: 2,
      src: "/aws_cloud_catchup/aws_cloud_catchup_1.webp",
      alt: "aws_cloud_catchup_1",
    },
    {
      id: 3,
      src: "/aws_cloud_catchup/aws_cloud_catchup_3.webp",
      alt: "aws_cloud_catchup_3",
    },
    {
      id: 4,
      src: "/aws_cloud_catchup/aws_cloud_catchup_4.webp",
      alt: "aws_cloud_catchup_4",
    },
    {
      id: 5,
      src: "/aws_cloud_catchup/aws_cloud_catchup_5.webp",
      alt: "aws_cloud_catchup_5",
    },
  ],
  devfest_davao_2025: [
    {
      id: 1,
      src: "/devfest_davao/devfest_davao_1.webp",
      alt: "devfest_davao_1",
    },
    {
      id: 2,
      src: "/devfest_davao/devfest_davao_2.webp",
      alt: "devfest_davao_2",
    },
    {
      id: 3,
      src: "/devfest_davao/devfest_davao_3.webp",
      alt: "devfest_davao_3",
      preview: true,
    },
    {
      id: 4,
      src: "/devfest_davao/devfest_davao_4.webp",
      alt: "devfest_davao_4",
    },
    {
      id: 5,
      src: "/devfest_davao/devfest_davao_5.webp",
      alt: "devfest_davao_5",
    },
    {
      id: 6,
      src: "/devfest_davao/devfest_davao_6.webp",
      alt: "devfest_davao_6",
    },
    {
      id: 7,
      src: "/devfest_davao/devfest_davao_7.webp",
      alt: "devfest_davao_7",
    },
    {
      id: 8,
      src: "/devfest_davao/devfest_davao_8.webp",
      alt: "devfest_davao_8",
    },
    {
      id: 9,
      src: "/devfest_davao/devfest_davao_9.webp",
      alt: "devfest_davao_9",
    },
    {
      id: 10,
      src: "/devfest_davao/devfest_davao_10.webp",
      alt: "devfest_davao_10",
    },
    {
      id: 11,
      src: "/devfest_davao/devfest_davao_11.webp",
      alt: "devfest_davao_11",
    },
  ],
  davao_trip_before_departure: [
    {
      id: 1,
      src: "/before_departure/before_departure_1.webp",
      alt: "before_departure_1",
    },
    {
      id: 2,
      src: "/before_departure/before_departure_2.webp",
      alt: "before_departure_2",
    },
    {
      id: 3,
      src: "/before_departure/before_departure_3.webp",
      alt: "before_departure_3",
    },
    {
      id: 4,
      src: "/before_departure/before_departure_4.webp",
      alt: "before_departure_4",
    },
  ],
  davao_trip_vitro: [
    { id: 1, src: "/vitro/vitro_1.webp", alt: "vitro_1" },
    { id: 2, src: "/vitro/vitro_2.webp", alt: "vitro_2" },
    { id: 3, src: "/vitro/vitro_3.webp", alt: "vitro_3" },
    { id: 4, src: "/vitro/vitro_4.webp", alt: "vitro_4" },
    { id: 5, src: "/vitro/vitro_5.webp", alt: "vitro_5" },
    { id: 6, src: "/vitro/vitro_6.webp", alt: "vitro_6" },
    { id: 7, src: "/vitro/vitro_7.webp", alt: "vitro_7" },
    { id: 8, src: "/vitro/vitro_8.webp", alt: "vitro_8" },
    { id: 9, src: "/vitro/vitro_9.webp", alt: "vitro_9" },
    { id: 10, src: "/vitro/vitro_10.webp", alt: "vitro_10" },
    { id: 11, src: "/vitro/vitro_11.webp", alt: "vitro_11" },
  ],
  davao_trip_vikings: [
    { id: 1, src: "/vikings/vikings_1.webp", alt: "vikings_1" },
    { id: 2, src: "/vikings/vikings_2.webp", alt: "vikings_2" },
    { id: 3, src: "/vikings/vikings_3.webp", alt: "vikings_3" },
    { id: 4, src: "/vikings/vikings_4.webp", alt: "vikings_4" },
  ],
  davao_trip_jairosoft: [
    { id: 1, src: "/jairosoft/jairosoft_1.webp", alt: "jairosoft_1" },
    { id: 2, src: "/jairosoft/jairosoft_2.webp", alt: "jairosoft_2" },
    { id: 3, src: "/jairosoft/jairosoft_3.webp", alt: "jairosoft_3" },
    { id: 4, src: "/jairosoft/jairosoft_4.webp", alt: "jairosoft_4" },
    { id: 5, src: "/jairosoft/jairosoft_5.webp", alt: "jairosoft_5" },
  ],
  davao_trip_911: [
    { id: 1, src: "/911/911_1.webp", alt: "911_1" },
    { id: 2, src: "/911/911_2.webp", alt: "911_2" },
    { id: 3, src: "/911/911_3.webp", alt: "911_3" },
    { id: 4, src: "/911/911_4.webp", alt: "911_4" },
    { id: 5, src: "/911/911_5.webp", alt: "911_5" },
    { id: 6, src: "/911/911_6.webp", alt: "911_6" },
    { id: 7, src: "/911/911_7.webp", alt: "911_7" },
  ],
} satisfies Record<string, JournalPost[]>;

type JournalSlug = keyof typeof journalPosts;
const slugs = Object.keys(journalPosts) as JournalSlug[];

// Month each album was first added to the journal.
const publishedMonths: Record<JournalSlug, string> = {
  AWS_community_day_2026: "2026-09",
  build_with_ai_2026: "2026-05",
  AWS_cloud_catchup_2026: "2026-03",
  devfest_davao_2025: "2025-11",
  davao_trip_before_departure: "2025-11",
  davao_trip_vitro: "2025-11",
  davao_trip_vikings: "2025-11",
  davao_trip_jairosoft: "2025-11",
  davao_trip_911: "2025-11",
};

export const journalCategories = slugs.map((slug) => {
  const posts: JournalPost[] = journalPosts[slug];
  return {
    slug,
    href: `/journal/${slug}`,
    title: formatCategoryName(slug),
    publishedMonth: publishedMonths[slug],
    description: `${posts.length} photographs`,
    preview: posts.find((post) => post.preview) ?? posts[0],
    posts,
  };
});

export type JournalCategory = (typeof journalCategories)[number];
