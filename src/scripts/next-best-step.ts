// Client-side hydrator for Next Best Step contextual CTAs.
// Authoritative spec: docs/adr/ADR-20260416-next-best-step-framework.md

import { getProfile, type UserProfileV1 } from "@/utils/userProfile";
import { fieldValue } from "@/utils/calculatorFieldValue";
import {
  evaluate,
  type PageContext,
  type Suggestion,
} from "@/utils/nextBestStep";
import { RULES } from "@/data/nextBestStep/rules";
import { trackAnalyticsEvent } from "@/utils/analytics";

const YMYL_SOURCES: Readonly<Record<string, { label: string; url: string }>> = {
  tax: { label: "Servicio de Impuestos Internos", url: "https://www.sii.cl" },
  labor: {
    label: "Superintendencia de Seguridad Social",
    url: "https://www.suseso.gob.cl",
  },
  pension: {
    label: "Superintendencia de Seguridad Social",
    url: "https://www.suseso.gob.cl",
  },
  credit: {
    label: "Comisión para el Mercado Financiero",
    url: "https://www.cmfchile.cl/portal/principal/623/w4-channel.html",
  },
};

function ensureTrailingSlash(href: string): string {
  if (!href || href.startsWith("http") || href.includes("?")) return href;
  return href.endsWith("/") ? href : `${href}/`;
}

/**
 * Combina el perfil persistido con los valores actuales del formulario solo en
 * memoria (sin escribir en localStorage) para reaccionar al cálculo en vivo
 * sin violar los invariantes de privacidad (Plan 121).
 */
function readLiveProfileOverlay(base: UserProfileV1): UserProfileV1 {
  const merged: UserProfileV1 = { ...base };
  const root = document.querySelector<HTMLElement>(
    "[data-analytics-page-type='calculator']"
  );
  if (!root) return merged;

  const parseFieldNum = (id: string): number | undefined => {
    const el = root.querySelector<HTMLInputElement>(`#${CSS.escape(id)}`);
    if (!el || !el.value.trim()) return undefined;
    const raw = fieldValue(el);
    if (!raw) return undefined;
    const n = Number(raw);
    return Number.isFinite(n) && n > 0 ? n : undefined;
  };

  const imponibleFromDom =
    parseFieldNum("sueldo-imponible") ??
    parseFieldNum("imponible") ??
    parseFieldNum("sueldo") ??
    parseFieldNum("monthly-salary");
  if (imponibleFromDom !== undefined) {
    merged.sueldoImponible = imponibleFromDom;
  }

  const apvAnual = parseFieldNum("apv-regimen-b");
  if (apvAnual !== undefined) {
    merged.apvRegimenBAnual = apvAnual;
  }

  const honorariosAnualExplicit =
    parseFieldNum("honorarios-brutos") ?? parseFieldNum("annual-gross");
  if (honorariosAnualExplicit !== undefined) {
    merged.honorariosBrutosAnual = honorariosAnualExplicit;
  } else {
    const grossFee = parseFieldNum("gross-fee");
    if (grossFee !== undefined) {
      const months = parseFieldNum("issued-months") ?? 12;
      merged.honorariosBrutosAnual = Math.round(grossFee * months);
    }
  }

  const contrato = root.querySelector<HTMLInputElement>(
    "input[type='radio'][data-profile-bind='contratoTipo']:checked"
  )?.value;
  if (contrato) {
    merged.contratoTipo = contrato as UserProfileV1["contratoTipo"];
  }

  const afp = root.querySelector<HTMLSelectElement>(
    "select[data-profile-bind='afpId']"
  )?.value;
  if (afp) {
    merged.afpId = afp;
  }

  return merged;
}

