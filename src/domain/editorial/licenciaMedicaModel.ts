/**
 * Modelo normativo completo de la guía de licencia médica.
 *
 * Este archivo es la fuente de verdad de la fase 1: reglas, condiciones,
 * excepciones, eventos iniciales, plazos, vigencias, fuentes y relaciones.
 * Las superficies editoriales se proyectan desde `LICENCIA_MEDICA_MODEL` en
 * la fase 2; no se editan aquí.
 *
 * Criterio de modelado: la unidad es la regla con su condición, su excepción,
 * su evento de inicio y su fuente. Una afirmación sin fuente no entra al
 * modelo. Una condición o excepción sin superficie declarada no se considera
 * cubierta.
 */

export type LicenciaMedicaModelSurface =
  | "article"
  | "articleLead"
  | "faq"
  | "wizard"
  | "wizardPage"
  | "registry"
  | "matrix"
  | "derived";

export type LicenciaMedicaComponentKind =
  | "rule"
  | "scope"
  | "condition"
  | "exception"
  | "deadline"
  | "startEvent"
  | "relation";

export interface LicenciaMedicaModelSourceRef {
  readonly file: string;
  readonly quote: string;
  readonly url?: string;
  readonly retrievedAt: string;
}

export interface LicenciaMedicaModelComponent {
  readonly id: string;
  readonly kind: LicenciaMedicaComponentKind;
  readonly statement: string;
  readonly sourceRefs: readonly LicenciaMedicaModelSourceRef[];
  readonly effectiveFrom: string;
  readonly effectiveTo?: string;
  /** Para `deadline`: id del componente `startEvent` que inicia el cómputo. */
  readonly startEventId?: string;
  /** Para `relation`: id del componente o claim relacionado. */
  readonly targetId?: string;
}

export interface LicenciaMedicaModelRelation {
  readonly id: string;
  readonly from: string;
  readonly to: string;
  readonly type: "requires" | "distinctFrom" | "supersedes" | "appliesTo";
  readonly statement: string;
  readonly sourceRefs: readonly LicenciaMedicaModelSourceRef[];
}

export interface LicenciaMedicaModelAssertion {
  readonly id: string;
  readonly surface: LicenciaMedicaModelSurface;
  /** Sección, pregunta, resultKey, fixed.N, row o source. */
  readonly selector: string;
  /** Componentes del claim que esta aserción cubre. */
  readonly covers: readonly string[];
  readonly mustInclude: readonly string[];
  readonly mustExclude?: readonly string[];
  /** Mutación de regresión: debe hacer fallar esta aserción. */
  readonly mutation: { readonly from: string; readonly to: string };
}

export interface LicenciaMedicaModelClaim {
  readonly id: `CC-${string}`;
  readonly title: string;
  readonly scope: string;
  readonly components: readonly LicenciaMedicaModelComponent[];
  readonly relations: readonly LicenciaMedicaModelRelation[];
  readonly surfaces: readonly LicenciaMedicaModelSurface[];
  readonly assertions: readonly LicenciaMedicaModelAssertion[];
}

const E6 =
  "docs/editorial/audits/licencia-medica-20261209/evidence/remediation6/sources";
const E7 =
  "docs/editorial/audits/licencia-medica-20261209/evidence/remediation7/sources";
const E8 =
  "docs/editorial/audits/licencia-medica-20261209/evidence/remediation8/sources";

const REF = {
  dfl44Art14: {
    file: `${E7}/dfl44-art14.txt`,
    quote:
      "Los subsidios se devengarán desde el primer día de la correspondiente licencia médica, si ésta fuere superior a diez días o desde el cuarto día, si ella fuere igual o inferior a dicho plazo.",
    retrievedAt: "2026-12-10",
  },
  dfl44Art18: {
    file: `${E8}/dfl44-art18.txt`,
    quote:
      "El monto de los subsidios que se estén devengando se reajustará en cada oportunidad en que éstos cumplan doce meses de duración ininterrumpida, cualquiera que sea el diagnóstico de las licencias que los originen.",
    retrievedAt: "2026-12-10",
  },
  dfl44Art8: {
    file: `${E7}/dfl44-art8.txt`,
    quote:
      "El subsidio de cesantía se exceptúa de la base de cálculo establecida en este artículo.",
    retrievedAt: "2026-12-10",
  },
  dfl44Art10: {
    file: `${E7}/dfl44-art10.txt`,
    quote:
      "Las remuneraciones ocasionales o que correspondan a períodos de mayor extensión que un mes, tales como gratificaciones, bonificaciones o aguinaldos de Navidad o Fiestas Patrias, no se considerarán para la determinación de las bases de cálculo establecidas en los artículos anteriores.",
    retrievedAt: "2026-12-10",
  },
  compendioL3T1_5: {
    file: `${E6}/L3T1-5.txt`,
    quote:
      "En caso de licencias médicas continuas, es decir sin solución de continuidad y por el mismo cuadro clínico, deben sumarse los días de reposo prescritos en ellas para efectos de aplicar o no el período de carencia.",
    retrievedAt: "2026-12-10",
  },
  compendioL3T1_3_2: {
    file: `${E6}/L3T1-3-excerpt-3.2.txt`,
    quote:
      "Por regla general, la base de cálculo de los subsidios por incapacidad laboral considerará los datos existentes a la fecha de iniciación de la licencia médica y será una cantidad equivalente al promedio de la remuneración mensual neta, del subsidio, o de ambos, que se hayan devengado en los tres meses calendario más próximos al mes en que se inicia la licencia.",
    retrievedAt: "2026-12-10",
  },
  compendioL3T1_7_2: {
    file: `${E6}/L3T1-7.2.txt`,
    quote: "en su defecto a la estipulada en el contrato de trabajo",
    retrievedAt: "2026-12-10",
  },
  compendioL3T1_9: {
    file: `${E6}/L3T1-9.txt`,
    quote:
      "La realización de una o más gestiones útiles efectuadas por el beneficiario, dentro del lapso de los seis meses contados desde el término del reposo, tales como presentaciones ante esta Superintendencia o ante las entidades pagadoras, interrumpirán el plazo de prescripción",
    retrievedAt: "2026-12-10",
  },
  compendioL3T1_8Circular: {
    file: `${E7}/compendio-l3t1-8-circular.txt`,
    quote:
      "el plazo de prescripción se cuenta de manera individual desde la fecha de término de cada una de ellas o bien desde la fecha de su autorización, si ésta se efectuare posterior al término de la licencia médica",
    retrievedAt: "2026-12-10",
  },
  compendioL3T1_8Residual: {
    file: `${E8}/compendio-l3t1-8-residual.txt`,
    quote:
      "Tratándose de licencias médicas continuadas el plazo de prescripción se cuenta desde el término de la última de ellas.",
    retrievedAt: "2026-12-10",
  },
  dictamen34891: {
    file: `${E6}/Dictamen-34891-2016.txt`,
    quote:
      "los diagnósticos por los cuales fueron emitidas las licencias médicas en comento, pertenecen a un mismo cuadro clínico",
    retrievedAt: "2026-12-10",
  },
  dictamen25245: {
    file: `${E8}/dictamen-25245-2006.txt`,
    quote:
      "tratándose de licencias continuadas, esto es, otorgadas sin solución de continuidad y por el mismo diagnóstico, debe mantenerse la base de cálculo del subsidio correspondiente a la primera licencia médica",
    retrievedAt: "2026-12-10",
  },
  dictamen131921: {
    file: `${E8}/dictamen-131921-2022.txt`,
    quote:
      "la base de cálculo del subsidio que debió percibir la interesada se originó en la primera licencia médica, resultando un monto diario de $12.026,83, el cual se debe reajustar al cumplir un año de reposo (Art. 18 DFL 44/78)",
    retrievedAt: "2026-12-10",
  },
  ley19728: {
    file: `${E7}/ley19728-arts5-10.txt`,
    quote:
      "0,6% de las remuneraciones imponibles, de cargo del trabajador con contrato de duración indefinida",
    retrievedAt: "2026-12-10",
  },
  spTopes2026: {
    file: `${E7}/sp-topes-2026.txt`,
    quote: "en el caso del seguro de cesantía, quedará en 135,2 UF",
    retrievedAt: "2026-12-10",
  },
  compendioL2T4_2: {
    file: `${E6}/L2T4-2.txt`,
    quote:
      "El plazo para la presentación del recurso de reposición ante la COMPIN es de 5 días contados desde la notificación de la respectiva resolución.",
    retrievedAt: "2026-12-10",
  },
  compendioL2T4_4: {
    file: `${E6}/L2T4-4.txt`,
    quote:
      "es necesario, como requisito mínimo, que se encuentren agotadas las instancias de reclamo ante la COMPIN",
    retrievedAt: "2026-12-10",
  },
  ds3Art40: {
    file: `${E6}/DS3-art40.txt`,
    quote:
      "Es competente para conocer de estos reclamos la Compin correspondiente al domicilio que el cotizante haya fijado en el contrato. El plazo para interponer estos reclamos, será de quince días hábiles contados desde la recepción del pronunciamiento de la ISAPRE",
    retrievedAt: "2026-12-10",
  },
  ds3Art47: {
    file: `${E8}/ds3-art47.txt`,
    quote:
      "El trabajador tendrá un plazo de quince días hábiles, contados desde la fecha del rechazo de cancelación del subsidio o de su pago insuficiente, para elevar el reclamo ante la Compin.",
    retrievedAt: "2026-12-10",
  },
  susesoCiclo: {
    file: `${E8}/suseso-ciclo-reclamo.txt`,
    quote:
      "Los afiliados/as a FONASA deben reclamar en primera instancia mediante un Recurso de Reposición ante la entidad pagadora del Subsidio de Incapacidad Laboral, ya sea la COMPIN o una Caja de Compensación (CCAF).",
    retrievedAt: "2026-12-10",
  },
  ds3Art19: {
    file: `${E7}/ds3-art19.txt`,
    quote: "para que lo complete dentro del 2° día hábil siguiente",
    retrievedAt: "2026-12-10",
  },
  ley19880: {
    file: `${E6}/l19880.txt`,
    quote: "Los plazos de días establecidos en esta ley son de días hábiles",
    retrievedAt: "2026-12-10",
  },
  decimalExample: {
    file: "docs/editorial/audits/licencia-medica-20261209/evidence/codex-reaudit/decimal.txt",
    quote:
      "promedio=701590.00 diario_exacto=23386.33333333333333333333333 diario_al_peso=23386 diario_Provida_al_peso=23106",
    retrievedAt: "2026-12-10",
  },
} as const;

