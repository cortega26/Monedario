import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { SITE } from "@/config";
import { safeGlob } from "./content/loaders/safeGlob";
import { CLUSTERS } from "./config/clusters";
import {
  HARDENED_OWNERSHIP_CLUSTERS,
  allowsGeneralCategoryInCluster,
  getCanonicalTopicEntry,
  getAllowedCategoriesForCluster,
} from "./config/editorial-topic-policy.mjs";

export const BLOG_PATH = "src/data/blog";

const CATEGORIES = [
  "ahorro-inversion",
  "impuestos",
  "prevision",
  "deuda-credito",
  "seguridad-financiera",
  "empleo-ingresos",
  "general",
] as const;

const TOPIC_ROLES = ["owner", "support", "reference"] as const;
const VOLATILE_DATA_SYNC_MODES = ["reference", "strict"] as const;
const ARTICLE_ADVISORY_MIN_LENGTH = 12;
const ARTICLE_ADVISORY_MAX_LENGTH = 220;
const ARTICLE_ADVISORY_HTML_PATTERN = /<[^>]+>/;
const ARTICLE_ADVISORY_MARKDOWN_LINK_PATTERN = /\[[^\]]+\]\([^)]+\)/;
const ARTICLE_ADVISORY_URL_PATTERN =
  /(?:https?:\/\/|www\.|\/(?:posts|calculadoras|guias|glosario|laws)\/)/i;
const ARTICLE_ADVISORY_MULTILINE_PATTERN = /[\r\n]/;

