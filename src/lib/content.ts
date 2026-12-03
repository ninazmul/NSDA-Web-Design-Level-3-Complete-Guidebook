import { readFile } from "node:fs/promises";
import path from "node:path";
import parse from "html-react-parser";

export const units = [
  { slug: "unit1-negotiation", file: "unit1-negotiation.html", title: "Practice Negotiation Skills", hours: 20, type: "Generic", code: "GU-09-L2-V1" },
  { slug: "unit2-osh", file: "unit2-osh.html", title: "Practice OSH Standard in ICT", hours: 15, type: "Sector", code: "SU-ICT-10-L2-V1" },
  { slug: "unit3-documents", file: "unit3-documents.html", title: "Prepare Documents & Create Presentations", hours: 45, type: "Sector", code: "SU-ICT-11-L2-V1" },
  { slug: "unit4-visual-design", file: "unit4-visual-design.html", title: "Visual Design Principles & Color Sense", hours: 35, type: "Occupation", code: "OU-ICT-WD-01-L3-V2" },
  { slug: "unit5-environment", file: "unit5-environment.html", title: "Setup Web Design Environment", hours: 40, type: "Occupation", code: "OU-ICT-WD-02-L3-V2" },
  { slug: "unit6-html", file: "unit6-html.html", title: "Work with HTML", hours: 60, type: "Occupation", code: "OU-ICT-WD-03-L3-V2" },
  { slug: "unit7-css", file: "unit7-css.html", title: "Work with CSS & CSS Frameworks", hours: 45, type: "Occupation", code: "OU-ICT-WD-04-L3-V2" },
  { slug: "unit8-design-to-web", file: "unit8-design-to-web.html", title: "Perform Design to Web", hours: 40, type: "Occupation", code: "OU-ICT-WD-05-L3-V2" },
  { slug: "unit9-javascript", file: "unit9-javascript.html", title: "Work with Core JavaScript", hours: 40, type: "Occupation", code: "OU-ICT-WD-06-L3-V2" },
] as const;

const routeByFile: Record<string, string> = {
  "index.html": "/",
  "practice-bank.html": "/practice",
  ...Object.fromEntries(units.map((unit) => [unit.file, `/units/${unit.slug}`])),
};

function extractMain(html: string) {
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
  let content = main?.[1];

  if (!content) {
    const pageLayout = /<div\b(?=[^>]*\bclass=(['"])[^'"]*\bpage-layout\b[^'"]*\1)[^>]*>/i.exec(html);
    if (pageLayout) {
      const tags = /<\/?div\b[^>]*>/gi;
      tags.lastIndex = pageLayout.index;
      let depth = 0;
      let tag: RegExpExecArray | null;

      while ((tag = tags.exec(html))) {
        depth += tag[0].startsWith("</") ? -1 : 1;
        if (depth === 0) {
          content = html.slice(pageLayout.index, tags.lastIndex);
          break;
        }
      }
    }
  }

  if (!content) return "<section><h1>Content unavailable</h1></section>";
  return content.replace(/href=(['"])([^'"]+\.html(?:#[^'"]*)?)\1/gi, (attribute, quote: string, href: string) => {
    const [file, hash] = href.split("#");
    const route = routeByFile[file];
    return route ? `href=${quote}${route}${hash ? `#${hash}` : ""}${quote}` : attribute;
  });
}

export async function getPageContent(file: string) {
  const absolutePath = path.join(process.cwd(), file);
  const html = await readFile(absolutePath, "utf8");
  return parse(extractMain(html));
}
