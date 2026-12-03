import { getPageContent } from "@/lib/content";

export default async function HomePage() {
  return <main className="legacy-content home-content">{await getPageContent("index.html")}</main>;
}