const blog = defineCollection({
  loader: safeGlob({ pattern: "**/[^_]*.{md,mdx}", base: `./${BLOG_PATH}` }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string().trim().min(1),
        // Optional SEO title override for <title>/meta only. Posts default
        // to "<title> | Monedario"; use this when the frontmatter title is
        // too long for SERPs (Bing flags anything past ~65 chars) without
        // shortening the H1, which always renders the frontmatter "title"
        // field unchanged.
        seoTitle: z.string().trim().min(1).max(65).optional(),
        description: z.string().trim().min(1),
        slug: z.string().trim().min(1),
        pubDate: z.date(),
        updatedDate: z.date().optional().nullable(),
        tags: z.array(z.string().trim()).default([]),
        category: z.enum(CATEGORIES),
        cluster: z.enum(CLUSTERS),
        topicRole: z.enum(TOPIC_ROLES).optional(),
        canonicalTopic: z
          .string()
          .trim()
          .min(3)
          .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, {
            message: 'Field "canonicalTopic" must use lowercase kebab-case.',
          })
          .optional(),
        lang: z.literal("es-CL").default("es-CL"),
        draft: z.boolean().default(false),
        unlisted: z.boolean().default(false),
        featured: z.boolean().default(false),
        homepagePriority: z.number().int().min(0).default(0),
        author: z.string().trim().min(1).default(SITE.author),
        canonical: z
          .url({
            protocol: /^https$/,
            message: 'Field "canonical" must be an absolute HTTPS URL.',
          })
          .refine(
            url => new URL(url).hostname === new URL(SITE.website).hostname,
            {
              message: `Field "canonical" must point to ${new URL(SITE.website).hostname}.`,
            }
          )
          .optional(),
        heroImage: z.string().or(image()).optional(),
        // Empty text marks decorative illustrations; informative images need
        // a concise description reviewed together with the editorial brief.
        heroImageAlt: z.string().trim().max(500).optional(),
        articleAdvisory: z
          .string()
          .trim()
          .min(ARTICLE_ADVISORY_MIN_LENGTH)
          .max(ARTICLE_ADVISORY_MAX_LENGTH)
          .optional(),
        entryGuideId: z.string().trim().min(3).optional(),
        inlineImageExceptions: z
          .array(
            z
              .object({
                src: z.string().trim().min(1),
                reason: z.string().trim().min(12),
              })
              .strict()
          )
          .optional()
          .default([]),
        series: z.string().trim().min(1).optional(),
        timezone: z.string().optional(),
        hideEditPost: z.boolean().optional(),
        articleLead: z
          .object({
            answer: z.string().trim().min(24),
            calculatorHref: z.string().trim().min(1).optional(),
            calculatorLabel: z.string().trim().min(3).optional(),
            nextStepHref: z.string().trim().min(1).optional(),
            nextStepLabel: z.string().trim().min(3).optional(),
            validAsOf: z.date().optional(),
            officialSources: z
              .array(
                z
                  .object({
                    label: z.string().trim().min(2),
                    href: z.url(),
                  })
                  .strict()
              )
              .default([]),
            covers: z.array(z.string().trim().min(4)).default([]),
            limits: z.array(z.string().trim().min(4)).default([]),
          })
          .optional(),
        volatileData: z
          .array(
            z
              .object({
                id: z.string().trim().min(3),
                sync: z.enum(VOLATILE_DATA_SYNC_MODES),
                expectedValue: z
                  .union([z.number(), z.string().trim().min(1)])
                  .optional(),
              })
              .strict()
          )
          .default([]),
        faqs: z
          .array(
            z.object({
              q: z.string().trim().min(1),
              a: z.string().trim().min(1),
            })
          )
          .optional()
          .default([]),
        reviewPolicy: z
          .object({
            cadenceLabel: z.enum([
              "on_data_change",
              "monthly",
              "quarterly",
              "semiannual",
              "annual",
            ]),
            maxDays: z.number().int().nonnegative(),
            dataTriggers: z.array(z.string()).default([]),
            derivationFactors: z.array(z.string()).default([]),
            computedAt: z.string(),
            // Revisión humana efectiva. Solo con reviewedAt se publica
            // lastReviewed/reviewedBy en JSON-LD (D18). computedAt es la fecha
            // en que se calculó la política, no una revisión.
            reviewedAt: z.string().optional(),
            reviewedBy: z.string().optional(),
            reviewerCredentials: z.string().trim().min(1).optional(),
            reviewerUrl: z.string().url().optional(),
            _manual: z.boolean().optional(),
          })
          .optional(),
      })
      .strict()
      .superRefine((data, ctx) => {
        if (
          data.updatedDate &&
          data.updatedDate.getTime() < data.pubDate.getTime()
        ) {
          ctx.addIssue({
            code: "custom",
            message:
              '"updatedDate" must be greater than or equal to "pubDate".',
          });
        }
        if (data.slug.trim() === "") {
          ctx.addIssue({
            code: "custom",
            message: 'Field "slug" must be a non-empty string.',
          });
        }
        if (data.articleAdvisory) {
          if (ARTICLE_ADVISORY_HTML_PATTERN.test(data.articleAdvisory)) {
            ctx.addIssue({
              code: "custom",
              message:
                'Field "articleAdvisory" must be plain text only; remove HTML tags.',
            });
          }
          if (
            ARTICLE_ADVISORY_MARKDOWN_LINK_PATTERN.test(data.articleAdvisory)
          ) {
            ctx.addIssue({
              code: "custom",
              message:
                'Field "articleAdvisory" must not contain markdown links.',
            });
          }
          if (ARTICLE_ADVISORY_URL_PATTERN.test(data.articleAdvisory)) {
            ctx.addIssue({
              code: "custom",
              message:
                'Field "articleAdvisory" must not contain URLs or routes.',
            });
          }
          if (ARTICLE_ADVISORY_MULTILINE_PATTERN.test(data.articleAdvisory)) {
            ctx.addIssue({
              code: "custom",
              message:
                'Field "articleAdvisory" must stay on one line; remove multiline formatting.',
            });
          }
        }
        if (data.topicRole && !data.canonicalTopic) {
          ctx.addIssue({
            code: "custom",
            message:
              'Field "canonicalTopic" is required when "topicRole" is present.',
          });
        }
        if (data.canonicalTopic && !data.topicRole) {
          ctx.addIssue({
            code: "custom",
            message:
              'Field "topicRole" is required when "canonicalTopic" is present.',
          });
        }
        if (
          HARDENED_OWNERSHIP_CLUSTERS.includes(data.cluster) &&
          data.draft !== true &&
          (!data.topicRole || !data.canonicalTopic)
        ) {
          ctx.addIssue({
            code: "custom",
            message:
              'Published articles in hardened clusters must declare both "topicRole" and "canonicalTopic".',
          });
        }
        const allowedCategories = getAllowedCategoriesForCluster(data.cluster);
        if (
          data.category === "general" &&
          allowedCategories &&
          !allowsGeneralCategoryInCluster({
            cluster: data.cluster,
            topicRole: data.topicRole,
            unlisted: data.unlisted,
          })
        ) {
          ctx.addIssue({
            code: "custom",
            message:
              'Category "general" is blocked in hardened clusters unless the article is an unlisted reference.',
          });
        }
        if (
          HARDENED_OWNERSHIP_CLUSTERS.includes(data.cluster) &&
          data.canonicalTopic &&
          !getCanonicalTopicEntry(data.cluster, data.canonicalTopic)
        ) {
          ctx.addIssue({
            code: "custom",
            message:
              'Field "canonicalTopic" must match the central registry for hardened clusters.',
          });
        }
      })
      .transform(data => ({
        ...data,
        // Runtime compatibility aliases (Phase 3 transition)
        pubDatetime: data.pubDate,
        modDatetime: data.updatedDate ?? null,
        canonicalURL: data.canonical,
        ogImage: data.heroImage,
      })),
});