function buildCard(
  suggestion: Suggestion,
  position: number,
  calculatorSlug: string
): HTMLElement {
  const aside = document.createElement("aside");
  aside.className =
    "not-prose my-4 flex items-start gap-4 rounded-xl border border-accent/25 bg-accent/5 px-5 py-4";
  aside.setAttribute("aria-label", "Próximo paso sugerido");

  const icon = document.createElement("span");
  icon.className = "text-2xl leading-none";
  icon.setAttribute("aria-hidden", "true");
  icon.textContent = "🧮";

  const body = document.createElement("div");
  body.className = "flex-1";

  const headline = document.createElement("p");
  headline.className = "text-sm font-semibold text-foreground";
  headline.textContent = suggestion.headline;

  const link = document.createElement("a");
  link.href = ensureTrailingSlash(suggestion.href);
  link.className =
    "mt-3 inline-flex items-center rounded-full bg-accent px-4 py-1.5 text-sm font-semibold text-background transition-opacity hover:opacity-90";
  link.textContent = suggestion.ctaLabel;
  link.addEventListener("click", () => {
    // Taxonomía v2 (post-rename e17013b7): el transporte normalizaba
    // next_best_step_click/rule_id/calculator_slug a estos nombres canónicos.
    trackAnalyticsEvent("next_step_click", {
      next_step_id: suggestion.id,
      calculator_id: calculatorSlug,
      position,
    });
  });

  body.append(headline, link);

  if (suggestion.ymylTag) {
    const source = YMYL_SOURCES[suggestion.ymylTag];
    const disclaimer = document.createElement("p");
    disclaimer.className = "mt-1 text-xs text-secondary";

    const disclaimerText = document.createTextNode(
      "Sugerencia orientativa — valida con fuente oficial: "
    );
    disclaimer.appendChild(disclaimerText);

    if (source) {
      const sourceLink = document.createElement("a");
      sourceLink.href = source.url;
      sourceLink.target = "_blank";
      sourceLink.rel = "noopener noreferrer";
      sourceLink.className = "underline";
      sourceLink.textContent = source.label;
      disclaimer.appendChild(sourceLink);
      disclaimer.appendChild(document.createTextNode("."));
    }

    body.appendChild(disclaimer);
  }

  aside.append(icon, body);
  return aside;
}

const shownSuggestionIds = new Set<string>();

function renderSection(section: HTMLElement, useLiveOverlay: boolean): void {
  const slug = section.dataset.calculatorSlug ?? "";
  const ctx: PageContext = {
    calculatorSlug: slug,
    currentHref: window.location.pathname,
  };

  const baseProfile = getProfile();
  const profile = useLiveOverlay
    ? readLiveProfileOverlay(baseProfile)
    : baseProfile;
  const suggestions = evaluate(profile, ctx, RULES);

  section.replaceChildren();
  if (suggestions.length === 0) return;

  suggestions.forEach((suggestion, index) => {
    const position = index + 1;
    section.appendChild(buildCard(suggestion, position, slug));
    const trackingKey = `${slug}:${suggestion.id}`;
    if (!shownSuggestionIds.has(trackingKey)) {
      shownSuggestionIds.add(trackingKey);
      trackAnalyticsEvent("next_step_shown", {
        next_step_id: suggestion.id,
        calculator_id: slug,
        position,
      });
    }
  });
}

function init(): void {
  document
    .querySelectorAll<HTMLElement>("[data-next-best-step]")
    .forEach(section => {
      if (section.dataset.nbsHydrated === "true") return;
      section.dataset.nbsHydrated = "true";
      renderSection(section, false);
    });
}

function refreshAfterCalculation(): void {
  document
    .querySelectorAll<HTMLElement>("[data-next-best-step]")
    .forEach(section => {
      renderSection(section, true);
    });
}

function schedule(): void {
  if ("requestIdleCallback" in window) {
    window.requestIdleCallback(init, { timeout: 1200 });
    return;
  }
  setTimeout(init, 120);
}

schedule();
document.addEventListener("calculator:result", refreshAfterCalculation);
document.addEventListener("monedario:result-ready", refreshAfterCalculation);
document.addEventListener("astro:page-load", () => {
  shownSuggestionIds.clear();
  document
    .querySelectorAll<HTMLElement>("[data-next-best-step]")
    .forEach(section => {
      delete section.dataset.nbsHydrated;
    });
  schedule();
});
