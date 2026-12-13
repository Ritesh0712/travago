import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getTravelGuideBySlug,
  ORIGINAL_TRAVEL_GUIDES,
} from "@/lib/travel-guides";
import { GuideDetailClient } from "@/components/GuideDetailClient";

export function generateStaticParams() {
  return ORIGINAL_TRAVEL_GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getTravelGuideBySlug(slug);
  if (!guide) {
    return { title: "Travel Guide Not Found — Travago India" };
  }
  return {
    title: `${guide.title} — Travago India`,
    description: guide.summary,
  };
}

export default async function GuideDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getTravelGuideBySlug(slug);
  if (!guide) notFound();

  return <GuideDetailClient guide={guide} />;
}
