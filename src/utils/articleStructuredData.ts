import { SITE } from "@/config";

/** Nombre con el que se firman los artículos del equipo editorial. */
const TEAM_AUTHOR_NAME = "Equipo Monedario";

export interface AuthorEntity {
  "@type": "Person" | "Organization";
  name: string;
  url: string;
  /** Solo en Person: imagen y perfiles profesionales. */
  image?: string;
  sameAs?: string[];
}

/**
 * Construye la entidad `author` del JSON-LD.
 *
 * 51 de 54 artículos están firmados por "Equipo Monedario", que es una
 * organización, no una persona. Emitirlo como `Person` es una afirmación falsa
 * en datos estructurados (defecto D18, detectado en la auditoría de
 * `descuentos-de-sueldo` y publicado hasta 2026-10-27).
 */
export function buildAuthorEntity(
  authorName: string | undefined,
  urls: { authorUrl: string; imageUrl: string }
): AuthorEntity {
  const name = authorName ?? SITE.authorFullName;

  if (name === TEAM_AUTHOR_NAME) {
    return { "@type": "Organization", name, url: urls.authorUrl };
  }

  return {
    "@type": "Person",
    name,
    url: urls.authorUrl,
    image: urls.imageUrl,
    sameAs: [SITE.authorLinkedIn, SITE.profile, SITE.authorPortfolio],
  };
}

export interface ReviewPolicyLike {
  computedAt?: string;
  reviewedAt?: string;
  reviewedBy?: string;
  reviewerCredentials?: string;
  reviewerUrl?: string;
}

/**
 * Construye `lastReviewed`/`reviewedBy` **solo** cuando existe una revisión
 * humana registrada.
 *
 * Antes se derivaba de `reviewPolicy.computedAt`, que es la fecha en que se
 * calculó la política de revisión — no una revisión. Eso publicaba una
 * afirmación de revisión que nadie había hecho (D18).
 */
export function buildReview(
  reviewPolicy: ReviewPolicyLike | undefined
): Record<string, unknown> {
  if (!reviewPolicy?.reviewedAt) return {};

  const reviewedAt = new Date(reviewPolicy.reviewedAt);
  if (Number.isNaN(reviewedAt.getTime())) return {};

  const reviewer = reviewPolicy.reviewedBy
    ? {
        "@type": "Person",
        name: reviewPolicy.reviewedBy,
        ...(reviewPolicy.reviewerCredentials
          ? { jobTitle: reviewPolicy.reviewerCredentials }
          : {}),
        ...(reviewPolicy.reviewerUrl
          ? {
              url: reviewPolicy.reviewerUrl,
              sameAs: [reviewPolicy.reviewerUrl],
            }
          : {}),
      }
    : undefined;

  return {
    lastReviewed: reviewedAt.toISOString(),
    ...(reviewer ? { reviewedBy: reviewer } : {}),
  };
}

/** Publish only visible Q&A. Frontmatter can identify bold labels, never supply hidden answers. */
export function extractFaqItems(
  body: string,
  declared: readonly { q: string; a: string }[] = []
): { question: string; answer: string }[] {
  const section = body
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, " ")
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/^```[\s\S]*?^```[^\n]*/gm, "")
    .split(/^##[ \t]+Preguntas[ \t]+frecuentes\b[^\n]*/im)[1]
    ?.split(/^(?:#{1,2}[ \t]+|---\s*$)/m, 1)[0];
  if (!section) return [];

  // A heading at the start is a question too. A sources heading ends the
  // preceding answer but is never itself a question.
  const headings = section.split(/^###[ \t]+/m).slice(1);
  const boldFallback = !headings.length && declared.length > 0;
  const blocks = boldFallback
    ? ("\n" + section).split(/^(?=\*\*¿.+?\?\*\*\s*$)/m).slice(1)
    : headings;
  const items = new Map<string, string>();
  for (const block of blocks) {
    // Skip markup whose visibility cannot be inferred from raw Markdown.
    if (/<[a-z!/]|\{|!\[|\[\[/i.test(block)) continue;
    const [label, ...lines] = block.split("\n");
    const question = label.replaceAll("**", "").trim();
    if (!question.endsWith("?") || items.has(question)) continue;
    if (boldFallback && !declared.some(({ q }) => q === question)) continue;
    const answer = lines
      .join(" ")
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replaceAll("**", "")
      .replace(/\s+/g, " ")
      .trim();
    if (answer) items.set(question, answer);
  }
  return Array.from(items, ([question, answer]) => ({ question, answer }));
}