export const LAWS_PATH = "src/data/laws";

const LEGAL_AREAS = [
  "credito-y-deuda",
  "prevision-y-trabajo",
  "tributaria",
  "bancaria-y-financiera",
  "proteccion-al-consumidor",
  "privacidad-y-datos",
] as const;

const laws = defineCollection({
  loader: safeGlob({ pattern: "**/[^_]*.{md,mdx}", base: `./${LAWS_PATH}` }),
  schema: z.object({
    numero: z.string().trim().min(1), // "20.009" | "DL 824"
    title: z.string().trim().min(1), // título oficial
    shortName: z.string().trim().min(1), // nombre corto para cards
    area: z.enum(LEGAL_AREAS),
    effective: z.date(), // fecha de entrada en vigor
    lastAmended: z.date().optional(), // última modificación oficial
    bcnUrl: z.url(), // texto oficial en BCN
    description: z.string().trim().min(1), // para meta
    lastVerified: z.date(), // cuándo verificamos el contenido
    updateTrigger: z.string().trim().min(1), // qué gatilla actualización
    relatedArticles: z.array(z.string()).default([]), // slugs de blog relacionados
    faqs: z
      .array(
        z.object({
          q: z.string().trim().min(1),
          a: z.string().trim().min(1),
        })
      )
      .optional()
      .default([]),
    draft: z.boolean().default(false),
  }),
});

const glossary = defineCollection({
  loader: safeGlob({ pattern: "**/*.{md,mdx}", base: "./src/data/glossary" }),
  schema: z.object({
    term: z.string().trim().min(1),
    shortDefinition: z.string().trim().min(10).max(160),
    // Optional SEO title override. Glossary pages default to "<term> | Glosario
    // Financiero", but definitional queries ("qué es <term>") rank better when
    // the title matches that intent. Set per-term only where the data warrants.
    seoTitle: z.string().trim().min(1).max(65).optional(),
    relatedTerms: z.array(z.string()).default([]),
    relatedCalculators: z
      .array(z.object({ href: z.string(), label: z.string() }))
      .optional()
      .default([]),
    relatedGuides: z
      .array(z.object({ href: z.string(), label: z.string() }))
      .optional()
      .default([]),
    relatedLaws: z
      .array(z.object({ href: z.string(), label: z.string() }))
      .optional()
      .default([]),
    sources: z
      .array(
        z
          .object({
            label: z.string().trim().min(1),
            href: z.url(),
          })
          .strict()
      )
      .optional()
      .default([]),
    publishedDate: z.date().optional(),
    reviewedDate: z.date().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog, laws, glossary };
