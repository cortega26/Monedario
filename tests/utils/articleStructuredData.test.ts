import { describe, expect, it } from "vitest";
import {
  buildAuthorEntity,
  buildReview,
  extractFaqItems,
} from "@/utils/articleStructuredData";

const urls = { authorUrl: "https://monedario.cl/autor/", imageUrl: "https://monedario.cl/a.jpg" };

describe("buildAuthorEntity", () => {
  it("emite Organization cuando la firma es del equipo", () => {
    const entity = buildAuthorEntity("Equipo Monedario", urls);
    expect(entity["@type"]).toBe("Organization");
    expect(entity.name).toBe("Equipo Monedario");
    expect(entity.image).toBeUndefined();
  });

  it("emite Person para una firma personal", () => {
    const entity = buildAuthorEntity("Carlos Ortega", urls);
    expect(entity["@type"]).toBe("Person");
    expect(entity.image).toBe(urls.imageUrl);
    expect(entity.sameAs?.length).toBeGreaterThan(0);
  });

  it("usa el autor del sitio cuando no hay firma", () => {
    expect(buildAuthorEntity(undefined, urls)["@type"]).toBe("Person");
  });
});

describe("buildReview", () => {
  it("no publica revisión a partir de computedAt (D18)", () => {
    expect(buildReview({ computedAt: "2026-10-04" })).toEqual({});
  });

  it("publica lastReviewed solo con reviewedAt", () => {
    const review = buildReview({ computedAt: "2026-10-04", reviewedAt: "2026-10-27" });
    expect(review.lastReviewed).toBe("2026-10-27T00:00:00.000Z");
    expect(review.reviewedBy).toBeUndefined();
  });

  it("incluye reviewedBy cuando existe la persona revisora", () => {
    const review = buildReview({ reviewedAt: "2026-10-27", reviewedBy: "Carlos Ortega" });
    expect(review.reviewedBy).toEqual({ "@type": "Person", name: "Carlos Ortega" });
  });

  it("enriquece reviewedBy con credenciales y URL verificable cuando se declaran", () => {
    const review = buildReview({
      reviewedAt: "2026-12-20",
      reviewedBy: "Ana Pérez",
      reviewerCredentials: "Contadora Auditora",
      reviewerUrl: "https://www.linkedin.com/in/ana-perez-ejemplo/",
    });
    expect(review.reviewedBy).toEqual({
      "@type": "Person",
      name: "Ana Pérez",
      jobTitle: "Contadora Auditora",
      url: "https://www.linkedin.com/in/ana-perez-ejemplo/",
      sameAs: ["https://www.linkedin.com/in/ana-perez-ejemplo/"],
    });
  });

  it("ignora fechas inválidas en vez de publicar algo falso", () => {
    expect(buildReview({ reviewedAt: "no-fecha" })).toEqual({});
  });

  it("no publica nada sin reviewPolicy", () => {
    expect(buildReview(undefined)).toEqual({});
  });
});

describe("extractFaqItems", () => {
  const single = "## Preguntas frecuentes\n\n### ¿Primera?\n\nSí.";
  const fallback = [{ q: "¿Otra?", a: "Texto solo en metadatos." }];

  it("conserva la primera y única pregunta tras el H2", () => {
    expect(extractFaqItems(single)).toEqual([{ question: "¿Primera?", answer: "Sí." }]);
  });

  it("omite la introducción y respeta orden, límites y enlaces en CRLF", () => {
    const body = [
      "## Preguntas frecuentes (rápidas)",
      "Introducción.",
      "### **¿Uno?**",
      "La [fuente](https://example.org/) dice",
      "**sí**.",
      "### ¿Dos?",
      "También.",
      "### Fuentes oficiales",
      "Otra sección.",
      "## Más",
      "### ¿Tres?",
      "No.",
    ].join("\r\n");
    expect(extractFaqItems(body, fallback)).toEqual([
      { question: "¿Uno?", answer: "La fuente dice sí." },
      { question: "¿Dos?", answer: "También." },
    ]);
  });

  it("descarta preguntas sin respuesta y deduplica sin mezclar fuentes", () => {
    expect(extractFaqItems(single + "\n### ¿Primera?\nSí.\n### ¿Vacía?", fallback)).toEqual([
      { question: "¿Primera?", answer: "Sí." },
    ]);
  });

  it("ignora preguntas ocultas, fuentes y preguntas fuera de la sección", () => {
    expect(extractFaqItems("### ¿Suelta?\nSí.", fallback)).toEqual([]);
    expect(extractFaqItems("## Preguntas frecuentes\n### Fuentes oficiales\nEnlace")).toEqual([]);
    expect(extractFaqItems("## Preguntas frecuentes\n<!--\n### ¿Oculta?\nNo.\n-->")).toEqual([]);
    expect(extractFaqItems("## Preguntas frecuentes\n---\n### ¿Otra?\nNo.", fallback)).toEqual([]);
  });

  it("solo respalda preguntas en negrita declaradas y usa la respuesta visible", () => {
    const body = "## Preguntas frecuentes\n**¿Otra?**\nRespuesta visible.\n**¿Distinta?**\nOtra.";
    expect(extractFaqItems(body, fallback)).toEqual([
      { question: "¿Otra?", answer: "Respuesta visible." },
    ]);
  });
});

it("omits hidden markup, comments and image-only responses", () => {
  const body = `## Preguntas frecuentes
### ¿Una?
<span hidden>Privado</span>
### ¿Dos?
{/* Interno */} Visible.
### ¿Tres?
![Imagen](/privado.png)`;
  expect(extractFaqItems(body)).toEqual([{ question: "¿Dos?", answer: "Visible." }]);
});

it("keeps visible fragments separate across HTML comments", () => {
  const body = "## Preguntas frecuentes\n### ¿Una?\nUno<!-- oculto -->dos.";
  expect(extractFaqItems(body)).toEqual([{ question: "¿Una?", answer: "Uno dos." }]);
});
