// Replica literal de extractFaqItems (src/components/ArticleJsonLd.astro l.108-139) sobre el cuerpo del articulo.
import { readFileSync } from "node:fs";
const raw = readFileSync(process.argv[2], "utf8");
const body = raw.replace(/^---[\s\S]*?\n---\n/, "");
function extractFaqItems(body) {
  const m = body.match(/##\s+Preguntas\s+frecuentes\s*([\s\S]*?)(?=\n##\s|\n---|\s*$)/i);
  if (!m) return [];
  return m[1].split(/\n###\s+/).slice(1).map(block => {
    const lines = block.trim().split("\n");
    const question = lines[0]?.replace(/\*\*/g, "").trim() ?? "";
    const answer = lines.slice(1).filter(l => l.trim() && !l.startsWith("###"))
      .map(l => l.replace(/^\*\*|\*\*$/g, "").replace(/\*\*/g, "").trim()).join(" ").substring(0, 1000);
    return question && answer ? { question, answer } : null;
  }).filter(Boolean);
}
console.log(JSON.stringify(extractFaqItems(body), null, 2));
