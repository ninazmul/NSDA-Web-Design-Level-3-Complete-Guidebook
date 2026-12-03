import type { Metadata } from "next";
import { getPageContent } from "@/lib/content";

export const metadata: Metadata = { title: "Practice Bank & Labs | NSDA Web Design L3" };

export default async function PracticePage() {
  return <main className="legacy-content lesson-content">{await getPageContent("practice-bank.html")}</main>;
}