export const LICENCIA_MEDICA_MODEL: readonly LicenciaMedicaModelClaim[] = [
  {
    id: "CC-01",
    title: "Carencia por duración de la licencia",
    scope:
      "Subsidio por incapacidad laboral de origen común; trabajadores dependientes e independientes, Fonasa o Isapre.",
    components: [
      {
        id: "CC-01.rule",
        kind: "rule",
        statement:
          "El subsidio se devenga desde el día 1 si la licencia autorizada dura más de 10 días; desde el día 4 si dura 10 días o menos.",
        sourceRefs: [REF.dfl44Art14, REF.compendioL3T1_5],
        effectiveFrom: "1978-01-01",
      },
      {
        id: "CC-01.condition.authorized",
        kind: "condition",
        statement:
          "La duración relevante es la de la licencia autorizada, no la solicitada.",
        sourceRefs: [REF.compendioL3T1_5],
        effectiveFrom: "1978-01-01",
      },
      {
        id: "CC-01.condition.days1to3",
        kind: "condition",
        statement:
          "En la licencia de 10 días o menos, los días 1 a 3 no generan subsidio.",
        sourceRefs: [REF.dfl44Art14],
        effectiveFrom: "1978-01-01",
      },
      {
        id: "CC-01.exception.public",
        kind: "exception",
        statement:
          "El sector público y los estatutos especiales tienen reglas propias.",
        sourceRefs: [REF.compendioL3T1_5],
        effectiveFrom: "1978-01-01",
      },
    ],
    relations: [],
    surfaces: ["article", "articleLead", "wizard", "derived"],
    assertions: [
      {
        id: "CC-01.article.rule",
        surface: "article",
        selector: "La regla fundamental: qué determina desde cuándo pagan",
        covers: [
          "CC-01.rule",
          "CC-01.condition.authorized",
          "CC-01.condition.days1to3",
          "CC-01.exception.public",
        ],
        mustInclude: [
          "10 días o menos",
          "día 4",
          "11 días o más",
          "día 1",
          "sector público",
        ],
        mutation: { from: "desde el día 4", to: "desde el día 5" },
      },
      {
        id: "CC-01.lead.rule",
        surface: "articleLead",
        selector: "answer",
        covers: ["CC-01.rule"],
        mustInclude: ["desde el cuarto día", "desde el primer día"],
        mutation: { from: "desde el cuarto día", to: "desde el tercer día" },
      },
      {
        id: "CC-01.wizard.short",
        surface: "wizard",
        selector: "licencia-corta-privado-dia-4",
        covers: ["CC-01.rule", "CC-01.condition.days1to3"],
        mustInclude: ["1 a 10 días", "día 4"],
        mutation: { from: "día 4", to: "día 5" },
      },
      {
        id: "CC-01.wizard.long",
        surface: "wizard",
        selector: "licencia-larga-privado-dia-1",
        covers: ["CC-01.rule"],
        mustInclude: ["11 días o más", "primer día"],
        mutation: { from: "primer día", to: "segundo día" },
      },
      {
        id: "CC-01.derived.rule",
        surface: "derived",
        selector: "article",
        covers: ["CC-01.rule"],
        mustInclude: ["10 días o menos", "día 4"],
        mutation: { from: "día 4", to: "día 5" },
      },
    ],
  },
  {
    id: "CC-02",
    title: "Continuidad de licencias y reliquidación",
    scope:
      "Subsidio por incapacidad laboral de origen común; trabajadores dependientes e independientes.",
    components: [
      {
        id: "CC-02.rule",
        kind: "rule",
        statement:
          "Las licencias continuas, sin solución de continuidad y por el mismo cuadro clínico, suman sus días para aplicar la carencia.",
        sourceRefs: [REF.compendioL3T1_5, REF.dictamen34891],
        effectiveFrom: "1978-01-01",
      },
      {
        id: "CC-02.condition.noGap",
        kind: "condition",
        statement:
          "No puede haber un día sin licencia entre una licencia y la siguiente.",
        sourceRefs: [REF.compendioL3T1_5],
        effectiveFrom: "1978-01-01",
      },
      {
        id: "CC-02.condition.clinicalPicture",
        kind: "condition",
        statement:
          "Debe tratarse del mismo cuadro clínico; un diagnóstico distinto puede corresponder al mismo cuadro y SUSESO puede determinarlo al resolver un caso.",
        sourceRefs: [REF.compendioL3T1_5, REF.dictamen34891],
        effectiveFrom: "1978-01-01",
      },
      {
        id: "CC-02.condition.reliquidation",
        kind: "condition",
        statement:
          "Si el total supera los 10 días, se reliquida el primer subsidio solo si se pagó con carencia; si ya se pagó desde el día 1, no corresponde reliquidar por ese concepto.",
        sourceRefs: [REF.dfl44Art14, REF.compendioL3T1_5, REF.dictamen34891],
        effectiveFrom: "1978-01-01",
      },
      {
        id: "CC-02.exception.separate",
        kind: "exception",
        statement:
          "Si hay un día sin licencia o se trata de cuadros clínicos distintos, la carencia se evalúa por separado.",
        sourceRefs: [REF.compendioL3T1_5],
        effectiveFrom: "1978-01-01",
      },
    ],
    relations: [
      {
        id: "CC-02.rel.base",
        from: "CC-02.rule",
        to: "CC-03.condition.firstLicenseBase",
        type: "requires",
        statement:
          "La continuidad reconocida activa la conservación de la base de la primera licencia de la serie.",
        sourceRefs: [REF.dictamen25245, REF.dictamen131921],
      },
    ],
    surfaces: [
      "article",
      "articleLead",
      "faq",
      "wizard",
      "wizardPage",
      "registry",
      "matrix",
      "derived",
    ],
    assertions: [
      {
        id: "CC-02.article.rule",
        surface: "article",
        selector: "Regla especial: licencias continuadas",
        covers: [
          "CC-02.rule",
          "CC-02.condition.noGap",
          "CC-02.condition.clinicalPicture",
          "CC-02.condition.reliquidation",
          "CC-02.exception.separate",
        ],
        mustInclude: [
          "sin solución de continuidad",
          "mismo cuadro clínico",
          "suman sus días",
          "si se pagó con carencia",
          "no corresponde reliquidar",
        ],
        mutation: {
          from: "si se pagó con carencia",
          to: "aunque se haya pagado desde el día 1",
        },
      },
      {
        id: "CC-02.lead.rule",
        surface: "articleLead",
        selector: "answer",
        covers: ["CC-02.rule", "CC-02.condition.reliquidation"],
        mustInclude: [
          "sin solución de continuidad",
          "mismo cuadro clínico",
          "reliquidar",
          "si se pagó con carencia",
        ],
        mutation: {
          from: "si se pagó con carencia",
          to: "aunque se haya pagado desde el día 1",
        },
      },
      {
        id: "CC-02.faq.short",
        surface: "faq",
        selector: "¿Si mi licencia es corta, siempre me pagan desde el día 1?",
        covers: ["CC-02.rule", "CC-02.condition.reliquidation"],
        mustInclude: [
          "sin solución de continuidad",
          "suman",
          "reliquidar",
          "si se pagó con carencia",
        ],
        mutation: {
          from: "si se pagó con carencia",
          to: "aunque se haya pagado desde el día 1",
        },
      },
      {
        id: "CC-02.faq.long",
        surface: "faq",
        selector:
          "¿Qué pasa si mi licencia de 11 días o más continúa una de 10 días o menos?",
        covers: ["CC-02.condition.reliquidation"],
        mustInclude: [
          "mismo cuadro clínico",
          "reliquidar",
          "si se pagó con carencia",
        ],
        mutation: {
          from: "si se pagó con carencia",
          to: "aunque se haya pagado desde el día 1",
        },
      },
      {
        id: "CC-02.faq.employer",
        surface: "faq",
        selector: "¿Mi empleador me paga los días de licencia?",
        covers: ["CC-02.exception.separate", "CC-02.condition.reliquidation"],
        mustInclude: [
          "que no sea continuación",
          "si la licencia corta es continuación",
        ],
        mutation: {
          from: "que no sea continuación",
          to: "aunque sea continuación",
        },
      },
      {
        id: "CC-02.wizard.continuation",
        surface: "wizard",
        selector: "licencia-continuacion-posible-dia-1",
        covers: ["CC-02.rule", "CC-02.condition.reliquidation"],
        mustInclude: [
          "sin solución de continuidad",
          "mismo cuadro clínico",
          "reliquidar",
          "si se pagó con carencia",
        ],
        mutation: {
          from: "si se pagó con carencia",
          to: "aunque se haya pagado desde el día 1",
        },
      },
      {
        id: "CC-02.wizard.long",
        surface: "wizard",
        selector: "licencia-larga-privado-dia-1",
        covers: ["CC-02.condition.reliquidation"],
        mustInclude: [
          "continúa una licencia anterior",
          "si se pagó con carencia",
        ],
        mutation: {
          from: "si se pagó con carencia",
          to: "aunque se haya pagado desde el día 1",
        },
      },
      {
        id: "CC-02.wizardPage.static",
        surface: "wizardPage",
        selector: "static",
        covers: ["CC-02.rule", "CC-02.condition.reliquidation"],
        mustInclude: ["suman", "reliquidar", "si se pagó con carencia"],
        mutation: {
          from: "si se pagó con carencia",
          to: "aunque se haya pagado desde el día 1",
        },
      },
      {
        id: "CC-02.registry.fixed1",
        surface: "registry",
        selector: "fixed.1",
        covers: ["CC-02.rule", "CC-02.condition.reliquidation"],
        mustInclude: [
          "sin solución de continuidad",
          "mismo cuadro clínico",
          "si se pagó con carencia",
        ],
        mutation: {
          from: "si se pagó con carencia",
          to: "aunque se haya pagado desde el día 1",
        },
      },
      {
        id: "CC-02.matrix.row",
        surface: "matrix",
        selector: "row",
        covers: [
          "CC-02.rule",
          "CC-02.condition.noGap",
          "CC-02.condition.clinicalPicture",
          "CC-02.condition.reliquidation",
          "CC-02.exception.separate",
        ],
        mustInclude: [
          "sin solución de continuidad",
          "mismo cuadro clínico",
          "si se pagó con carencia",
        ],
        mutation: {
          from: "si se pagó con carencia",
          to: "aunque se haya pagado desde el día 1",
        },
      },
      {
        id: "CC-02.derived.rule",
        surface: "derived",
        selector: "article",
        covers: ["CC-02.rule", "CC-02.condition.reliquidation"],
        mustInclude: ["sin solución de continuidad", "si se pagó con carencia"],
        mutation: {
          from: "si se pagó con carencia",
          to: "aunque se haya pagado desde el día 1",
        },
      },
    ],
  },
  {
    id: "CC-03",
    title: "Base de cálculo del subsidio para dependientes",
    scope:
      "Trabajadores dependientes del sector privado; los independientes tienen reglas propias.",
    components: [
      {
        id: "CC-03.rule",
        kind: "rule",
        statement:
          "El subsidio diario es el promedio de la remuneración mensual neta, del subsidio por incapacidad laboral o de ambos, devengados en los tres meses calendario más próximos al mes de inicio de la licencia, dividido por 30.",
        sourceRefs: [REF.compendioL3T1_3_2, REF.compendioL3T1_7_2],
        effectiveFrom: "1978-01-01",
      },
      {
        id: "CC-03.condition.net",
        kind: "condition",
        statement:
          "La remuneración neta es la remuneración imponible menos las cotizaciones personales de pensión y salud y el impuesto.",
        sourceRefs: [REF.compendioL3T1_7_2],
        effectiveFrom: "1978-01-01",
      },
      {
        id: "CC-03.condition.lookback",
        kind: "condition",
        statement:
          "Si faltan meses con remuneración o subsidio por incapacidad laboral, se puede buscar hasta 6 meses hacia atrás.",
        sourceRefs: [REF.compendioL3T1_3_2],
        effectiveFrom: "1978-01-01",
      },
      {
        id: "CC-03.condition.partialMonths",
        kind: "condition",
        statement: "No se descartan los meses con ingresos parciales.",
        sourceRefs: [REF.compendioL3T1_3_2],
        effectiveFrom: "1978-01-01",
      },
      {
        id: "CC-03.condition.occasional",
        kind: "condition",
        statement:
          "No se consideran las remuneraciones ocasionales o que correspondan a períodos mayores a un mes, como gratificaciones, bonificaciones o aguinaldos.",
        sourceRefs: [REF.dfl44Art10],
        effectiveFrom: "1978-01-01",
      },
      {
        id: "CC-03.condition.cesantiaExcluded",
        kind: "condition",
        statement: "El subsidio de cesantía se exceptúa de la base de cálculo.",
        sourceRefs: [REF.dfl44Art8],
        effectiveFrom: "1978-01-01",
      },
      {
        id: "CC-03.condition.afcNotInBase",
        kind: "condition",
        statement:
          "La cotización del seguro de cesantía no se resta de la base: se descuenta después, del subsidio.",
        sourceRefs: [REF.compendioL3T1_7_2],
        effectiveFrom: "1978-01-01",
      },
      {
        id: "CC-03.condition.firstLicenseBase",
        kind: "condition",
        statement:
          "En licencias continuadas, la base de cálculo se conserva desde la primera licencia de la serie, con los reajustes legales que correspondan.",
        sourceRefs: [REF.dictamen25245, REF.dictamen131921, REF.dfl44Art18],
        effectiveFrom: "2006-05-25",
      },
    ],
    relations: [
      {
        id: "CC-03.rel.continuity",
        from: "CC-03.condition.firstLicenseBase",
        to: "CC-02.rule",
        type: "requires",
        statement:
          "La conservación de la base de la primera licencia exige que la serie sea reconocida como continuada.",
        sourceRefs: [REF.dictamen25245],
      },
    ],
    surfaces: [
      "article",
      "articleLead",
      "faq",
      "wizard",
      "registry",
      "matrix",
      "derived",
    ],
    assertions: [
      {
        id: "CC-03.article.formula",
        surface: "article",
        selector: "Cuánto es el subsidio: cómo se calcula",
        covers: [
          "CC-03.rule",
          "CC-03.condition.net",
          "CC-03.condition.lookback",
          "CC-03.condition.partialMonths",
          "CC-03.condition.occasional",
          "CC-03.condition.cesantiaExcluded",
          "CC-03.condition.afcNotInBase",
          "CC-03.condition.firstLicenseBase",
        ],
        mustInclude: [
          "tres meses calendario más próximos",
          "dividido por 30",
          "subsidio por incapacidad laboral o de ambos",
          "El subsidio de cesantía se exceptúa",
          "primera licencia de la serie",
          "reajustes legales",
        ],
        mutation: {
          from: "primera licencia de la serie",
          to: "licencia actual",
        },
      },
      {
        id: "CC-03.lead.base",
        surface: "articleLead",
        selector: "answer",
        covers: ["CC-03.rule"],
        mustInclude: [
          "trabajadores dependientes",
          "subsidios por incapacidad laboral",
          "reglas propias",
        ],
        mutation: {
          from: "trabajadores dependientes",
          to: "todos los trabajadores",
        },
      },
      {
        id: "CC-03.faq.formula",
        surface: "faq",
        selector:
          "¿La fórmula incluye los subsidios por incapacidad laboral que recibí antes?",
        covers: ["CC-03.rule", "CC-03.condition.cesantiaExcluded"],
        mustInclude: [
          "Para trabajadores dependientes",
          "subsidio por incapacidad laboral",
          "subsidio de cesantía se exceptúa",
        ],
        mutation: {
          from: "subsidio por incapacidad laboral",
          to: "cualquier subsidio",
        },
      },
      {
        id: "CC-03.wizard.formula",
        surface: "wizard",
        selector: "licencia-corta-privado-dia-4",
        covers: [
          "CC-03.rule",
          "CC-03.condition.lookback",
          "CC-03.condition.occasional",
          "CC-03.condition.cesantiaExcluded",
          "CC-03.condition.firstLicenseBase",
        ],
        mustInclude: [
          "tres meses calendario más próximos",
          "dividido por 30",
          "subsidios por incapacidad laboral",
          "subsidio de cesantía se exceptúa",
          "primera licencia",
        ],
        mutation: {
          from: "dividido por 30",
          to: "dividido por 60",
        },
      },
      {
        id: "CC-03.registry.formula",
        surface: "registry",
        selector: "fixed.0",
        covers: [
          "CC-03.rule",
          "CC-03.condition.cesantiaExcluded",
          "CC-03.condition.firstLicenseBase",
        ],
        mustInclude: [
          "Para trabajadores dependientes",
          "promedio",
          "subsidio por incapacidad laboral",
          "primera licencia de la serie",
        ],
        mutation: {
          from: "primera licencia de la serie",
          to: "licencia actual",
        },
      },
      {
        id: "CC-03.matrix.row",
        surface: "matrix",
        selector: "row",
        covers: [
          "CC-03.rule",
          "CC-03.condition.firstLicenseBase",
          "CC-03.condition.cesantiaExcluded",
        ],
        mustInclude: [
          "primera licencia de la serie",
          "reajustes legales",
          "subsidio de cesantía se exceptúa",
        ],
        mutation: {
          from: "primera licencia de la serie",
          to: "licencia actual",
        },
      },
      {
        id: "CC-03.derived.rule",
        surface: "derived",
        selector: "article",
        covers: [
          "CC-03.rule",
          "CC-03.condition.firstLicenseBase",
          "CC-03.condition.cesantiaExcluded",
        ],
        mustInclude: [
          "primera licencia de la serie",
          "subsidio de cesantía se exceptúa",
        ],
        mutation: {
          from: "primera licencia de la serie",
          to: "licencia actual",
        },
      },
    ],
  },
  {
    id: "CC-04",
    title: "Cotización personal del seguro de cesantía",
    scope:
      "Trabajadores con contrato indefinido; los de plazo fijo no pagan el 0,6%.",
    components: [
      {
        id: "CC-04.rule",
        kind: "rule",
        statement:
          "La cotización personal del seguro de cesantía (0,6%) se descuenta del subsidio sobre la remuneración imponible para ese seguro del mes anterior al inicio de la licencia o, en su defecto, la pactada en el contrato de trabajo.",
        sourceRefs: [REF.ley19728, REF.compendioL3T1_7_2],
        effectiveFrom: "2002-10-01",
      },
      {
        id: "CC-04.condition.period",
        kind: "condition",
        statement:
          "El descuento cubre todo el período de incapacidad, incluidos los días de carencia, si se paga al menos un día de subsidio; en licencias continuadas, el período se considera en conjunto.",
        sourceRefs: [REF.compendioL3T1_7_2],
        effectiveFrom: "2002-10-01",
      },
      {
        id: "CC-04.condition.noSubsidy",
        kind: "condition",
        statement:
          "Si el reposo no genera ningún día de subsidio, no hay descuento.",
        sourceRefs: [REF.compendioL3T1_7_2],
        effectiveFrom: "2002-10-01",
      },
      {
        id: "CC-04.condition.capLegal",
        kind: "condition",
        statement:
          "La ley fija el tope imponible de la AFC en 90 UF reajustables anualmente.",
        sourceRefs: [REF.ley19728],
        effectiveFrom: "2002-10-01",
      },
      {
        id: "CC-04.condition.capCurrent",
        kind: "condition",
        statement:
          "Desde febrero de 2026, el tope imponible vigente de la AFC es 135,2 UF.",
        sourceRefs: [REF.spTopes2026],
        effectiveFrom: "2026-02-01",
      },
      {
        id: "CC-04.exception.house",
        kind: "exception",
        statement:
          "No aplica a trabajadores de casa particular ni a quienes hayan cotizado 11 años en esa relación laboral.",
        sourceRefs: [REF.ley19728],
        effectiveFrom: "2002-10-01",
      },
    ],
    relations: [
      {
        id: "CC-04.rel.base",
        from: "CC-04.rule",
        to: "CC-03.condition.afcNotInBase",
        type: "distinctFrom",
        statement:
          "La AFC se descuenta del subsidio, no de la base de cálculo.",
        sourceRefs: [REF.compendioL3T1_7_2],
      },
    ],
    surfaces: ["article", "registry", "matrix"],
    assertions: [
      {
        id: "CC-04.article.rule",
        surface: "article",
        selector: "Cuánto es el subsidio: cómo se calcula",
        covers: [
          "CC-04.rule",
          "CC-04.condition.period",
          "CC-04.condition.noSubsidy",
          "CC-04.condition.capLegal",
          "CC-04.condition.capCurrent",
          "CC-04.exception.house",
        ],
        mustInclude: [
          "0,6%",
          "en su defecto, la pactada en el contrato",
          "todo el período de incapacidad",
          "90 UF reajustables",
          "135,2 UF",
          "casa particular",
          "11 años",
        ],
        mutation: {
          from: "90 UF reajustables",
          to: "90 UF fijas",
        },
      },
      {
        id: "CC-04.registry.fixed0",
        surface: "registry",
        selector: "fixed.0",
        covers: [
          "CC-04.rule",
          "CC-04.condition.period",
          "CC-04.condition.capLegal",
          "CC-04.condition.capCurrent",
          "CC-04.exception.house",
        ],
        mustInclude: [
          "0,6%",
          "en su defecto, la pactada en el contrato",
          "todo el período de incapacidad",
          "90 UF reajustables",
          "135,2 UF",
          "casa particular",
          "11 años",
        ],
        mutation: {
          from: "135,2 UF",
          to: "90 UF",
        },
      },
      {
        id: "CC-04.matrix.row",
        surface: "matrix",
        selector: "row",
        covers: [
          "CC-04.rule",
          "CC-04.condition.period",
          "CC-04.condition.capLegal",
          "CC-04.condition.capCurrent",
          "CC-04.exception.house",
        ],
        mustInclude: [
          "90 UF reajustables",
          "135,2 UF",
          "casa particular",
          "11 años",
        ],
        mutation: {
          from: "135,2 UF",
          to: "90 UF",
        },
      },
    ],
  },
  {
    id: "CC-05",
    title: "Reposición Fonasa por rechazo o reducción",
    scope: "Trabajadores dependientes e independientes afiliados a Fonasa.",
    components: [
      {
        id: "CC-05.rule",
        kind: "rule",
        statement:
          "Contra el rechazo o la reducción de la COMPIN procede reposición ante la misma COMPIN dentro de 5 días hábiles desde la notificación de la resolución.",
        sourceRefs: [REF.compendioL2T4_2, REF.ley19880],
        effectiveFrom: "2003-05-22",
      },
      {
        id: "CC-05.condition.notice",
        kind: "condition",
        statement:
          "La COMPIN debe notificar por escrito el derecho a reposición.",
        sourceRefs: [REF.compendioL2T4_2],
        effectiveFrom: "2003-05-22",
      },
      {
        id: "CC-05.deadline",
        kind: "deadline",
        statement:
          "5 días hábiles desde la notificación de la resolución de la COMPIN.",
        sourceRefs: [REF.compendioL2T4_2, REF.ley19880],
        effectiveFrom: "2003-05-22",
        startEventId: "CC-05.start",
      },
      {
        id: "CC-05.start",
        kind: "startEvent",
        statement: "Notificación de la resolución de la COMPIN.",
        sourceRefs: [REF.compendioL2T4_2],
        effectiveFrom: "2003-05-22",
      },
    ],
    relations: [],
    surfaces: ["article", "wizard", "registry", "matrix", "derived"],
    assertions: [
      {
        id: "CC-05.article.rule",
        surface: "article",
        selector: "Plazos que debes conocer",
        covers: [
          "CC-05.rule",
          "CC-05.condition.notice",
          "CC-05.deadline",
          "CC-05.start",
        ],
        mustInclude: [
          "Fonasa",
          "5 días hábiles",
          "notificación de la resolución",
          "reposición",
        ],
        mutation: {
          from: "5 días hábiles",
          to: "15 días hábiles",
        },
      },
      {
        id: "CC-05.wizard.rule",
        surface: "wizard",
        selector: "licencia-apelar",
        covers: ["CC-05.rule", "CC-05.deadline"],
        mustInclude: ["Fonasa", "5 días hábiles", "reposición"],
        mutation: {
          from: "5 días hábiles",
          to: "15 días hábiles",
        },
      },
      {
        id: "CC-05.registry.fixed2",
        surface: "registry",
        selector: "fixed.2",
        covers: ["CC-05.rule", "CC-05.deadline"],
        mustInclude: ["Fonasa", "5 días hábiles", "reposición"],
        mutation: {
          from: "5 días hábiles",
          to: "15 días hábiles",
        },
      },
      {
        id: "CC-05.matrix.row",
        surface: "matrix",
        selector: "row",
        covers: [
          "CC-05.rule",
          "CC-05.condition.notice",
          "CC-05.deadline",
          "CC-05.start",
        ],
        mustInclude: [
          "5 días hábiles",
          "notificación",
          "dependientes e independientes",
        ],
        mutation: {
          from: "5 días hábiles",
          to: "15 días hábiles",
        },
      },
      {
        id: "CC-05.derived.rule",
        surface: "derived",
        selector: "article",
        covers: ["CC-05.rule", "CC-05.deadline"],
        mustInclude: ["5 días hábiles", "notificación de la resolución"],
        mutation: { from: "5 días hábiles", to: "15 días hábiles" },
      },
    ],
  },
  {
    id: "CC-06",
    title: "Reclamo Isapre por rechazo o reducción",
    scope: "Trabajadores dependientes e independientes afiliados a Isapre.",
    components: [
      {
        id: "CC-06.rule",
        kind: "rule",
        statement:
          "El reclamo se presenta ante la COMPIN correspondiente al domicilio fijado en el contrato de salud, dentro de 15 días hábiles desde la recepción del pronunciamiento de la Isapre; si la COMPIN mantiene total o parcialmente el rechazo o la reducción, procede reposición ante la misma COMPIN dentro de 5 días hábiles desde la notificación.",
        sourceRefs: [REF.ds3Art40, REF.compendioL2T4_2, REF.ley19880],
        effectiveFrom: "1984-01-01",
      },
      {
        id: "CC-06.condition.domicile",
        kind: "condition",
        statement:
          "La COMPIN competente es la correspondiente al domicilio fijado en el contrato de salud.",
        sourceRefs: [REF.ds3Art40],
        effectiveFrom: "1984-01-01",
      },
      {
        id: "CC-06.condition.legitimation",
        kind: "condition",
        statement:
          "Puede reclamar la persona trabajadora o sus cargas familiares si la Isapre rechaza o modifica la licencia; el empleador, si estima que la autorización es improcedente o excesiva.",
        sourceRefs: [REF.compendioL2T4_2],
        effectiveFrom: "1984-01-01",
      },
      {
        id: "CC-06.condition.grounds",
        kind: "condition",
        statement:
          "Procede contra el rechazo, la modificación o la reducción de la licencia.",
        sourceRefs: [REF.compendioL2T4_2],
        effectiveFrom: "1984-01-01",
      },
      {
        id: "CC-06.deadline.reclamo",
        kind: "deadline",
        statement:
          "15 días hábiles desde la recepción del pronunciamiento de la Isapre.",
        sourceRefs: [REF.ds3Art40, REF.ley19880],
        effectiveFrom: "1984-01-01",
        startEventId: "CC-06.start.reclamo",
      },
      {
        id: "CC-06.start.reclamo",
        kind: "startEvent",
        statement: "Recepción del pronunciamiento de la Isapre.",
        sourceRefs: [REF.ds3Art40],
        effectiveFrom: "1984-01-01",
      },
      {
        id: "CC-06.deadline.reposicion",
        kind: "deadline",
        statement:
          "5 días hábiles desde la notificación de la resolución de la COMPIN.",
        sourceRefs: [REF.compendioL2T4_2, REF.ley19880],
        effectiveFrom: "1984-01-01",
        startEventId: "CC-06.start.reposicion",
      },
      {
        id: "CC-06.start.reposicion",
        kind: "startEvent",
        statement: "Notificación de la resolución de la COMPIN.",
        sourceRefs: [REF.compendioL2T4_2],
        effectiveFrom: "1984-01-01",
      },
    ],
    relations: [
      {
        id: "CC-06.rel.reposicion",
        from: "CC-06.deadline.reclamo",
        to: "CC-06.deadline.reposicion",
        type: "requires",
        statement:
          "La reposición ante la misma COMPIN solo procede si la COMPIN mantiene el rechazo o la reducción.",
        sourceRefs: [REF.compendioL2T4_2],
      },
    ],
    surfaces: [
      "article",
      "wizard",
      "wizardPage",
      "registry",
      "matrix",
      "derived",
    ],
    assertions: [
      {
        id: "CC-06.article.rule",
        surface: "article",
        selector: "Plazos que debes conocer",
        covers: [
          "CC-06.rule",
          "CC-06.condition.domicile",
          "CC-06.condition.legitimation",
          "CC-06.condition.grounds",
          "CC-06.deadline.reclamo",
          "CC-06.start.reclamo",
          "CC-06.deadline.reposicion",
          "CC-06.start.reposicion",
        ],
        mustInclude: [
          "15 días hábiles desde la recepción del pronunciamiento",
          "domicilio fijado en el contrato de salud",
          "5 días hábiles desde la notificación",
          "legitimación",
        ],
        mutation: {
          from: "recepción del pronunciamiento",
          to: "emisión del pronunciamiento",
        },
      },
      {
        id: "CC-06.wizard.apelar",
        surface: "wizard",
        selector: "licencia-apelar",
        covers: [
          "CC-06.rule",
          "CC-06.condition.domicile",
          "CC-06.condition.legitimation",
          "CC-06.deadline.reclamo",
          "CC-06.start.reclamo",
          "CC-06.deadline.reposicion",
          "CC-06.start.reposicion",
        ],
        mustInclude: [
          "15 días hábiles",
          "domicilio fijado en el contrato",
          "reposición",
          "5 días hábiles",
        ],
        mutation: {
          from: "recepción del pronunciamiento",
          to: "emisión del pronunciamiento",
        },
      },
      {
        id: "CC-06.wizard.continuation",
        surface: "wizard",
        selector: "licencia-continuacion-posible-dia-1",
        covers: [
          "CC-06.rule",
          "CC-06.deadline.reclamo",
          "CC-06.start.reclamo",
          "CC-06.deadline.reposicion",
          "CC-06.start.reposicion",
        ],
        mustInclude: [
          "Isapre",
          "15 días hábiles",
          "reposición",
          "5 días hábiles",
        ],
        mutation: {
          from: "5 días hábiles",
          to: "15 días hábiles",
        },
      },
      {
        id: "CC-06.wizardPage.scope",
        surface: "wizardPage",
        selector: "static",
        covers: ["CC-06.rule"],
        mustInclude: ["origen común", "maternidad"],
        mutation: {
          from: "origen común",
          to: "toda licencia",
        },
      },
      {
        id: "CC-06.registry.fixed2",
        surface: "registry",
        selector: "fixed.2",
        covers: [
          "CC-06.rule",
          "CC-06.condition.domicile",
          "CC-06.condition.legitimation",
          "CC-06.deadline.reclamo",
          "CC-06.start.reclamo",
          "CC-06.deadline.reposicion",
          "CC-06.start.reposicion",
        ],
        mustInclude: [
          "15 días hábiles desde la recepción",
          "domicilio fijado en el contrato",
          "5 días hábiles",
          "cargas familiares",
          "empleador",
        ],
        mutation: {
          from: "recepción del pronunciamiento",
          to: "emisión del pronunciamiento",
        },
      },
      {
        id: "CC-06.matrix.row",
        surface: "matrix",
        selector: "row",
        covers: [
          "CC-06.rule",
          "CC-06.condition.domicile",
          "CC-06.condition.legitimation",
          "CC-06.deadline.reclamo",
          "CC-06.start.reclamo",
          "CC-06.deadline.reposicion",
          "CC-06.start.reposicion",
        ],
        mustInclude: [
          "15 días hábiles",
          "domicilio fijado en el contrato",
          "5 días hábiles",
          "cargas familiares",
          "empleador",
        ],
        mutation: {
          from: "recepción del pronunciamiento",
          to: "emisión del pronunciamiento",
        },
      },
      {
        id: "CC-06.derived.rule",
        surface: "derived",
        selector: "article",
        covers: ["CC-06.rule", "CC-06.deadline.reclamo"],
        mustInclude: ["15 días hábiles", "recepción del pronunciamiento"],
        mutation: {
          from: "recepción del pronunciamiento",
          to: "emisión del pronunciamiento",
        },
      },
    ],
  },
  {
    id: "CC-07",
    title: "Resolución de la reposición",
    scope: "Fonasa e Isapre.",
    components: [
      {
        id: "CC-07.rule",
        kind: "rule",
        statement:
          "La COMPIN debe resolver la reposición dentro de 30 días hábiles desde la presentación.",
        sourceRefs: [REF.compendioL2T4_2, REF.ley19880],
        effectiveFrom: "2003-05-22",
      },
      {
        id: "CC-07.condition.businessDays",
        kind: "condition",
        statement: "Los plazos de días de la Ley 19.880 son hábiles.",
        sourceRefs: [REF.ley19880],
        effectiveFrom: "2003-05-22",
      },
      {
        id: "CC-07.deadline",
        kind: "deadline",
        statement: "30 días hábiles desde la presentación de la reposición.",
        sourceRefs: [REF.compendioL2T4_2, REF.ley19880],
        effectiveFrom: "2003-05-22",
        startEventId: "CC-07.start",
      },
      {
        id: "CC-07.start",
        kind: "startEvent",
        statement: "Presentación de la reposición.",
        sourceRefs: [REF.compendioL2T4_2],
        effectiveFrom: "2003-05-22",
      },
    ],
    relations: [],
    surfaces: ["article", "wizard", "registry", "matrix"],
    assertions: [
      {
        id: "CC-07.article.rule",
        surface: "article",
        selector: "Plazos que debes conocer",
        covers: [
          "CC-07.rule",
          "CC-07.condition.businessDays",
          "CC-07.deadline",
          "CC-07.start",
        ],
        mustInclude: ["30 días hábiles", "presentación"],
        mutation: {
          from: "30 días hábiles",
          to: "30 días corridos",
        },
      },
      {
        id: "CC-07.wizard.apelar",
        surface: "wizard",
        selector: "licencia-apelar",
        covers: ["CC-07.rule", "CC-07.deadline"],
        mustInclude: ["30 días hábiles", "presentación"],
        mutation: {
          from: "30 días hábiles",
          to: "30 días corridos",
        },
      },
      {
        id: "CC-07.registry.fixed2",
        surface: "registry",
        selector: "fixed.2",
        covers: ["CC-07.rule", "CC-07.deadline"],
        mustInclude: ["30 días hábiles", "presentación"],
        mutation: {
          from: "30 días hábiles",
          to: "30 días corridos",
        },
      },
      {
        id: "CC-07.matrix.row",
        surface: "matrix",
        selector: "row",
        covers: [
          "CC-07.rule",
          "CC-07.condition.businessDays",
          "CC-07.deadline",
          "CC-07.start",
        ],
        mustInclude: ["30 días hábiles", "presentación"],
        mutation: {
          from: "30 días hábiles",
          to: "30 días corridos",
        },
      },
    ],
  },
  {
    id: "CC-08",
    title: "Reclamación general ante la SUSESO por rechazo o reducción",
    scope:
      "Fonasa e Isapre; sector público y privado; solo rechazo o reducción de la licencia.",
    components: [
      {
        id: "CC-08.rule",
        kind: "rule",
        statement:
          "La SUSESO no es una instancia de apelación. Solo admite la reclamación cuando se agotaron las instancias de reclamo ante la COMPIN y existe pronunciamiento sobre la reposición; si repusieron varias partes, deben estar resueltas todas las reposiciones presentadas.",
        sourceRefs: [REF.compendioL2T4_4, REF.compendioL2T4_2],
        effectiveFrom: "2026-07-21",
      },
      {
        id: "CC-08.condition.scope",
        kind: "condition",
        statement:
          "La vía general aplica al rechazo o a la reducción de la licencia, no a una controversia sobre el cálculo o el pago del subsidio.",
        sourceRefs: [REF.compendioL2T4_4, REF.susesoCiclo],
        effectiveFrom: "2026-07-21",
      },
      {
        id: "CC-08.condition.exhaustion",
        kind: "condition",
        statement:
          "Debe existir pronunciamiento de la COMPIN sobre la reposición y, si repusieron varias partes, todas las reposiciones deben estar resueltas.",
        sourceRefs: [REF.compendioL2T4_4],
        effectiveFrom: "2026-07-21",
      },
      {
        id: "CC-08.deadline",
        kind: "deadline",
        statement: "6 meses corridos desde el término de cada licencia.",
        sourceRefs: [REF.compendioL2T4_4, REF.compendioL3T1_8Circular],
        effectiveFrom: "2026-07-21",
        startEventId: "CC-08.start",
      },
      {
        id: "CC-08.start",
        kind: "startEvent",
        statement: "Término de cada licencia.",
        sourceRefs: [REF.compendioL2T4_4],
        effectiveFrom: "2026-07-21",
      },
    ],
    relations: [
      {
        id: "CC-08.rel.calculation",
        from: "CC-08.rule",
        to: "CC-14.rule",
        type: "distinctFrom",
        statement:
          "La reclamación general por rechazo o reducción es distinta de la controversia por cálculo o pago insuficiente.",
        sourceRefs: [REF.susesoCiclo],
      },
    ],
    surfaces: ["article", "wizard", "registry", "matrix", "derived"],
    assertions: [
      {
        id: "CC-08.article.rule",
        surface: "article",
        selector: "Plazos que debes conocer",
        covers: [
          "CC-08.rule",
          "CC-08.condition.scope",
          "CC-08.condition.exhaustion",
          "CC-08.deadline",
          "CC-08.start",
        ],
        mustInclude: [
          "no es una instancia de apelación",
          "agotaron las instancias de reclamo ante la COMPIN",
          "resueltas todas las reposiciones",
          "6 meses corridos desde el término de cada licencia",
          "Caja de Compensación",
        ],
        mutation: {
          from: "rechazo o reducción",
          to: "cualquier discrepancia",
        },
      },
      {
        id: "CC-08.wizard.apelar",
        surface: "wizard",
        selector: "licencia-apelar",
        covers: ["CC-08.rule", "CC-08.condition.exhaustion", "CC-08.deadline"],
        mustInclude: [
          "SUSESO",
          "agotaron las instancias",
          "resueltas todas las reposiciones",
          "6 meses corridos",
        ],
        mutation: {
          from: "6 meses corridos",
          to: "6 meses desde la notificación",
        },
      },
      {
        id: "CC-08.registry.fixed2",
        surface: "registry",
        selector: "fixed.2",
        covers: ["CC-08.rule", "CC-08.condition.scope", "CC-08.deadline"],
        mustInclude: [
          "no es una instancia de apelación",
          "agotaron las instancias",
          "resueltas todas las reposiciones",
          "6 meses corridos",
          "Caja de Compensación",
        ],
        mutation: {
          from: "6 meses corridos",
          to: "6 meses desde la notificación",
        },
      },
      {
        id: "CC-08.matrix.row",
        surface: "matrix",
        selector: "row",
        covers: [
          "CC-08.rule",
          "CC-08.condition.scope",
          "CC-08.condition.exhaustion",
          "CC-08.deadline",
        ],
        mustInclude: [
          "agotaron las instancias",
          "resueltas todas las reposiciones",
          "6 meses corridos",
          "Caja de Compensación",
        ],
        mutation: {
          from: "6 meses corridos",
          to: "6 meses desde la notificación",
        },
      },
      {
        id: "CC-08.derived.rule",
        surface: "derived",
        selector: "article",
        covers: ["CC-08.rule", "CC-08.deadline"],
        mustInclude: ["agotaron las instancias", "6 meses corridos"],
        mutation: {
          from: "6 meses corridos",
          to: "6 meses desde la notificación",
        },
      },
    ],
  },
  {
    id: "CC-09",
    title: "Excepciones al plazo de reclamación ante la SUSESO",
    scope: "Ídem CC-08; solo rechazo o reducción de la licencia.",
    components: [
      {
        id: "CC-09.rule",
        kind: "rule",
        statement:
          "El cómputo de los 6 meses no se aplica cuando existen gestiones útiles que suspenden el plazo, cuando hay caso fortuito o fuerza mayor —incluido el atraso de la COMPIN que excede su plazo para pronunciarse y te impide reclamar a tiempo—, ni respecto de licencias anteriores a una pensión de invalidez con dictamen definitivo y legalmente ejecutoriado que fueron rechazadas o reducidas.",
        sourceRefs: [REF.compendioL2T4_4, REF.compendioL3T1_8Circular],
        effectiveFrom: "2026-07-21",
      },
      {
        id: "CC-09.condition.utiles",
        kind: "condition",
        statement:
          "Las gestiones útiles deben ser oportunas y suspender el plazo.",
        sourceRefs: [REF.compendioL2T4_4],
        effectiveFrom: "2026-07-21",
      },
      {
        id: "CC-09.condition.delay",
        kind: "condition",
        statement:
          "El atraso de la COMPIN debe exceder el plazo establecido para su pronunciamiento e impedir el reclamo oportuno.",
        sourceRefs: [REF.compendioL2T4_4],
        effectiveFrom: "2026-07-21",
      },
      {
        id: "CC-09.condition.invalidity",
        kind: "condition",
        statement:
          "La excepción de invalidez exige dictamen definitivo y legalmente ejecutoriado y se refiere a licencias anteriores a la pensión que fueron rechazadas o reducidas.",
        sourceRefs: [REF.compendioL2T4_4],
        effectiveFrom: "2026-07-21",
      },
    ],
    relations: [
      {
        id: "CC-09.rel.calculation",
        from: "CC-09.rule",
        to: "CC-14.rule",
        type: "distinctFrom",
        statement:
          "Las excepciones del reclamo por rechazo o reducción no se aplican a la controversia de cálculo o pago.",
        sourceRefs: [REF.susesoCiclo],
      },
    ],
    surfaces: ["article", "wizard", "registry", "matrix"],
    assertions: [
      {
        id: "CC-09.article.rule",
        surface: "article",
        selector: "Plazos que debes conocer",
        covers: [
          "CC-09.rule",
          "CC-09.condition.utiles",
          "CC-09.condition.delay",
          "CC-09.condition.invalidity",
        ],
        mustInclude: [
          "gestiones útiles que suspenden",
          "caso fortuito o fuerza mayor",
          "atraso de la COMPIN que excede su plazo",
          "pensión de invalidez",
          "rechazadas o reducidas",
        ],
        mutation: {
          from: "excede su plazo",
          to: "no excede su plazo",
        },
      },
      {
        id: "CC-09.wizard.apelar",
        surface: "wizard",
        selector: "licencia-apelar",
        covers: [
          "CC-09.rule",
          "CC-09.condition.delay",
          "CC-09.condition.invalidity",
        ],
        mustInclude: [
          "gestiones útiles",
          "caso fortuito o fuerza mayor",
          "atraso de la COMPIN",
          "pensión de invalidez",
          "rechazadas o reducidas",
        ],
        mutation: {
          from: "excede su plazo",
          to: "no excede su plazo",
        },
      },
      {
        id: "CC-09.registry.fixed2",
        surface: "registry",
        selector: "fixed.2",
        covers: [
          "CC-09.rule",
          "CC-09.condition.delay",
          "CC-09.condition.invalidity",
        ],
        mustInclude: [
          "gestiones útiles",
          "caso fortuito o fuerza mayor",
          "atraso de la COMPIN",
          "pensión de invalidez",
          "rechazadas o reducidas",
        ],
        mutation: {
          from: "excede su plazo",
          to: "no excede su plazo",
        },
      },
      {
        id: "CC-09.matrix.row",
        surface: "matrix",
        selector: "row",
        covers: [
          "CC-09.rule",
          "CC-09.condition.utiles",
          "CC-09.condition.delay",
          "CC-09.condition.invalidity",
        ],
        mustInclude: [
          "gestiones útiles",
          "caso fortuito o fuerza mayor",
          "atraso de la COMPIN",
          "pensión de invalidez",
          "rechazadas o reducidas",
        ],
        mutation: {
          from: "excede su plazo",
          to: "no excede su plazo",
        },
      },
    ],
  },
  {
    id: "CC-10",
    title: "Prescripción del cobro del subsidio",
    scope:
      "Subsidio de origen común; las licencias de protección a la maternidad tienen reglas propias.",
    components: [
      {
        id: "CC-10.rule",
        kind: "rule",
        statement:
          "El derecho a cobrar el subsidio prescribe en 6 meses corridos desde el término de la respectiva licencia; en licencias continuadas, por separado para cada una, desde su término o desde su autorización si esta fue posterior.",
        sourceRefs: [REF.compendioL3T1_8Circular, REF.compendioL2T4_4],
        effectiveFrom: "2026-07-21",
      },
      {
        id: "CC-10.condition.individual",
        kind: "condition",
        statement:
          "El plazo se cuenta por separado para cada licencia continuada.",
        sourceRefs: [REF.compendioL3T1_8Circular],
        effectiveFrom: "2026-07-21",
      },
      {
        id: "CC-10.condition.authorization",
        kind: "condition",
        statement:
          "Si la autorización fue posterior al término de la licencia, el plazo se cuenta desde la autorización.",
        sourceRefs: [REF.compendioL3T1_8Circular],
        effectiveFrom: "2026-07-21",
      },
      {
        id: "CC-10.exception.gestion",
        kind: "exception",
        statement: "Una gestión útil oportuna interrumpe la prescripción.",
        sourceRefs: [REF.compendioL3T1_9],
        effectiveFrom: "2026-07-21",
      },
      {
        id: "CC-10.exception.force",
        kind: "exception",
        statement:
          "El caso fortuito o la fuerza mayor acreditados impiden aplicarla.",
        sourceRefs: [REF.compendioL3T1_9],
        effectiveFrom: "2026-07-21",
      },
      {
        id: "CC-10.condition.residualDiscrepancy",
        kind: "condition",
        statement:
          "El §8 vigente conserva un párrafo residual que menciona la última licencia de origen común; la Circular 3.917/2026 agrega el cómputo individual y la autorización posterior. Se sigue la regla de la Circular.",
        sourceRefs: [REF.compendioL3T1_8Residual, REF.compendioL3T1_8Circular],
        effectiveFrom: "2026-07-21",
      },
      {
        id: "CC-10.deadline",
        kind: "deadline",
        statement:
          "6 meses corridos desde el término de la respectiva licencia.",
        sourceRefs: [REF.compendioL3T1_8Circular],
        effectiveFrom: "2026-07-21",
        startEventId: "CC-10.start",
      },
      {
        id: "CC-10.start",
        kind: "startEvent",
        statement: "Término de la respectiva licencia.",
        sourceRefs: [REF.compendioL3T1_8Circular],
        effectiveFrom: "2026-07-21",
      },
    ],
    relations: [
      {
        id: "CC-10.rel.reclamo",
        from: "CC-10.rule",
        to: "CC-08.rule",
        type: "distinctFrom",
        statement:
          "La prescripción del cobro es un plazo distinto del reclamo ante la SUSESO.",
        sourceRefs: [REF.compendioL3T1_8Circular, REF.compendioL2T4_4],
      },
    ],
    surfaces: ["article", "registry", "matrix"],
    assertions: [
      {
        id: "CC-10.article.rule",
        surface: "article",
        selector: "Plazos que debes conocer",
        covers: [
          "CC-10.rule",
          "CC-10.condition.individual",
          "CC-10.condition.authorization",
          "CC-10.deadline",
          "CC-10.start",
        ],
        mustInclude: [
          "6 meses corridos",
          "por separado para cada una",
          "desde su autorización, si esta fue posterior",
        ],
        mutation: {
          from: "por separado para cada una",
          to: "desde el término de la última",
        },
      },
      {
        id: "CC-10.article.exceptions",
        surface: "article",
        selector: "Plazos que debes conocer",
        covers: [
          "CC-10.exception.gestion",
          "CC-10.exception.force",
          "CC-10.condition.residualDiscrepancy",
        ],
        mustInclude: ["interrumpe", "caso fortuito", "fuerza mayor"],
        mutation: {
          from: "interrumpe",
          to: "nunca interrumpe",
        },
      },
      {
        id: "CC-10.registry.fixed2",
        surface: "registry",
        selector: "fixed.2",
        covers: [
          "CC-10.rule",
          "CC-10.condition.individual",
          "CC-10.condition.authorization",
        ],
        mustInclude: [
          "6 meses corridos",
          "por separado",
          "desde su autorización si esta fue posterior",
        ],
        mutation: {
          from: "desde su autorización si esta fue posterior",
          to: "desde su término",
        },
      },
      {
        id: "CC-10.matrix.row",
        surface: "matrix",
        selector: "row",
        covers: [
          "CC-10.rule",
          "CC-10.condition.individual",
          "CC-10.condition.authorization",
          "CC-10.condition.residualDiscrepancy",
        ],
        mustInclude: [
          "6 meses corridos",
          "autorización posterior",
          "párrafo residual",
        ],
        mutation: {
          from: "autorización posterior",
          to: "última licencia",
        },
      },
    ],
  },
  {
    id: "CC-11",
    title: "Tres fechas de inicio distintas",
    scope: "—",
    components: [
      {
        id: "CC-11.rule",
        kind: "rule",
        statement:
          "Las tres fechas de inicio son distintas: reclamo contra la Isapre (recepción del pronunciamiento), reposición ante la COMPIN (notificación de la resolución que se impugna) y reclamación general ante la SUSESO (término de cada licencia).",
        sourceRefs: [REF.ds3Art40, REF.compendioL2T4_2, REF.compendioL2T4_4],
        effectiveFrom: "2026-07-21",
      },
      {
        id: "CC-11.start.isapre",
        kind: "startEvent",
        statement: "Recepción del pronunciamiento de la Isapre.",
        sourceRefs: [REF.ds3Art40],
        effectiveFrom: "1984-01-01",
      },
      {
        id: "CC-11.start.reposicion",
        kind: "startEvent",
        statement: "Notificación de la resolución de la COMPIN.",
        sourceRefs: [REF.compendioL2T4_2],
        effectiveFrom: "2003-05-22",
      },
      {
        id: "CC-11.start.suseso",
        kind: "startEvent",
        statement: "Término de cada licencia.",
        sourceRefs: [REF.compendioL2T4_4],
        effectiveFrom: "2026-07-21",
      },
    ],
    relations: [
      {
        id: "CC-11.rel.distinct",
        from: "CC-11.start.isapre",
        to: "CC-11.start.reposicion",
        type: "distinctFrom",
        statement:
          "La recepción del pronunciamiento y la notificación de la resolución son eventos distintos.",
        sourceRefs: [REF.ds3Art40, REF.compendioL2T4_2],
      },
    ],
    surfaces: ["article", "wizard", "matrix"],
    assertions: [
      {
        id: "CC-11.article.errors",
        surface: "article",
        selector: "Errores comunes",
        covers: [
          "CC-11.rule",
          "CC-11.start.isapre",
          "CC-11.start.reposicion",
          "CC-11.start.suseso",
        ],
        mustInclude: [
          "recepción de su pronunciamiento",
          "notificación de la resolución",
          "término de cada licencia",
        ],
        mutation: {
          from: "recepción de su pronunciamiento",
          to: "emisión de su pronunciamiento",
        },
      },
      {
        id: "CC-11.wizard.apelar",
        surface: "wizard",
        selector: "licencia-apelar",
        covers: ["CC-11.rule", "CC-11.start.isapre", "CC-11.start.reposicion"],
        mustInclude: [
          "recepción del pronunciamiento",
          "notificación de la resolución",
          "término de cada licencia",
        ],
        mutation: {
          from: "recepción del pronunciamiento",
          to: "emisión del pronunciamiento",
        },
      },
      {
        id: "CC-11.matrix.row",
        surface: "matrix",
        selector: "row",
        covers: [
          "CC-11.rule",
          "CC-11.start.isapre",
          "CC-11.start.reposicion",
          "CC-11.start.suseso",
        ],
        mustInclude: [
          "recepción del pronunciamiento",
          "notificación de la resolución",
          "término de cada licencia",
        ],
        mutation: {
          from: "recepción del pronunciamiento",
          to: "emisión del pronunciamiento",
        },
      },
    ],
  },
  {
    id: "CC-12",
    title: "Devolución de la licencia para completar datos",
    scope: "Trabajadores dependientes e independientes.",
    components: [
      {
        id: "CC-12.rule",
        kind: "rule",
        statement:
          "Si devuelven la licencia para completar datos, quien la tramitó debe completarla dentro del 2.º día hábil siguiente; «Pendiente de Resolución» es un estado de la COMPIN.",
        sourceRefs: [REF.ds3Art19],
        effectiveFrom: "1984-01-01",
      },
      {
        id: "CC-12.deadline",
        kind: "deadline",
        statement: "2 días hábiles desde el requerimiento.",
        sourceRefs: [REF.ds3Art19],
        effectiveFrom: "1984-01-01",
        startEventId: "CC-12.start",
      },
      {
        id: "CC-12.start",
        kind: "startEvent",
        statement: "Requerimiento de completar datos.",
        sourceRefs: [REF.ds3Art19],
        effectiveFrom: "1984-01-01",
      },
    ],
    relations: [],
    surfaces: ["article", "matrix"],
    assertions: [
      {
        id: "CC-12.article.rule",
        surface: "article",
        selector: "Errores comunes",
        covers: ["CC-12.rule", "CC-12.deadline", "CC-12.start"],
        mustInclude: ["2.º día hábil siguiente", "Pendiente de Resolución"],
        mutation: {
          from: "2.º día hábil siguiente",
          to: "décimo día hábil siguiente",
        },
      },
      {
        id: "CC-12.matrix.row",
        surface: "matrix",
        selector: "row",
        covers: ["CC-12.rule", "CC-12.deadline", "CC-12.start"],
        mustInclude: [
          "2 días hábiles",
          "día hábil siguiente",
          "Pendiente de Resolución",
        ],
        mutation: {
          from: "2 días hábiles",
          to: "10 días hábiles",
        },
      },
    ],
  },
  {
    id: "CC-13",
    title: "Ejemplo numérico",
    scope: "Ejemplo.",
    components: [
      {
        id: "CC-13.rule",
        kind: "rule",
        statement:
          "Ejemplo: AFP Uno (10,46%) + salud 7%, sueldos $800.000/$850.000/$900.000 → netos $660.320/$701.590/$742.860 → promedio $701.590 → $23.386/día (rango por AFP $23.106–$23.386); AFC ≈ $180/día de reposo.",
        sourceRefs: [REF.decimalExample],
        effectiveFrom: "2026-12-10",
      },
      {
        id: "CC-13.condition.noTax",
        kind: "condition",
        statement: "Sin impuesto único con esos sueldos.",
        sourceRefs: [REF.decimalExample],
        effectiveFrom: "2026-12-10",
      },
    ],
    relations: [],
    surfaces: ["article", "registry", "matrix"],
    assertions: [
      {
        id: "CC-13.article.example",
        surface: "article",
        selector: "Cuánto es el subsidio: cómo se calcula",
        covers: ["CC-13.rule", "CC-13.condition.noTax"],
        mustInclude: ["$660.320", "$701.590", "$742.860", "$23.386", "$180"],
        mutation: {
          from: "$23.386",
          to: "$28.333",
        },
      },
      {
        id: "CC-13.registry.fixed0",
        surface: "registry",
        selector: "fixed.0",
        covers: ["CC-13.rule"],
        mustInclude: ["$23.386"],
        mutation: {
          from: "$23.386",
          to: "$28.333",
        },
      },
      {
        id: "CC-13.matrix.row",
        surface: "matrix",
        selector: "row",
        covers: ["CC-13.rule", "CC-13.condition.noTax"],
        mustInclude: ["$23.386", "$180"],
        mutation: {
          from: "$23.386",
          to: "$28.333",
        },
      },
    ],
  },
  {
    id: "CC-14",
    title: "Controversia por cálculo o pago del subsidio",
    scope:
      "Trabajadores dependientes e independientes, Fonasa e Isapre. Es distinta del rechazo o reducción de la licencia.",
    components: [
      {
        id: "CC-14.rule",
        kind: "rule",
        statement:
          "La controversia por cálculo o pago insuficiente es distinta del rechazo o reducción de la licencia. En Fonasa se reclama primero ante la entidad pagadora (COMPIN o Caja de Compensación). En Isapre, el reclamo por monto inferior al legal se presenta ante la COMPIN correspondiente al domicilio fijado en el contrato.",
        sourceRefs: [REF.susesoCiclo, REF.ds3Art47],
        effectiveFrom: "1984-01-01",
      },
      {
        id: "CC-14.condition.distinct",
        kind: "condition",
        statement:
          "No exige el agotamiento de todas las reposiciones de la vía de rechazo o reducción.",
        sourceRefs: [REF.susesoCiclo],
        effectiveFrom: "1984-01-01",
      },
      {
        id: "CC-14.deadline.isapre",
        kind: "deadline",
        statement:
          "15 días hábiles desde la fecha del rechazo de cancelación del subsidio o de su pago insuficiente.",
        sourceRefs: [REF.ds3Art47, REF.ley19880],
        effectiveFrom: "1984-01-01",
        startEventId: "CC-14.start.isapre",
      },
      {
        id: "CC-14.start.isapre",
        kind: "startEvent",
        statement:
          "Fecha del rechazo de cancelación del subsidio o de su pago insuficiente.",
        sourceRefs: [REF.ds3Art47],
        effectiveFrom: "1984-01-01",
      },
      {
        id: "CC-14.condition.susesoAfter",
        kind: "condition",
        statement:
          "Si la reposición ante la entidad pagadora o la COMPIN es negativa, se puede reclamar ante la SUSESO.",
        sourceRefs: [REF.susesoCiclo],
        effectiveFrom: "1984-01-01",
      },
    ],
    relations: [
      {
        id: "CC-14.rel.rejection",
        from: "CC-14.rule",
        to: "CC-08.rule",
        type: "distinctFrom",
        statement:
          "La controversia de cálculo no es un rechazo o reducción y no sigue la regla de agotamiento de todas las reposiciones de esa vía.",
        sourceRefs: [REF.susesoCiclo],
      },
    ],
    surfaces: [
      "article",
      "faq",
      "wizard",
      "wizardPage",
      "registry",
      "matrix",
      "derived",
    ],
    assertions: [
      {
        id: "CC-14.article.rule",
        surface: "article",
        selector: "Plazos que debes conocer",
        covers: [
          "CC-14.rule",
          "CC-14.condition.distinct",
          "CC-14.condition.susesoAfter",
          "CC-14.deadline.isapre",
          "CC-14.start.isapre",
        ],
        mustInclude: [
          "Caja de Compensación",
          "entidad pagadora",
          "COMPIN correspondiente al domicilio",
          "15 días hábiles",
          "rechazo del pago",
          "pago insuficiente",
        ],
        mutation: {
          from: "rechazo del pago",
          to: "notificación del cálculo erróneo",
        },
      },
      {
        id: "CC-14.faq.rule",
        surface: "faq",
        selector:
          "¿Qué hago si el monto del subsidio es menor al que corresponde?",
        covers: ["CC-14.rule", "CC-14.deadline.isapre", "CC-14.start.isapre"],
        mustInclude: [
          "entidad pagadora",
          "COMPIN",
          "15 días hábiles",
          "rechazo del pago",
          "pago insuficiente",
        ],
        mutation: {
          from: "rechazo del pago",
          to: "notificación del cálculo erróneo",
        },
      },
      {
        id: "CC-14.wizard.calculation",
        surface: "wizard",
        selector: "licencia-continuacion-posible-dia-1",
        covers: [
          "CC-14.rule",
          "CC-14.condition.distinct",
          "CC-14.condition.susesoAfter",
          "CC-14.deadline.isapre",
        ],
        mustInclude: [
          "discrepancia de cálculo",
          "entidad pagadora",
          "COMPIN o Caja de Compensación",
          "15 días hábiles",
          "rechazo del pago",
          "pago insuficiente",
        ],
        mutation: {
          from: "entidad pagadora",
          to: "SUSESO",
        },
      },
      {
        id: "CC-14.wizardPage.scope",
        surface: "wizardPage",
        selector: "static",
        covers: ["CC-14.rule"],
        mustInclude: ["cálculo", "entidad pagadora"],
        mutation: {
          from: "entidad pagadora",
          to: "COMPIN",
        },
      },
      {
        id: "CC-14.registry.fixed2",
        surface: "registry",
        selector: "fixed.2",
        covers: ["CC-14.rule", "CC-14.deadline.isapre", "CC-14.start.isapre"],
        mustInclude: [
          "entidad pagadora",
          "15 días hábiles",
          "rechazo del pago",
          "pago insuficiente",
        ],
        mutation: {
          from: "rechazo del pago",
          to: "notificación del cálculo erróneo",
        },
      },
      {
        id: "CC-14.matrix.row",
        surface: "matrix",
        selector: "row",
        covers: [
          "CC-14.rule",
          "CC-14.condition.distinct",
          "CC-14.deadline.isapre",
          "CC-14.start.isapre",
        ],
        mustInclude: [
          "entidad pagadora",
          "15 días hábiles",
          "rechazo del pago",
          "pago insuficiente",
        ],
        mutation: {
          from: "rechazo del pago",
          to: "notificación del cálculo erróneo",
        },
      },
      {
        id: "CC-14.derived.rule",
        surface: "derived",
        selector: "article",
        covers: ["CC-14.rule", "CC-14.deadline.isapre"],
        mustInclude: ["entidad pagadora", "rechazo del pago"],
        mutation: {
          from: "rechazo del pago",
          to: "notificación del cálculo erróneo",
        },
      },
    ],
  },
];
