import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPageContent, units } from "@/lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return units.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const unit = units.find((item) => item.slug === slug);
  return unit ? { title: `${unit.title} | NSDA Web Design L3`, description: `${unit.code} · ${unit.hours} hours · ${unit.type} competency unit.` } : {};
}

export default async function UnitPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const unit = units.find((item) => item.slug === slug);
  if (!unit) notFound();
  return <main className="legacy-content lesson-content">{await getPageContent(unit.file)}</main>;
}
