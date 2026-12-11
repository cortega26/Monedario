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

export type LicenciaMedicaSourceKind = "legal" | "calculation";

export interface LicenciaMedicaModelSourceRef {
  readonly file: string;
  readonly quote: string;
  /** URL oficial para fuentes legales; el script reproducible para cálculos. */
  readonly url?: string;
  readonly retrievedAt: string;
  readonly kind?: LicenciaMedicaSourceKind;
}

export interface LicenciaMedicaModelComponent {
  readonly id: string;
  readonly kind: LicenciaMedicaComponentKind;
  readonly statement: string;
  readonly sourceRefs: readonly LicenciaMedicaModelSourceRef[];
  readonly effectiveFrom: string;
  /** Precisión de `effectiveFrom`: fecha exacta, mes o año del instrumento. */
  readonly effectiveFromPrecision?: "date" | "month" | "year";
  /** Fundamento de la fecha y salvedad si la fuente no acredita el día exacto. */
  readonly effectiveFromNote?: string;
  /** Estado de la vigencia: probada por la fuente o indeterminada. */
  readonly validityStatus?: "proven" | "indeterminate";
  /** Fecha del instrumento (promulgación, publicación o versión). */
  readonly instrumentDate?: string;
  /** Fecha en que se consultó la fuente administrativa o el precedente. */
  readonly consultedAt?: string;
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
    url: "https://www.bcn.cl/leychile/navegar?idNorma=4252",
    retrievedAt: "2026-12-10",
  },
  dfl44Art18: {
    file: `${E8}/dfl44-art18.txt`,
    quote:
      "El monto de los subsidios que se estén devengando se reajustará en cada oportunidad en que éstos cumplan doce meses de duración ininterrumpida, cualquiera que sea el diagnóstico de las licencias que los originen.",
    url: "https://www.bcn.cl/leychile/navegar?idNorma=4252",
    retrievedAt: "2026-12-10",
  },
  dfl44Art8: {
    file: `${E7}/dfl44-art8.txt`,
    quote:
      "El subsidio de cesantía se exceptúa de la base de cálculo establecida en este artículo.",
    url: "https://www.bcn.cl/leychile/navegar?idNorma=4252",
    retrievedAt: "2026-12-10",
  },
  dfl44Art10: {
    file: `${E7}/dfl44-art10.txt`,
    quote:
      "Las remuneraciones ocasionales o que correspondan a períodos de mayor extensión que un mes, tales como gratificaciones, bonificaciones o aguinaldos de Navidad o Fiestas Patrias, no se considerarán para la determinación de las bases de cálculo establecidas en los artículos anteriores.",
    url: "https://www.bcn.cl/leychile/navegar?idNorma=4252",
    retrievedAt: "2026-12-10",
  },
  compendioL3T1_5: {
    file: `${E6}/L3T1-5.txt`,
    quote:
      "En caso de licencias médicas continuas, es decir sin solución de continuidad y por el mismo cuadro clínico, deben sumarse los días de reposo prescritos en ellas para efectos de aplicar o no el período de carencia.",
    url: "https://www.suseso.gob.cl/622/w3-propertyvalue-768470.html",
    retrievedAt: "2026-12-10",
  },
  compendioL3T1_3_2: {
    file: `${E6}/L3T1-3-excerpt-3.2.txt`,
    quote:
      "Por regla general, la base de cálculo de los subsidios por incapacidad laboral considerará los datos existentes a la fecha de iniciación de la licencia médica y será una cantidad equivalente al promedio de la remuneración mensual neta, del subsidio, o de ambos, que se hayan devengado en los tres meses calendario más próximos al mes en que se inicia la licencia.",
    url: "https://www.suseso.gob.cl/622/w3-propertyvalue-768468.html",
    retrievedAt: "2026-12-10",
  },
  compendioL3T1_7_2: {
    file: `${E6}/L3T1-7.2.txt`,
    quote: "en su defecto a la estipulada en el contrato de trabajo",
    url: "https://www.suseso.gob.cl/622/w3-propertyvalue-768477.html",
    retrievedAt: "2026-12-10",
  },
  compendioL3T1_9: {
    file: `${E6}/L3T1-9.txt`,
    quote:
      "La realización de una o más gestiones útiles efectuadas por el beneficiario, dentro del lapso de los seis meses contados desde el término del reposo, tales como presentaciones ante esta Superintendencia o ante las entidades pagadoras, interrumpirán el plazo de prescripción",
    url: "https://www.suseso.gob.cl/622/w3-propertyvalue-768480.html",
    retrievedAt: "2026-12-10",
  },
  circular3917L2T4: {
    file: `${E6}/Circular-3917.txt`,
    quote:
      "el plazo que tienen las personas trabajadoras del sector público y privado afiliadas a FONASA e Isapre para interponer reclamaciones ante la Superintendencia de Seguridad Social respecto de licencias médicas que fueron rechazadas o reducidas en el proceso de revisión efectuado por las COMPIN es de 6 meses, contados desde la fecha de término de la respectiva licencia",
    url: "https://www.suseso.gob.cl/612/articles-785798_archivo_01.pdf",
    retrievedAt: "2026-12-10",
    kind: "legal",
  },
  compendioL3T1_8Circular: {
    file: `${E7}/compendio-l3t1-8-circular.txt`,
    quote:
      "el plazo de prescripción se cuenta de manera individual desde la fecha de término de cada una de ellas o bien desde la fecha de su autorización, si ésta se efectuare posterior al término de la licencia médica",
    url: "https://www.suseso.gob.cl/612/articles-785798_archivo_01.pdf",
    retrievedAt: "2026-12-10",
  },
  compendioL3T1_8Residual: {
    file: `${E8}/compendio-l3t1-8-residual.txt`,
    quote:
      "En el caso de licencias médicas extendidas sin solución de continuidad y por el mismo cuadro clínico de origen común o maternal, tales como, las licencias médicas maternales, por descanso maternal suplementario, por descanso prenatal, prolongación del embarazo y postnatal, el plazo de seis meses para el cobro del respectivo subsidio, debe contabilizarse desde el término del reposo de la última de las licencias médicas continuas autorizadas.",
    url: "https://www.suseso.gob.cl/622/w3-propertyvalue-768479.html",
    retrievedAt: "2026-12-10",
  },
  dictamen34891: {
    file: `${E6}/Dictamen-34891-2016.txt`,
    quote:
      "los diagnósticos por los cuales fueron emitidas las licencias médicas en comento, pertenecen a un mismo cuadro clínico",
    url: "https://www.suseso.gob.cl/612/w3-article-39628.html",
    retrievedAt: "2026-12-10",
  },
  dictamen25245: {
    file: `${E8}/dictamen-25245-2006.txt`,
    quote:
      "tratándose de licencias continuadas, esto es, otorgadas sin solución de continuidad y por el mismo diagnóstico, debe mantenerse la base de cálculo del subsidio correspondiente a la primera licencia médica",
    url: "https://www.suseso.gob.cl/612/w3-article-33739.html",
    retrievedAt: "2026-12-10",
  },
  dictamen131921: {
    file: `${E8}/dictamen-131921-2022.txt`,
    quote:
      "la base de cálculo del subsidio que debió percibir la interesada se originó en la primera licencia médica, resultando un monto diario de $12.026,83, el cual se debe reajustar al cumplir un año de reposo (Art. 18 DFL 44/78)",
    url: "https://www.suseso.gob.cl/612/w3-article-691618.html",
    retrievedAt: "2026-12-10",
  },
  ley19728: {
    file: `${E7}/ley19728-arts5-10.txt`,
    quote:
      "0,6% de las remuneraciones imponibles, de cargo del trabajador con contrato de duración indefinida",
    url: "https://www.bcn.cl/leychile/navegar?idNorma=184979",
    retrievedAt: "2026-12-10",
  },
  ley19728Art6: {
    file: `${E7}/ley19728-arts5-10.txt`,
    quote:
      "Las cotizaciones a que se refiere el artículo anterior se calcularán sobre aquellas, hasta el tope máximo equivalente a 90 unidades de fomento consideradas al último día del mes anterior al pago. Dicho tope se reajustará anualmente de acuerdo a la variación del Índice de Remuneraciones Reales determinadas por el Instituto Nacional de Estadísticas o el Índice que lo sustituya, entre noviembre del año anteprecedente y noviembre del año precedente al que comenzará a aplicarse el reajuste. El tope imponible así reajustado, comenzará a regir el primer día de cada año.",
    url: "https://www.bcn.cl/leychile/navegar?idNorma=184979",
    retrievedAt: "2026-12-10",
    kind: "legal",
  },
  ley19728Art7: {
    file: `${E7}/ley19728-arts5-10.txt`,
    quote:
      "Si un trabajador desempeñare dos o más empleos, se deberán efectuar cotizaciones por cada una de las remuneraciones y, en cada una, hasta el tope a que se refiere el artículo precedente.",
    url: "https://www.bcn.cl/leychile/navegar?idNorma=184979",
    retrievedAt: "2026-12-10",
    kind: "legal",
  },
  ley19728Art8: {
    file: `${E7}/ley19728-arts5-10.txt`,
    quote:
      "la referida remuneración imponible se reajustará en la misma oportunidad y porcentaje en que se reajuste el subsidio respectivo",
    url: "https://www.bcn.cl/leychile/navegar?idNorma=184979",
    retrievedAt: "2026-12-10",
    kind: "legal",
  },
  ley19728Art2: {
    file: `${E8}/ley19728-art2.txt`,
    quote:
      "Lo dispuesto en esta ley no regirá respecto de los trabajadores sujetos a contrato de aprendizaje, los menores de 18 años de edad hasta que los cumplan y los pensionados, salvo que, en el caso de estos últimos, la pensión se hubiere otorgado por invalidez parcial o se trate de trabajadores de casa particular.",
    url: "https://www.bcn.cl/leychile/navegar?idNorma=184979",
    retrievedAt: "2026-12-10",
    kind: "legal",
  },
  ley19728Art5Transition: {
    file: `${E7}/ley19728-arts5-10.txt`,
    quote:
      "si el contrato a plazo fijo se hubiere transformado en contrato de duración indefinida, el trabajador quedará afecto a la cotización prevista en la letra a)",
    url: "https://www.bcn.cl/leychile/navegar?idNorma=184979",
    retrievedAt: "2026-12-10",
    kind: "legal",
  },
  ley19728Art6History: {
    file: `${E8}/ley19728-art6-history.txt`,
    quote:
      "Dicho tope se reajustará anualmente de LEY 20328 Art. 1 Nº 3 a) D.O. 30.01.2009 acuerdo a la variación del Índice de Remuneraciones Reales",
    url: "https://www.bcn.cl/leychile/navegar?idNorma=184979",
    retrievedAt: "2026-12-10",
    kind: "legal",
  },
  dfl44Art18History: {
    file: `${E8}/dfl44-art18-history.txt`,
    quote:
      "El Artículo 1° Transitorio de la Ley N° 19.350, publicada en el 'Diario Oficial' de 14 de Noviembre de 1994",
    url: "https://www.bcn.cl/leychile/navegar?idNorma=4252",
    retrievedAt: "2026-12-10",
    kind: "legal",
  },
  dfl1Art155: {
    file: `${E8}/dfl1-2006-art155.txt`,
    quote:
      "El derecho a impetrar el subsidio por incapacidad laboral prescribe en seis meses desde el término de la respectiva licencia.",
    url: "https://www.suseso.gob.cl/622/w3-propertyvalue-221588.html",
    retrievedAt: "2026-12-10",
    kind: "legal",
  },
  ley19880Publication: {
    file: `${E8}/ley19880-publication.txt`,
    quote: '"fecha_publicacion": "2003-05-29"',
    url: "https://nuevo.leychile.cl/servicios/Navegar/get_norma_json?idNorma=210676",
    retrievedAt: "2026-12-10",
    kind: "legal",
  },
  ds3Art47Version: {
    file: `${E8}/ds3-art47-version.txt`,
    quote: '"fecha_version": "2006-03-16"',
    url: "https://nuevo.leychile.cl/servicios/Navegar/get_norma_json?idNorma=7281",
    retrievedAt: "2026-12-10",
    kind: "legal",
  },
  exampleScript: {
    file: "docs/editorial/audits/licencia-medica-20261209/evidence/remediation8/recalculate-example.py",
    quote: "Comando reproducible:",
    retrievedAt: "2026-12-10",
    kind: "calculation",
  },
  spTopes2026: {
    file: `${E7}/sp-topes-2026.txt`,
    quote: "en el caso del seguro de cesantía, quedará en 135,2 UF",
    url: "https://www.spensiones.cl/portal/institucional/594/w3-article-16921.html",
    retrievedAt: "2026-12-10",
  },
  compendioL2T4_2: {
    file: `${E6}/L2T4-2.txt`,
    quote:
      "El plazo para la presentación del recurso de reposición ante la COMPIN es de 5 días contados desde la notificación de la respectiva resolución.",
    url: "https://www.suseso.gob.cl/622/w3-propertyvalue-774962.html",
    retrievedAt: "2026-12-10",
  },
  compendioL2T4_4: {
    file: `${E6}/L2T4-4.txt`,
    quote:
      "es necesario, como requisito mínimo, que se encuentren agotadas las instancias de reclamo ante la COMPIN",
    url: "https://www.suseso.gob.cl/622/w3-propertyvalue-774964.html",
    retrievedAt: "2026-12-10",
  },
  ds3Art40: {
    file: `${E6}/DS3-art40.txt`,
    quote:
      "Es competente para conocer de estos reclamos la Compin correspondiente al domicilio que el cotizante haya fijado en el contrato. El plazo para interponer estos reclamos, será de quince días hábiles contados desde la recepción del pronunciamiento de la ISAPRE",
    url: "https://www.suseso.gob.cl/622/w3-propertyvalue-196247.html",
    retrievedAt: "2026-12-10",
  },
  ds3Art47: {
    file: `${E8}/ds3-art47.txt`,
    quote:
      "El trabajador tendrá un plazo de quince días hábiles, contados desde la fecha del rechazo de cancelación del subsidio o de su pago insuficiente, para elevar el reclamo ante la Compin.",
    url: "https://www.suseso.gob.cl/612/w3-propertyvalue-196268.html",
    retrievedAt: "2026-12-10",
  },
  susesoCiclo: {
    file: `${E8}/suseso-ciclo-reclamo.txt`,
    quote:
      "Los afiliados/as a FONASA deben reclamar en primera instancia mediante un Recurso de Reposición ante la entidad pagadora del Subsidio de Incapacidad Laboral, ya sea la COMPIN o una Caja de Compensación (CCAF).",
    url: "https://www.suseso.gob.cl/606/w3-propertyvalue-562466.html",
    retrievedAt: "2026-12-10",
  },
  ds3Art19: {
    file: `${E7}/ds3-art19.txt`,
    quote: "para que lo complete dentro del 2° día hábil siguiente",
    url: "https://www.suseso.gob.cl/612/w3-propertyvalue-196176.html",
    retrievedAt: "2026-12-10",
  },
  ley19880: {
    file: `${E6}/l19880.txt`,
    quote: "Los plazos de días establecidos en esta ley son de días hábiles",
    url: "https://www.bcn.cl/leychile/navegar?idNorma=210676",
    retrievedAt: "2026-12-10",
  },
  susesoSil: {
    file: `${E8}/suseso-sil.txt`,
    quote:
      "El monto diario del subsidio es una cantidad equivalente a la trigésima parte de la base de cálculo del subsidio.",
    url: "https://www.suseso.gob.cl/606/w3-propertyvalue-568.html",
    retrievedAt: "2026-12-10",
    kind: "legal",
  },
  susesoSilContinuity: {
    file: `${E8}/suseso-sil.txt`,
    quote:
      "Cuando una licencia es otorgada inmediatamente a continuación de otra licencia y por el mismo diagnóstico, se consideran como una sola licencia, para efectos de determinar el número de días de subsidio a pagar, así como para el cálculo del monto del subsidio.",
    url: "https://www.suseso.gob.cl/606/w3-propertyvalue-568.html",
    retrievedAt: "2026-12-10",
    kind: "legal",
  },
  susesoSilIndependents: {
    file: `${E8}/suseso-sil.txt`,
    quote:
      "Para el cálculo de los subsidios de origen común y maternal de las personas trabajadoras independientes del artículo 89 del D.L. N°3500, las entidades pagadoras del subsidio deberán considerar la renta imponible anual, dividida por 12.",
    url: "https://www.suseso.gob.cl/606/w3-propertyvalue-568.html",
    retrievedAt: "2026-12-10",
    kind: "legal",
  },
  spPrevisional10: {
    file: `${E8}/sp-previsional-10.txt`,
    quote:
      "cada afiliada o afiliado a una AFP debe cotizar de manera obligatoria el 10% de su remuneración, sueldo o ingreso imponible mensual",
    url: "https://www.spensiones.cl/portal/institucional/594/w3-propertyvalue-9908.html",
    retrievedAt: "2026-12-10",
    kind: "legal",
  },
  spComisiones: {
    file: `${E8}/sp-comisiones-2026.txt`,
    quote:
      "Desde el 1 de octubre de 2025, AFP Uno tiene la comisión más baja, de 0,46% de la remuneración o renta imponible de la persona.",
    url: "https://www.spensiones.cl/portal/institucional/594/w3-article-2810.html",
    retrievedAt: "2026-12-10",
    kind: "legal",
  },
  siiIusc: {
    file: `${E8}/sii-iusc-2026.txt`,
    quote: "cuyo monto excede mensualmente las 13,5 UTM",
    url: "https://www.sii.cl/valores_y_fechas/impuesto_2da_categoria/impuesto2026.htm",
    retrievedAt: "2026-12-10",
    kind: "legal",
  },
  superdesalud7: {
    file: `${E8}/superdesalud-7.txt`,
    quote:
      "La cotización legal para salud corresponde al 7% de la remuneración o renta imponible de la persona afiliada.",
    url: "https://www.superdesalud.gob.cl/preguntas-frecuentes/cual-es-la-cotizacion-legal-para-salud-y-en-que-plazo-deben-ser-declaradas-y-pagadas/",
    retrievedAt: "2026-12-10",
    kind: "legal",
  },
  afcCotizaciones: {
    file: `${E8}/afc-cotizaciones.txt`,
    quote: "El trabajador aporta 0,6% para su Cuenta Individual.",
    url: "https://www.afc.cl/empleadores/pagos-y-dudas-sobre-cotizaciones/cotizaciones-cuanto-y-como-se-paga/",
    retrievedAt: "2026-12-10",
    kind: "legal",
  },
  exampleCalc: {
    file: `${E8}/recalculate-example.out.txt`,
    quote:
      "resumen: Uno diario_al_peso=23386 Provida diario_al_peso=23106 AFC_diaria=180.00",
    retrievedAt: "2026-12-10",
    kind: "calculation",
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
          "El subsidio se devenga desde el día 1 si la licencia dura más de 10 días; desde el día 4 si dura 10 días o menos.",
        sourceRefs: [REF.dfl44Art14, REF.compendioL3T1_5, REF.susesoSil],
        effectiveFrom: "1978-07-24",
        validityStatus: "proven",
        instrumentDate: "1978-06-01",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de publicación del D.F.L. 44 (BCN), 24-07-1978.",
      },
      {
        id: "CC-01.condition.authorized",
        kind: "condition",
        statement: "El pago se limita a los días autorizados de la licencia.",
        sourceRefs: [REF.compendioL3T1_5],
        effectiveFrom: "1978-07-24",
        validityStatus: "proven",
        instrumentDate: "1978-06-01",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de publicación del D.F.L. 44 (BCN); la regla de pago se limita a los días autorizados.",
      },
      {
        id: "CC-01.condition.reductionGap",
        kind: "condition",
        statement:
          "Los extractos consultados no resuelven expresamente si una reducción de la licencia cambia el umbral de carencia; el modelo no afirma una regla para ese caso.",
        sourceRefs: [REF.compendioL3T1_5],
        effectiveFrom: "2026-12-10",
        validityStatus: "indeterminate",
        consultedAt: "2026-12-10",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de consulta de la fuente; la ausencia de una regla expresa no tiene fecha de vigencia.",
      },
      {
        id: "CC-01.condition.contractEnd",
        kind: "condition",
        statement:
          "El subsidio se mantiene hasta el término de la licencia aunque haya expirado el contrato de trabajo; no aplica a funcionarios públicos o sujetos a estatutos especiales.",
        sourceRefs: [REF.compendioL3T1_5],
        effectiveFrom: "1978-07-24",
        validityStatus: "proven",
        instrumentDate: "1978-06-01",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de publicación del D.F.L. 44 (BCN), 24-07-1978.",
      },
      {
        id: "CC-01.condition.days1to3",
        kind: "condition",
        statement:
          "En la licencia de 10 días o menos, los días 1 a 3 no generan subsidio.",
        sourceRefs: [REF.dfl44Art14],
        effectiveFrom: "1978-07-24",
        validityStatus: "proven",
        instrumentDate: "1978-06-01",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de publicación del D.F.L. 44 (BCN), 24-07-1978.",
      },
      {
        id: "CC-01.exception.public",
        kind: "exception",
        statement:
          "La mantención del subsidio tras expirar el contrato no aplica a funcionarios públicos ni a sujetos de estatutos especiales, que se rigen por sus propias normas.",
        sourceRefs: [REF.compendioL3T1_5],
        effectiveFrom: "1978-07-24",
        validityStatus: "proven",
        instrumentDate: "1978-06-01",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de publicación del D.F.L. 44 (BCN), 24-07-1978.",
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
          "CC-01.condition.reductionGap",
          "CC-01.condition.contractEnd",
          "CC-01.condition.days1to3",
          "CC-01.exception.public",
        ],
        mustInclude: [
          "10 días o menos",
          "día 4",
          "11 días o más",
          "día 1",
          "sector público",
          "aunque haya expirado el contrato",
          "no resuelven expresamente",
        ],
        mutation: { from: "día 4", to: "día 5" },
      },
      {
        id: "CC-01.article.paymentDays",
        surface: "article",
        selector: "La regla fundamental: qué determina desde cuándo pagan",
        covers: ["CC-01.condition.authorized"],
        mustInclude: ["días autorizados"],
        mutation: {
          from: "días autorizados",
          to: "días prescritos",
        },
      },
      {
        id: "CC-01.lead.rule",
        surface: "articleLead",
        selector: "answer",
        covers: ["CC-01.rule"],
        mustInclude: ["desde el cuarto día", "desde el primer día", "día 4"],
        mutation: { from: "día 4", to: "día 5" },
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
        mustInclude: ["11 días o más", "primer día", "día 1"],
        mutation: { from: "día 1", to: "día 2" },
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
        sourceRefs: [
          REF.compendioL3T1_5,
          REF.dictamen34891,
          REF.susesoSilContinuity,
        ],
        effectiveFrom: "1978-07-24",
        validityStatus: "proven",
        instrumentDate: "1978-06-01",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de publicación del D.F.L. 44 (BCN), 24-07-1978.",
      },
      {
        id: "CC-02.condition.authorizedDays",
        kind: "condition",
        statement:
          "La suma se hace sobre los días de reposo prescritos en licencias autorizadas; el pago se limita a los días autorizados.",
        sourceRefs: [REF.compendioL3T1_5, REF.susesoSilContinuity],
        effectiveFrom: "1978-07-24",
        validityStatus: "proven",
        instrumentDate: "1978-06-01",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de publicación del D.F.L. 44 (BCN), 24-07-1978.",
      },
      {
        id: "CC-02.condition.noGap",
        kind: "condition",
        statement:
          "No puede haber un día sin licencia entre una licencia y la siguiente.",
        sourceRefs: [REF.compendioL3T1_5],
        effectiveFrom: "1978-07-24",
        validityStatus: "proven",
        instrumentDate: "1978-06-01",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de publicación del D.F.L. 44 (BCN), 24-07-1978.",
      },
      {
        id: "CC-02.condition.clinicalPicture",
        kind: "condition",
        statement:
          "Debe tratarse del mismo cuadro clínico; un diagnóstico distinto puede corresponder al mismo cuadro y SUSESO puede determinarlo al resolver un caso.",
        sourceRefs: [REF.compendioL3T1_5, REF.dictamen34891],
        effectiveFrom: "1978-07-24",
        validityStatus: "proven",
        instrumentDate: "1978-06-01",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de publicación del D.F.L. 44 (BCN), 24-07-1978.",
      },
      {
        id: "CC-02.condition.reliquidation",
        kind: "condition",
        statement:
          "Si el total supera los 10 días, se reliquida el primer subsidio solo si se pagó con carencia; si ya se pagó desde el día 1, no corresponde reliquidar por ese concepto.",
        sourceRefs: [REF.dfl44Art14, REF.compendioL3T1_5, REF.dictamen34891],
        effectiveFrom: "1978-07-24",
        validityStatus: "proven",
        instrumentDate: "1978-06-01",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de publicación del D.F.L. 44 (BCN), 24-07-1978.",
      },
      {
        id: "CC-02.condition.noPayment",
        kind: "condition",
        statement:
          "Si la primera licencia no generó pago únicamente por la carencia y se cumplen los demás requisitos del subsidio, la serie que supera 10 días devenga desde el día 1 y comprende los días iniciales; si la falta de pago obedece a otra causa, como falta de densidad de cotizaciones, esta regla no se aplica.",
        sourceRefs: [REF.dfl44Art14, REF.compendioL3T1_5],
        effectiveFrom: "1978-07-24",
        validityStatus: "proven",
        instrumentDate: "1978-06-01",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de publicación del D.F.L. 44 (BCN), 24-07-1978.",
      },
      {
        id: "CC-02.condition.accumulatedDuration",
        kind: "condition",
        statement:
          "La duración acumulada de la serie sustituye a la duración individual para aplicar la carencia.",
        sourceRefs: [REF.compendioL3T1_5],
        effectiveFrom: "1978-07-24",
        validityStatus: "proven",
        instrumentDate: "1978-06-01",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de publicación del D.F.L. 44 (BCN), 24-07-1978.",
      },
      {
        id: "CC-02.exception.separate",
        kind: "exception",
        statement:
          "Si hay un día sin licencia o se trata de cuadros clínicos distintos, la carencia se evalúa por separado.",
        sourceRefs: [REF.compendioL3T1_5],
        effectiveFrom: "1978-07-24",
        validityStatus: "proven",
        instrumentDate: "1978-06-01",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de publicación del D.F.L. 44 (BCN), 24-07-1978.",
      },
    ],
    relations: [
      {
        id: "CC-02.rel.carencia",
        from: "CC-02.condition.reliquidation",
        to: "CC-01.rule",
        type: "appliesTo",
        statement:
          "La reliquidación se aplica a la regla de carencia: solo tiene sentido si la primera licencia se pagó desde el día 4.",
        sourceRefs: [REF.dfl44Art14, REF.compendioL3T1_5],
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
          "CC-02.condition.authorizedDays",
          "CC-02.condition.noGap",
          "CC-02.condition.clinicalPicture",
          "CC-02.condition.reliquidation",
          "CC-02.condition.noPayment",
          "CC-02.condition.accumulatedDuration",
          "CC-02.exception.separate",
        ],
        mustInclude: [
          "sin solución de continuidad",
          "no generó pago",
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
          "cuadros clínicos distintos",
        ],
        mutation: {
          from: "cuadros clínicos distintos",
          to: "mismo cuadro clínico",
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
      "Trabajadores dependientes del sector privado; los independientes tienen reglas propias y quedan fuera de esta fórmula.",
    components: [
      {
        id: "CC-03.rule",
        kind: "rule",
        statement:
          "El subsidio diario es el promedio de la remuneración mensual neta, del subsidio por incapacidad laboral o de ambos, devengados en los tres meses calendario más próximos al mes de inicio de la licencia, dividido por 30.",
        sourceRefs: [
          REF.compendioL3T1_3_2,
          REF.compendioL3T1_7_2,
          REF.susesoSil,
        ],
        effectiveFrom: "1978-07-24",
        validityStatus: "proven",
        instrumentDate: "1978-06-01",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de publicación del D.F.L. 44 (BCN), 24-07-1978.",
      },
      {
        id: "CC-03.condition.dataCut",
        kind: "condition",
        statement:
          "La base considera los datos existentes a la fecha de inicio de la licencia.",
        sourceRefs: [REF.compendioL3T1_3_2, REF.dfl44Art8],
        effectiveFrom: "1978-07-24",
        validityStatus: "proven",
        instrumentDate: "1978-06-01",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de publicación del D.F.L. 44 (BCN), 24-07-1978.",
      },
      {
        id: "CC-03.condition.net",
        kind: "condition",
        statement:
          "La remuneración neta es la remuneración imponible con deducción de las cotizaciones personales de cargo del trabajador y los impuestos correspondientes; la cotización del seguro de cesantía se excluye de esa deducción y se descuenta después, del subsidio.",
        sourceRefs: [REF.compendioL3T1_7_2],
        effectiveFrom: "1978-07-24",
        validityStatus: "proven",
        instrumentDate: "1978-06-01",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de publicación del D.F.L. 44 (BCN), 24-07-1978.",
      },
      {
        id: "CC-03.condition.lookback",
        kind: "condition",
        statement:
          "Si faltan meses con remuneración o subsidio por incapacidad laboral, se puede buscar hasta 6 meses hacia atrás.",
        sourceRefs: [REF.compendioL3T1_3_2],
        effectiveFrom: "1978-07-24",
        validityStatus: "proven",
        instrumentDate: "1978-06-01",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de publicación del D.F.L. 44 (BCN), 24-07-1978.",
      },
      {
        id: "CC-03.condition.partialMonths",
        kind: "condition",
        statement: "No se descartan los meses con ingresos parciales.",
        sourceRefs: [REF.compendioL3T1_3_2],
        effectiveFrom: "1978-07-24",
        validityStatus: "proven",
        instrumentDate: "1978-06-01",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de publicación del D.F.L. 44 (BCN), 24-07-1978.",
      },
      {
        id: "CC-03.condition.occasional",
        kind: "condition",
        statement:
          "No se consideran las remuneraciones ocasionales o que correspondan a períodos mayores a un mes, como gratificaciones, bonificaciones o aguinaldos.",
        sourceRefs: [REF.dfl44Art10],
        effectiveFrom: "1978-07-24",
        validityStatus: "proven",
        instrumentDate: "1978-06-01",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de publicación del D.F.L. 44 (BCN), 24-07-1978.",
      },
      {
        id: "CC-03.condition.cesantiaExcluded",
        kind: "condition",
        statement: "El subsidio de cesantía se exceptúa de la base de cálculo.",
        sourceRefs: [REF.dfl44Art8],
        effectiveFrom: "1978-07-24",
        validityStatus: "proven",
        instrumentDate: "1978-06-01",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de publicación del D.F.L. 44 (BCN), 24-07-1978.",
      },
      {
        id: "CC-03.condition.afcNotInBase",
        kind: "condition",
        statement:
          "La cotización del seguro de cesantía no se resta de la base: se descuenta después, del subsidio.",
        sourceRefs: [REF.compendioL3T1_7_2],
        effectiveFrom: "1978-07-24",
        validityStatus: "proven",
        instrumentDate: "1978-06-01",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de publicación del D.F.L. 44 (BCN), 24-07-1978.",
      },
      {
        id: "CC-03.condition.accidentBase",
        kind: "condition",
        statement:
          "En caso de accidentes en que el trabajador no registre cotizaciones suficientes para enterar los meses a promediar, se considera la remuneración mensual neta resultante de la establecida en el contrato de trabajo, las veces que sea necesario.",
        sourceRefs: [REF.dfl44Art8],
        effectiveFrom: "1978-07-24",
        validityStatus: "proven",
        instrumentDate: "1978-06-01",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de publicación del D.F.L. 44 (BCN), 24-07-1978.",
      },
      {
        id: "CC-03.condition.divisor",
        kind: "condition",
        statement:
          "El monto diario del subsidio es la trigésima parte de la base de cálculo mensual.",
        sourceRefs: [REF.susesoSil],
        effectiveFrom: "1978-07-24",
        validityStatus: "proven",
        instrumentDate: "1978-06-01",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de publicación del D.F.L. 44 (BCN), 24-07-1978.",
      },
      {
        id: "CC-03.condition.dependentsOnly",
        kind: "condition",
        statement:
          "La fórmula de tres meses y divisor 30 corresponde exclusivamente a trabajadores dependientes. Los independientes se rigen por reglas propias (renta imponible anual dividida por 12 o promedio de los últimos 6 meses, según el caso) que no se modelan en esta regla.",
        sourceRefs: [REF.susesoSilIndependents],
        effectiveFrom: "2005-01-01",
        validityStatus: "proven",
        effectiveFromPrecision: "year",
        effectiveFromNote:
          "Fecha del D.F.L. 1/2005 de Salud citado por la fuente; no se afirma un día exacto de entrada en vigencia para esta regla.",
      },
      {
        id: "CC-03.exception.tacitClause",
        kind: "exception",
        statement:
          "No se excluyen los estipendios que, aunque ocasionales, se han reiterado en el tiempo por cláusula tácita.",
        sourceRefs: [REF.compendioL3T1_3_2],
        effectiveFrom: "1978-07-24",
        validityStatus: "proven",
        instrumentDate: "1978-06-01",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de publicación del D.F.L. 44 (BCN), 24-07-1978.",
      },
      {
        id: "CC-03.condition.minimum",
        kind: "condition",
        statement:
          "El monto diario no puede ser inferior a la trigésima parte del 50% del ingreso mínimo para fines no remuneracionales; con varios empleadores o calidades concurrentes, el derecho al mínimo se evalúa sumando los subsidios del mismo período.",
        sourceRefs: [REF.compendioL3T1_5],
        effectiveFrom: "1978-07-24",
        validityStatus: "proven",
        instrumentDate: "1978-06-01",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de publicación del D.F.L. 44 (BCN), 24-07-1978.",
      },
      {
        id: "CC-03.condition.firstLicenseBase",
        kind: "condition",
        statement:
          "En licencias continuadas, la base de cálculo se conserva desde la primera licencia de la serie, con los reajustes legales que correspondan.",
        sourceRefs: [REF.dictamen25245, REF.dictamen131921, REF.dfl44Art18],
        effectiveFrom: "2006-05-25",
        validityStatus: "proven",
        effectiveFromPrecision: "date",
        effectiveFromNote: "Fecha del Dictamen SUSESO 25245-2006.",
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
          "CC-03.condition.accidentBase",
          "CC-03.condition.divisor",
          "CC-03.condition.dependentsOnly",
          "CC-03.condition.dataCut",
          "CC-03.condition.minimum",
          "CC-03.exception.tacitClause",
          "CC-03.condition.firstLicenseBase",
        ],
        mustInclude: [
          "tres meses calendario más próximos",
          "dividido por 30",
          "subsidio por incapacidad laboral o de ambos",
          "El subsidio de cesantía se exceptúa",
          "primera licencia de la serie",
          "reajustes legales",
          "trigésima parte",
          "50% del ingreso mínimo",
          "datos existentes a la fecha de inicio",
          "cotizaciones personales de cargo",
          "renta imponible anual dividida por 12",
          "cláusula tácita",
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
        covers: ["CC-03.rule", "CC-03.condition.dependentsOnly"],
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
          "CC-03.condition.accidentBase",
          "CC-03.condition.divisor",
          "CC-03.condition.dependentsOnly",
          "CC-03.exception.tacitClause",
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
        validityStatus: "proven",
        instrumentDate: "2001-05-14",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Entrada en vigencia de la Ley 19.728 (art. 60 transitorio), 01-10-2002.",
      },
      {
        id: "CC-04.condition.period",
        kind: "condition",
        statement:
          "El descuento cubre todo el período de incapacidad, incluidos los días de carencia, si se devenga al menos un día de subsidio; la obligación nace con el devengo y, en licencias continuadas, el período se considera en conjunto.",
        sourceRefs: [REF.compendioL3T1_7_2],
        effectiveFrom: "2002-10-01",
        validityStatus: "proven",
        instrumentDate: "2001-05-14",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Entrada en vigencia de la Ley 19.728 (art. 60 transitorio), 01-10-2002.",
      },
      {
        id: "CC-04.condition.noSubsidy",
        kind: "condition",
        statement:
          "Si el reposo no genera ningún día de subsidio (sin subsidio), no hay descuento.",
        sourceRefs: [REF.compendioL3T1_7_2],
        effectiveFrom: "2002-10-01",
        validityStatus: "proven",
        instrumentDate: "2001-05-14",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Entrada en vigencia de la Ley 19.728 (art. 60 transitorio), 01-10-2002.",
      },
      {
        id: "CC-04.condition.affiliation",
        kind: "condition",
        statement:
          "El descuento del 0,6% exige que el trabajador esté afiliado al seguro de cesantía y que el contrato sea indefinido; no basta el contrato indefinido por sí solo.",
        sourceRefs: [REF.ley19728, REF.afcCotizaciones],
        effectiveFrom: "2002-10-01",
        validityStatus: "proven",
        instrumentDate: "2001-05-14",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Entrada en vigencia de la Ley 19.728 (art. 60 transitorio), 01-10-2002.",
      },
      {
        id: "CC-04.exception.art2",
        kind: "exception",
        statement:
          "El art. 2 excluye a los sujetos a contrato de aprendizaje, a los menores de 18 años y a los pensionados, salvo invalidez parcial o casa particular; la fuente administrativa agrega al sector público, las Fuerzas Armadas y de Orden y los independientes.",
        sourceRefs: [REF.ley19728Art2, REF.afcCotizaciones],
        effectiveFrom: "2020-09-21",
        validityStatus: "proven",
        instrumentDate: "2020-09-21",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Texto vigente del art. 2 de la Ley 19.728 (Ley 21.269, D.O. 21-09-2020); la lista del sector público y Fuerzas Armadas proviene de la fuente administrativa consultada.",
      },
      {
        id: "CC-04.condition.transition",
        kind: "condition",
        statement:
          "Si un contrato a plazo fijo se transforma en indefinido, el trabajador queda afecto al 0,6% desde la transformación o desde el día siguiente al vencimiento del período de 15 meses del art. 159 N°4 del Código del Trabajo, según corresponda.",
        sourceRefs: [REF.ley19728Art5Transition],
        effectiveFrom: "2020-09-21",
        validityStatus: "proven",
        instrumentDate: "2020-09-21",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Texto vigente del art. 5 de la Ley 19.728 (Ley 21.269, D.O. 21-09-2020); la regla de transición proviene de la Ley 19.728.",
      },
      {
        id: "CC-04.condition.capLegal",
        kind: "condition",
        statement:
          "La ley fija el tope imponible de la AFC en 90 UF consideradas al último día del mes anterior al pago.",
        sourceRefs: [REF.ley19728Art6],
        effectiveFrom: "2002-10-01",
        validityStatus: "proven",
        instrumentDate: "2001-05-14",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Entrada en vigencia de la Ley 19.728 (art. 60 transitorio), 01-10-2002.",
      },
      {
        id: "CC-04.condition.capIndexation",
        kind: "condition",
        statement:
          "El tope se reajusta anualmente por la variación del Índice de Remuneraciones Reales entre noviembre del año anteprecedente y noviembre del año precedente; si la variación es negativa, el tope se mantiene, y el tope reajustado rige desde el primer día de cada año.",
        sourceRefs: [
          REF.ley19728Art6,
          REF.ley19728Art6History,
          REF.spTopes2026,
        ],
        effectiveFrom: "2009-01-30",
        validityStatus: "proven",
        instrumentDate: "2009-01-30",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Ley 20.328, D.O. 30-01-2009, incorporó la indexación al art. 6 de la Ley 19.728.",
      },
      {
        id: "CC-04.condition.capCurrent",
        kind: "condition",
        statement:
          "El tope de 135,2 UF se aplica a las cotizaciones correspondientes a las remuneraciones de febrero de 2026.",
        sourceRefs: [REF.spTopes2026],
        effectiveFrom: "2026-02-01",
        validityStatus: "proven",
        instrumentDate: "2026-02-01",
        effectiveFromPrecision: "month",
        effectiveFromNote:
          "Desde el pago de remuneraciones de febrero de 2026 (Superintendencia de Pensiones).",
      },
      {
        id: "CC-04.condition.fixedTerm",
        kind: "exception",
        statement:
          "No aplica a contratos a plazo fijo, por obra, trabajo o servicio determinado; en esos casos el trabajador no aporta el 0,6%.",
        sourceRefs: [REF.ley19728],
        effectiveFrom: "2002-10-01",
        validityStatus: "proven",
        instrumentDate: "2001-05-14",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Entrada en vigencia de la Ley 19.728 (art. 60 transitorio), 01-10-2002.",
      },
      {
        id: "CC-04.condition.laterAuthorization",
        kind: "condition",
        statement:
          "Si una licencia originalmente rechazada se autoriza posteriormente, o una originalmente reducida se autoriza o manda a autorizar por todo el período del reposo, la obligación de descontar la cotización nace cuando se devenga el subsidio.",
        sourceRefs: [REF.compendioL3T1_7_2],
        effectiveFrom: "2002-10-01",
        validityStatus: "proven",
        instrumentDate: "2001-05-14",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Entrada en vigencia de la Ley 19.728 (art. 60 transitorio), 01-10-2002.",
      },
      {
        id: "CC-04.condition.baseAdjustment",
        kind: "condition",
        statement:
          "La remuneración imponible de referencia se determina sobre el mes anterior al inicio o la pactada en el contrato, y se reajusta en la misma oportunidad y porcentaje en que se reajuste el subsidio.",
        sourceRefs: [REF.compendioL3T1_7_2, REF.ley19728Art8, REF.dfl44Art18],
        effectiveFrom: "2002-10-01",
        validityStatus: "proven",
        instrumentDate: "2001-05-14",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Entrada en vigencia de la Ley 19.728 (art. 60 transitorio), 01-10-2002.",
      },
      {
        id: "CC-04.condition.multipleJobs",
        kind: "condition",
        statement:
          "Si el trabajador tiene dos o más empleos, se efectúan cotizaciones por cada remuneración y, en cada una, hasta el tope.",
        sourceRefs: [REF.ley19728Art7],
        effectiveFrom: "2002-10-01",
        validityStatus: "proven",
        instrumentDate: "2001-05-14",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Entrada en vigencia de la Ley 19.728 (art. 60 transitorio), 01-10-2002.",
      },
      {
        id: "CC-04.exception.house",
        kind: "exception",
        statement:
          "No aplica a trabajadores de casa particular ni a quienes hayan cotizado 11 años en esa relación laboral.",
        sourceRefs: [REF.ley19728],
        effectiveFrom: "2002-10-01",
        validityStatus: "proven",
        instrumentDate: "2001-05-14",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Entrada en vigencia de la Ley 19.728 (art. 60 transitorio), 01-10-2002.",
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
          "CC-04.condition.capIndexation",
          "CC-04.condition.capCurrent",
          "CC-04.condition.affiliation",
          "CC-04.exception.art2",
          "CC-04.condition.transition",
          "CC-04.condition.fixedTerm",
          "CC-04.condition.laterAuthorization",
          "CC-04.condition.baseAdjustment",
          "CC-04.condition.multipleJobs",
          "CC-04.exception.house",
        ],
        mustInclude: [
          "0,6%",
          "en su defecto, la pactada en el contrato",
          "todo el período de incapacidad",
          "90 UF consideradas al último día del mes anterior al pago",
          "135,2 UF",
          "Ley 20.328",
          "Índice de Remuneraciones Reales",
          "casa particular",
          "11 años",
          "plazo fijo",
          "autoriza posteriormente",
          "reajusta en la misma oportunidad",
          "dos o más empleos",
          "afiliado al seguro",
          "aprendices",
          "pensionados",
          "se transforma en indefinido",
          "se devenga al menos un día",
        ],
        mutation: {
          from: "90 UF",
          to: "80 UF",
        },
      },
      {
        id: "CC-04.article.noSubsidy",
        surface: "article",
        selector: "Cuánto es el subsidio: cómo se calcula",
        covers: ["CC-04.condition.noSubsidy"],
        mustInclude: ["sin subsidio"],
        mutation: {
          from: "sin subsidio",
          to: "con subsidio",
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
          "CC-04.condition.fixedTerm",
          "CC-04.condition.laterAuthorization",
          "CC-04.condition.baseAdjustment",
          "CC-04.condition.multipleJobs",
          "CC-04.exception.house",
        ],
        mustInclude: [
          "0,6%",
          "en su defecto, la pactada en el contrato",
          "todo el período de incapacidad",
          "90 UF",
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
          "CC-04.condition.fixedTerm",
          "CC-04.condition.laterAuthorization",
          "CC-04.condition.baseAdjustment",
          "CC-04.condition.multipleJobs",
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
        effectiveFrom: "2003-05-29",
        validityStatus: "proven",
        instrumentDate: "2003-05-22",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de publicación de la Ley 19.880 (BCN), 29-05-2003.",
      },
      {
        id: "CC-05.condition.notice",
        kind: "condition",
        statement:
          "La COMPIN debe notificar por escrito el derecho a reposición.",
        sourceRefs: [REF.compendioL2T4_2],
        effectiveFrom: "2003-05-29",
        validityStatus: "proven",
        instrumentDate: "2003-05-22",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de publicación de la Ley 19.880 (BCN), 29-05-2003.",
      },
      {
        id: "CC-05.condition.legitimation",
        kind: "condition",
        statement:
          "Pueden recurrir las partes afectadas por la resolución: trabajador, empleador o Isapre, según corresponda.",
        sourceRefs: [REF.compendioL2T4_2],
        effectiveFrom: "2003-05-29",
        validityStatus: "proven",
        instrumentDate: "2003-05-22",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de publicación de la Ley 19.880 (BCN), 29-05-2003.",
      },
      {
        id: "CC-05.condition.resolution",
        kind: "condition",
        statement:
          "La resolución impugnable es la que rechaza, reduce o modifica la licencia.",
        sourceRefs: [REF.compendioL2T4_2],
        effectiveFrom: "2003-05-29",
        validityStatus: "proven",
        instrumentDate: "2003-05-22",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de publicación de la Ley 19.880 (BCN), 29-05-2003.",
      },
      {
        id: "CC-05.condition.computationStart",
        kind: "condition",
        statement:
          "El cómputo de los plazos de días comienza el día siguiente a la notificación.",
        sourceRefs: [REF.ley19880],
        effectiveFrom: "2003-05-29",
        validityStatus: "proven",
        instrumentDate: "2003-05-22",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de publicación de la Ley 19.880 (BCN), 29-05-2003.",
      },
      {
        id: "CC-05.condition.newEvidence",
        kind: "condition",
        statement: "La reposición se funda en nuevos antecedentes.",
        sourceRefs: [REF.compendioL2T4_2],
        effectiveFrom: "2003-05-29",
        validityStatus: "proven",
        instrumentDate: "2003-05-22",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de publicación de la Ley 19.880 (BCN), 29-05-2003.",
      },
      {
        id: "CC-05.deadline",
        kind: "deadline",
        statement:
          "5 días hábiles desde la notificación de la resolución de la COMPIN.",
        sourceRefs: [REF.compendioL2T4_2, REF.ley19880],
        effectiveFrom: "2003-05-29",
        validityStatus: "proven",
        instrumentDate: "2003-05-22",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de publicación de la Ley 19.880 (BCN), 29-05-2003.",
        startEventId: "CC-05.start",
      },
      {
        id: "CC-05.start",
        kind: "startEvent",
        statement: "Notificación de la resolución de la COMPIN.",
        sourceRefs: [REF.compendioL2T4_2],
        effectiveFrom: "2003-05-29",
        validityStatus: "proven",
        instrumentDate: "2003-05-22",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de publicación de la Ley 19.880 (BCN), 29-05-2003.",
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
          "CC-05.condition.legitimation",
          "CC-05.condition.resolution",
          "CC-05.condition.computationStart",
          "CC-05.condition.newEvidence",
          "CC-05.deadline",
          "CC-05.start",
        ],
        mustInclude: [
          "Fonasa",
          " 5 días hábiles desde",
          "notificación de la resolución",
          "reposición",
        ],
        mutation: {
          from: " 5 días hábiles desde",
          to: "15 días hábiles desde",
        },
      },
      {
        id: "CC-05.wizard.rule",
        surface: "wizard",
        selector: "licencia-apelar",
        covers: ["CC-05.rule", "CC-05.condition.newEvidence", "CC-05.deadline"],
        mustInclude: ["Fonasa", " 5 días hábiles desde", "reposición"],
        mutation: {
          from: " 5 días hábiles desde",
          to: "15 días hábiles desde",
        },
      },
      {
        id: "CC-05.registry.fixed2",
        surface: "registry",
        selector: "fixed.2",
        covers: ["CC-05.rule", "CC-05.deadline"],
        mustInclude: ["Fonasa", " 5 días hábiles desde", "reposición"],
        mutation: {
          from: " 5 días hábiles desde",
          to: "15 días hábiles desde",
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
          " 5 días hábiles desde",
          "notificación",
          "dependientes e independientes",
        ],
        mutation: {
          from: " 5 días hábiles desde",
          to: "15 días hábiles desde",
        },
      },
      {
        id: "CC-05.derived.rule",
        surface: "derived",
        selector: "article",
        covers: ["CC-05.rule", "CC-05.deadline"],
        mustInclude: [" 5 días hábiles desde", "notificación de la resolución"],
        mutation: {
          from: " 5 días hábiles desde",
          to: "15 días hábiles desde",
        },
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
          "El reclamo se presenta ante la COMPIN correspondiente al domicilio fijado en el contrato de salud, dentro de 15 días hábiles desde la recepción del pronunciamiento de la Isapre; si la COMPIN mantiene total o parcialmente el rechazo o la reducción, o si su resolución afecta a otra parte legitimada, procede reposición ante la misma COMPIN dentro de 5 días hábiles desde la notificación.",
        sourceRefs: [REF.ds3Art40, REF.compendioL2T4_2, REF.ley19880],
        effectiveFrom: "1984-05-28",
        validityStatus: "proven",
        instrumentDate: "1984-01-04",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Art. 40 del D.S. 3/1984 (publicado el 28-05-1984) para el reclamo de 15 días; la reposición de 5 días proviene de la Ley 19.880 (2003).",
      },
      {
        id: "CC-06.condition.domicile",
        kind: "condition",
        statement:
          "La COMPIN competente es la correspondiente al domicilio fijado en el contrato de salud.",
        sourceRefs: [REF.ds3Art40],
        effectiveFrom: "1984-05-28",
        validityStatus: "proven",
        instrumentDate: "1984-01-04",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de publicación del D.S. 3/1984 (BCN), 28-05-1984.",
      },
      {
        id: "CC-06.condition.legitimation",
        kind: "condition",
        statement:
          "Puede reclamar la persona trabajadora o sus cargas familiares si la Isapre rechaza o modifica la licencia; el empleador, si estima que la autorización es improcedente o excesiva; y la Isapre, cuando sea parte afectada por la resolución de la COMPIN.",
        sourceRefs: [REF.compendioL2T4_2],
        effectiveFrom: "1984-05-28",
        validityStatus: "proven",
        instrumentDate: "1984-01-04",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de publicación del D.S. 3/1984 (BCN), 28-05-1984.",
      },
      {
        id: "CC-06.condition.grounds",
        kind: "condition",
        statement:
          "Procede contra el rechazo, la modificación, la reducción o la autorización que el empleador estime improcedente o excesiva.",
        sourceRefs: [REF.compendioL2T4_2],
        effectiveFrom: "1984-05-28",
        validityStatus: "proven",
        instrumentDate: "1984-01-04",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de publicación del D.S. 3/1984 (BCN), 28-05-1984.",
      },
      {
        id: "CC-06.condition.computationStart",
        kind: "condition",
        statement:
          "El cómputo de los 5 días de reposición comienza el día siguiente a la notificación de la resolución de la COMPIN.",
        sourceRefs: [REF.ley19880],
        effectiveFrom: "2003-05-29",
        validityStatus: "proven",
        instrumentDate: "2003-05-22",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de publicación de la Ley 19.880 (BCN), 29-05-2003.",
      },
      {
        id: "CC-06.condition.newEvidence",
        kind: "condition",
        statement: "La reposición se funda en nuevos antecedentes.",
        sourceRefs: [REF.compendioL2T4_2],
        effectiveFrom: "2003-05-29",
        validityStatus: "proven",
        instrumentDate: "2003-05-22",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de publicación de la Ley 19.880 (BCN), 29-05-2003.",
      },
      {
        id: "CC-06.condition.maintained",
        kind: "condition",
        statement:
          "La reposición ante la misma COMPIN procede para la parte afectada por la resolución, incluida la Isapre si la COMPIN revierte su decisión.",
        sourceRefs: [REF.compendioL2T4_2],
        effectiveFrom: "2003-05-29",
        validityStatus: "proven",
        instrumentDate: "2003-05-22",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de publicación de la Ley 19.880 (BCN), 29-05-2003.",
      },
      {
        id: "CC-06.deadline.reclamo",
        kind: "deadline",
        statement:
          "15 días hábiles desde la recepción del pronunciamiento de la Isapre.",
        sourceRefs: [REF.ds3Art40, REF.ley19880],
        effectiveFrom: "1984-05-28",
        validityStatus: "proven",
        instrumentDate: "1984-01-04",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de publicación del D.S. 3/1984 (BCN), 28-05-1984.",
        startEventId: "CC-06.start.reclamo",
      },
      {
        id: "CC-06.start.reclamo",
        kind: "startEvent",
        statement: "Recepción del pronunciamiento de la Isapre.",
        sourceRefs: [REF.ds3Art40],
        effectiveFrom: "1984-05-28",
        validityStatus: "proven",
        instrumentDate: "1984-01-04",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de publicación del D.S. 3/1984 (BCN), 28-05-1984.",
      },
      {
        id: "CC-06.deadline.reposicion",
        kind: "deadline",
        statement:
          "5 días hábiles desde la notificación de la resolución de la COMPIN.",
        sourceRefs: [REF.compendioL2T4_2, REF.ley19880],
        effectiveFrom: "2003-05-29",
        validityStatus: "proven",
        instrumentDate: "2003-05-22",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de publicación de la Ley 19.880 (BCN), 29-05-2003.",
        startEventId: "CC-06.start.reposicion",
      },
      {
        id: "CC-06.start.reposicion",
        kind: "startEvent",
        statement: "Notificación de la resolución de la COMPIN.",
        sourceRefs: [REF.compendioL2T4_2],
        effectiveFrom: "2003-05-29",
        validityStatus: "proven",
        instrumentDate: "2003-05-22",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de publicación de la Ley 19.880 (BCN), 29-05-2003.",
      },
    ],
    relations: [
      {
        id: "CC-06.rel.reposicion",
        from: "CC-06.deadline.reposicion",
        to: "CC-06.condition.maintained",
        type: "requires",
        statement:
          "La reposición se presenta contra la resolución de la COMPIN que mantiene el rechazo o la reducción.",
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
          "CC-06.condition.newEvidence",
          "CC-06.condition.computationStart",
          "CC-06.condition.maintained",
        ],
        mustInclude: [
          "15 días hábiles desde la recepción del pronunciamiento",
          "domicilio fijado en el contrato de salud",
          "5 días hábiles desde la notificación",
          "legitimación",
          "nuevos antecedentes",
          "día siguiente",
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
          "recepción del pronunciamiento",
          "domicilio fijado en el contrato",
          "reposición",
          "5 días hábiles desde",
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
          " 5 días hábiles desde",
        ],
        mutation: {
          from: " 5 días hábiles desde",
          to: " 15 días hábiles desde",
        },
      },
      {
        id: "CC-06.wizardPage.scope",
        surface: "wizardPage",
        selector: "static",
        covers: ["CC-06.rule"],
        mustInclude: ["recepción del pronunciamiento", "maternidad"],
        mutation: {
          from: "recepción del pronunciamiento",
          to: "emisión del pronunciamiento",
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
          "recepción del pronunciamiento",
          "domicilio fijado en el contrato",
          "5 días hábiles desde",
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
          "recepción del pronunciamiento",
          "domicilio fijado en el contrato",
          "5 días hábiles desde",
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
    scope: "Reposiciones de CC-05 (Fonasa) y CC-06 (Isapre) ante la COMPIN.",
    components: [
      {
        id: "CC-07.rule",
        kind: "rule",
        statement:
          "La COMPIN debe resolver la reposición dentro de 30 días hábiles desde la presentación.",
        sourceRefs: [REF.compendioL2T4_2, REF.ley19880],
        effectiveFrom: "2003-05-29",
        validityStatus: "proven",
        instrumentDate: "2003-05-22",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de publicación de la Ley 19.880 (BCN), 29-05-2003.",
      },
      {
        id: "CC-07.condition.businessDays",
        kind: "condition",
        statement: "Los plazos de días de la Ley 19.880 son hábiles.",
        sourceRefs: [REF.ley19880],
        effectiveFrom: "2003-05-29",
        validityStatus: "proven",
        instrumentDate: "2003-05-22",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de publicación de la Ley 19.880 (BCN), 29-05-2003.",
      },
      {
        id: "CC-07.condition.computationStart",
        kind: "condition",
        statement:
          "El cómputo de los 30 días de resolución comienza el día siguiente a la presentación de la reposición.",
        sourceRefs: [REF.ley19880],
        effectiveFrom: "2003-05-29",
        validityStatus: "proven",
        instrumentDate: "2003-05-22",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de publicación de la Ley 19.880 (BCN), 29-05-2003.",
      },
      {
        id: "CC-07.deadline",
        kind: "deadline",
        statement: "30 días hábiles desde la presentación de la reposición.",
        sourceRefs: [REF.compendioL2T4_2, REF.ley19880],
        effectiveFrom: "2003-05-29",
        validityStatus: "proven",
        instrumentDate: "2003-05-22",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de publicación de la Ley 19.880 (BCN), 29-05-2003.",
        startEventId: "CC-07.start",
      },
      {
        id: "CC-07.start",
        kind: "startEvent",
        statement: "Presentación de la reposición.",
        sourceRefs: [REF.compendioL2T4_2],
        effectiveFrom: "2003-05-29",
        validityStatus: "proven",
        instrumentDate: "2003-05-22",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de publicación de la Ley 19.880 (BCN), 29-05-2003.",
      },
    ],
    relations: [
      {
        id: "CC-07.rel.fonasa",
        from: "CC-07.rule",
        to: "CC-05.rule",
        type: "appliesTo",
        statement:
          "El plazo de resolución se aplica a la reposición Fonasa de CC-05.",
        sourceRefs: [REF.compendioL2T4_2],
      },
      {
        id: "CC-07.rel.isapre",
        from: "CC-07.rule",
        to: "CC-06.deadline.reposicion",
        type: "appliesTo",
        statement:
          "El plazo de resolución se aplica a la reposición Isapre de CC-06.",
        sourceRefs: [REF.compendioL2T4_2],
      },
    ],
    surfaces: ["article", "wizard", "registry", "matrix"],
    assertions: [
      {
        id: "CC-07.article.rule",
        surface: "article",
        selector: "Plazos que debes conocer",
        covers: [
          "CC-07.rule",
          "CC-07.condition.businessDays",
          "CC-07.condition.computationStart",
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
          "CC-07.condition.computationStart",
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
        effectiveFrom: "2006-01-01",
        validityStatus: "proven",
        effectiveFromPrecision: "year",
        effectiveFromNote:
          "D.F.L. 1/2005 de Salud (publicación 2006); la Circular 3.917/2026 fija el cómputo individual y las condiciones de 2026.",
      },
      {
        id: "CC-08.condition.scope",
        kind: "condition",
        statement:
          "La vía general aplica al rechazo o a la reducción de la licencia, no a una controversia sobre el cálculo o el pago del subsidio.",
        sourceRefs: [REF.compendioL2T4_4, REF.susesoCiclo],
        effectiveFrom: "2026-12-10",
        validityStatus: "indeterminate",
        consultedAt: "2026-12-10",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de consulta de la página del Compendio; la fuente no acredita una fecha de vigencia.",
      },
      {
        id: "CC-08.condition.exhaustion",
        kind: "condition",
        statement:
          "Debe existir pronunciamiento de la COMPIN sobre la reposición y, si repusieron varias partes, todas las reposiciones deben estar resueltas.",
        sourceRefs: [REF.compendioL2T4_4],
        effectiveFrom: "2026-12-10",
        validityStatus: "indeterminate",
        consultedAt: "2026-12-10",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de consulta de la página del Compendio; la fuente no acredita una fecha de vigencia.",
      },
      {
        id: "CC-08.deadline",
        kind: "deadline",
        statement:
          "6 meses corridos desde el término de cada licencia para las reclamaciones de personas trabajadoras.",
        sourceRefs: [REF.circular3917L2T4, REF.compendioL2T4_4],
        effectiveFrom: "2026-07-21",
        validityStatus: "indeterminate",
        instrumentDate: "2026-07-21",
        consultedAt: "2026-12-10",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha del instrumento (Circular 3.917/2026, 21-07-2026); la vigencia comienza con su publicación en el sitio web de la SUSESO, que el extracto no acredita.",
        startEventId: "CC-08.start",
      },
      {
        id: "CC-08.condition.legitimation",
        kind: "condition",
        statement:
          "El procedimiento admite trabajadores, empleadores e Isapre; el plazo de 6 meses de la Circular 3.917/2026 se formula para las reclamaciones de personas trabajadoras.",
        sourceRefs: [
          REF.circular3917L2T4,
          REF.compendioL2T4_4,
          REF.compendioL2T4_2,
          REF.compendioL3T1_8Circular,
        ],
        effectiveFrom: "2026-07-21",
        validityStatus: "indeterminate",
        instrumentDate: "2026-07-21",
        consultedAt: "2026-12-10",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "La legitimación proviene del Compendio; el plazo de 6 meses para personas trabajadoras, de la Circular 3.917/2026 (21-07-2026), cuya publicación en el sitio web no se acredita. Fecha de consulta: 2026-12-10.",
      },
      {
        id: "CC-08.condition.antecedents",
        kind: "condition",
        statement:
          "El reclamante debe acompañar una presentación fundada, el informe médico, la copia de la licencia y, según la parte, la resolución de la COMPIN y de la Isapre.",
        sourceRefs: [REF.compendioL2T4_4],
        effectiveFrom: "2026-12-10",
        validityStatus: "indeterminate",
        consultedAt: "2026-12-10",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de consulta de la página del Compendio; la fuente no acredita una fecha de vigencia.",
      },
      {
        id: "CC-08.condition.priorPayment",
        kind: "condition",
        statement:
          "Si la resolución de la COMPIN ordena pagar un subsidio, la entidad obligada debe pagarlo antes de interponer la reclamación general ante la SUSESO.",
        sourceRefs: [REF.compendioL2T4_4],
        effectiveFrom: "2026-07-21",
        validityStatus: "indeterminate",
        instrumentDate: "2026-07-21",
        consultedAt: "2026-12-10",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha del instrumento (Circular 3.917/2026, 21-07-2026); la vigencia comienza con su publicación en el sitio web de la SUSESO, que el extracto no acredita.",
      },
      {
        id: "CC-08.condition.inadmissibleGestion",
        kind: "condition",
        statement:
          "La presentación declarada inadmisible se registra con su fecha y se considera gestión útil.",
        sourceRefs: [REF.compendioL2T4_4],
        effectiveFrom: "2026-07-21",
        validityStatus: "indeterminate",
        instrumentDate: "2026-07-21",
        consultedAt: "2026-12-10",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha del instrumento (Circular 3.917/2026, 21-07-2026); la vigencia comienza con su publicación en el sitio web de la SUSESO, que el extracto no acredita.",
      },
      {
        id: "CC-08.deadline.resolution",
        kind: "deadline",
        statement:
          "30 días hábiles desde la recepción de los antecedentes para resolver la reclamación general.",
        sourceRefs: [REF.compendioL2T4_4],
        effectiveFrom: "2026-07-21",
        validityStatus: "indeterminate",
        instrumentDate: "2026-07-21",
        consultedAt: "2026-12-10",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha del instrumento (Circular 3.917/2026, 21-07-2026); la vigencia comienza con su publicación en el sitio web de la SUSESO, que el extracto no acredita.",
        startEventId: "CC-08.start.resolution",
      },
      {
        id: "CC-08.start.resolution",
        kind: "startEvent",
        statement: "Recepción de los antecedentes por la SUSESO.",
        sourceRefs: [REF.compendioL2T4_4],
        effectiveFrom: "2026-07-21",
        validityStatus: "indeterminate",
        instrumentDate: "2026-07-21",
        consultedAt: "2026-12-10",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha del instrumento (Circular 3.917/2026, 21-07-2026); la vigencia comienza con su publicación en el sitio web de la SUSESO, que el extracto no acredita.",
      },
      {
        id: "CC-08.condition.subsanacion",
        kind: "condition",
        statement:
          "Si el recurrente no acompaña la resolución de reposición y la SUSESO no puede obtenerla por otra vía, se le requiere para subsanar dentro de 5 días hábiles administrativos; si no lo hace, se le tiene por desistido.",
        sourceRefs: [REF.compendioL2T4_4],
        effectiveFrom: "2026-07-21",
        validityStatus: "indeterminate",
        instrumentDate: "2026-07-21",
        consultedAt: "2026-12-10",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha del instrumento (Circular 3.917/2026, 21-07-2026); la vigencia comienza con su publicación en el sitio web de la SUSESO, que el extracto no acredita.",
      },
      {
        id: "CC-08.deadline.subsanacion",
        kind: "deadline",
        statement:
          "5 días hábiles administrativos para acompañar la resolución de reposición.",
        sourceRefs: [REF.compendioL2T4_4],
        effectiveFrom: "2026-07-21",
        validityStatus: "indeterminate",
        instrumentDate: "2026-07-21",
        consultedAt: "2026-12-10",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha del instrumento (Circular 3.917/2026, 21-07-2026); la vigencia comienza con su publicación en el sitio web de la SUSESO, que el extracto no acredita.",
        startEventId: "CC-08.start.subsanacion",
      },
      {
        id: "CC-08.start.subsanacion",
        kind: "startEvent",
        statement: "Requerimiento de la resolución de reposición.",
        sourceRefs: [REF.compendioL2T4_4],
        effectiveFrom: "2026-07-21",
        validityStatus: "indeterminate",
        instrumentDate: "2026-07-21",
        consultedAt: "2026-12-10",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha del instrumento (Circular 3.917/2026, 21-07-2026); la vigencia comienza con su publicación en el sitio web de la SUSESO, que el extracto no acredita.",
      },
      {
        id: "CC-08.start",
        kind: "startEvent",
        statement: "Término de cada licencia.",
        sourceRefs: [REF.compendioL2T4_4],
        effectiveFrom: "2026-07-21",
        validityStatus: "indeterminate",
        instrumentDate: "2026-07-21",
        consultedAt: "2026-12-10",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha del instrumento (Circular 3.917/2026, 21-07-2026); la vigencia comienza con su publicación en el sitio web de la SUSESO, que el extracto no acredita.",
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
          "CC-08.condition.legitimation",
          "CC-08.condition.antecedents",
          "CC-08.condition.priorPayment",
          "CC-08.condition.inadmissibleGestion",
          "CC-08.condition.subsanacion",
          "CC-08.deadline",
          "CC-08.deadline.resolution",
          "CC-08.start.resolution",
          "CC-08.deadline.subsanacion",
          "CC-08.start",
          "CC-08.start.subsanacion",
        ],
        mustInclude: [
          "no es una instancia de apelación",
          "agotaron las instancias de reclamo ante la COMPIN",
          "resueltas todas las reposiciones",
          "6 meses corridos desde el término de cada licencia",
          "Caja de Compensación",
          "rechazo o reducción",
          "rechazo o a la reducción",
          "personas trabajadoras",
          "antecedentes",
          "pago previo",
          "presentación inadmisible",
          "30 días hábiles",
          "5 días hábiles administrativos",
        ],
        mutation: {
          from: "rechazo o a la reducción",
          to: "cálculo o a la reducción",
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
        validityStatus: "indeterminate",
        instrumentDate: "2026-07-21",
        consultedAt: "2026-12-10",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha del instrumento (Circular 3.917/2026, 21-07-2026); la vigencia comienza con su publicación en el sitio web de la SUSESO, que el extracto no acredita.",
      },
      {
        id: "CC-09.condition.utiles",
        kind: "condition",
        statement:
          "Las gestiones útiles deben ser oportunas y suspender el plazo.",
        sourceRefs: [REF.compendioL2T4_4],
        effectiveFrom: "2026-07-21",
        validityStatus: "indeterminate",
        instrumentDate: "2026-07-21",
        consultedAt: "2026-12-10",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha del instrumento (Circular 3.917/2026, 21-07-2026); la vigencia comienza con su publicación en el sitio web de la SUSESO, que el extracto no acredita.",
      },
      {
        id: "CC-09.condition.delay",
        kind: "condition",
        statement:
          "El atraso de la COMPIN debe exceder el plazo establecido para su pronunciamiento e impedir el reclamo oportuno.",
        sourceRefs: [REF.compendioL2T4_4],
        effectiveFrom: "2026-07-21",
        validityStatus: "indeterminate",
        instrumentDate: "2026-07-21",
        consultedAt: "2026-12-10",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha del instrumento (Circular 3.917/2026, 21-07-2026); la vigencia comienza con su publicación en el sitio web de la SUSESO, que el extracto no acredita.",
      },
      {
        id: "CC-09.condition.invalidity",
        kind: "condition",
        statement:
          "La excepción de invalidez exige dictamen definitivo y legalmente ejecutoriado y se refiere a licencias anteriores a la pensión que fueron rechazadas o reducidas.",
        sourceRefs: [REF.compendioL2T4_4],
        effectiveFrom: "2026-07-21",
        validityStatus: "indeterminate",
        instrumentDate: "2026-07-21",
        consultedAt: "2026-12-10",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha del instrumento (Circular 3.917/2026, 21-07-2026); la vigencia comienza con su publicación en el sitio web de la SUSESO, que el extracto no acredita.",
      },
    ],
    relations: [
      {
        id: "CC-09.rel.plazo",
        from: "CC-09.rule",
        to: "CC-08.deadline",
        type: "appliesTo",
        statement:
          "Las excepciones de CC-09 se refieren al plazo de reclamación de CC-08.",
        sourceRefs: [REF.compendioL2T4_4],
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
        mustExclude: ["no excede su plazo"],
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
          "excede su plazo",
          "pensión de invalidez",
          "rechazadas o reducidas",
        ],
        mustExclude: ["no excede su plazo"],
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
          "excede su plazo",
          "pensión de invalidez",
          "rechazadas o reducidas",
        ],
        mustExclude: ["no excede su plazo"],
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
          "excede su plazo",
          "pensión de invalidez",
          "rechazadas o reducidas",
        ],
        mustExclude: ["no excede su plazo"],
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
        sourceRefs: [
          REF.dfl1Art155,
          REF.compendioL3T1_8Circular,
          REF.compendioL2T4_4,
        ],
        effectiveFrom: "2006-01-01",
        validityStatus: "proven",
        effectiveFromPrecision: "year",
        effectiveFromNote:
          "D.F.L. 1/2005 (Minsal), art. 155, publicado en 2006; la fuente no acredita el día exacto. La Circular 3.917/2026 fija el cómputo individual y la autorización posterior.",
      },
      {
        id: "CC-10.condition.individual",
        kind: "condition",
        statement:
          "El plazo se cuenta por separado para cada licencia continuada.",
        sourceRefs: [REF.compendioL3T1_8Circular],
        effectiveFrom: "2026-07-21",
        validityStatus: "indeterminate",
        instrumentDate: "2026-07-21",
        consultedAt: "2026-12-10",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha del instrumento (Circular 3.917/2026, 21-07-2026); la vigencia comienza con su publicación en el sitio web de la SUSESO, que el extracto no acredita.",
      },
      {
        id: "CC-10.condition.authorization",
        kind: "condition",
        statement:
          "En licencias continuadas, si la autorización fue posterior al término, el plazo se cuenta desde la autorización.",
        sourceRefs: [REF.compendioL3T1_8Circular],
        effectiveFrom: "2026-07-21",
        validityStatus: "indeterminate",
        instrumentDate: "2026-07-21",
        consultedAt: "2026-12-10",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha del instrumento (Circular 3.917/2026, 21-07-2026); la vigencia comienza con su publicación en el sitio web de la SUSESO, que el extracto no acredita.",
      },
      {
        id: "CC-10.exception.gestion",
        kind: "exception",
        statement: "Una gestión útil oportuna interrumpe la prescripción.",
        sourceRefs: [REF.compendioL3T1_9],
        effectiveFrom: "2026-12-10",
        validityStatus: "indeterminate",
        consultedAt: "2026-12-10",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de consulta de la página del Compendio; la fuente no acredita una fecha de vigencia.",
      },
      {
        id: "CC-10.exception.force",
        kind: "exception",
        statement:
          "El caso fortuito o la fuerza mayor acreditados impiden aplicarla.",
        sourceRefs: [REF.compendioL3T1_9],
        effectiveFrom: "2026-12-10",
        validityStatus: "indeterminate",
        consultedAt: "2026-12-10",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de consulta de la página del Compendio; la fuente no acredita una fecha de vigencia.",
      },
      {
        id: "CC-10.condition.residualDiscrepancy",
        kind: "condition",
        statement:
          "El §8 publicado conserva un párrafo residual que ordena contar el plazo desde el término del reposo de la última licencia en el supuesto de licencias extendidas sin solución de continuidad y por el mismo cuadro clínico de origen común o maternal; la Circular 3.917/2026 reemplaza el párrafo tercero por el cómputo individual y la autorización posterior. Se sigue la regla de la Circular.",
        sourceRefs: [REF.compendioL3T1_8Residual, REF.compendioL3T1_8Circular],
        effectiveFrom: "2026-07-21",
        validityStatus: "indeterminate",
        instrumentDate: "2026-07-21",
        consultedAt: "2026-12-10",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha del instrumento (Circular 3.917/2026, 21-07-2026); la vigencia comienza con su publicación en el sitio web de la SUSESO, que el extracto no acredita.",
      },
      {
        id: "CC-10.condition.gestion",
        kind: "condition",
        statement:
          "La gestión útil interrumpe la prescripción y renueva el plazo de 6 meses desde la fecha de la gestión útil.",
        sourceRefs: [REF.compendioL3T1_9],
        effectiveFrom: "2026-12-10",
        validityStatus: "indeterminate",
        consultedAt: "2026-12-10",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de consulta de la página del Compendio; la fuente no acredita una fecha de vigencia.",
      },
      {
        id: "CC-10.condition.liberty",
        kind: "condition",
        statement:
          "En privación de libertad, se cuentan 6 meses desde que se recupera la libertad.",
        sourceRefs: [REF.compendioL3T1_9],
        effectiveFrom: "2026-12-10",
        validityStatus: "indeterminate",
        consultedAt: "2026-12-10",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de consulta de la página del Compendio; la fuente no acredita una fecha de vigencia.",
      },
      {
        id: "CC-10.condition.document",
        kind: "condition",
        statement:
          "En vencimiento, renovación o extravío de cédula, se cuenta el saldo del plazo desde la emisión de la nueva cédula.",
        sourceRefs: [REF.compendioL3T1_9],
        effectiveFrom: "2026-12-10",
        validityStatus: "indeterminate",
        consultedAt: "2026-12-10",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de consulta de la página del Compendio; la fuente no acredita una fecha de vigencia.",
      },
      {
        id: "CC-10.condition.regularization",
        kind: "condition",
        statement:
          "En períodos de reposo superpuestos, se cuenta desde la regularización.",
        sourceRefs: [REF.compendioL3T1_9],
        effectiveFrom: "2026-12-10",
        validityStatus: "indeterminate",
        consultedAt: "2026-12-10",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de consulta de la página del Compendio; la fuente no acredita una fecha de vigencia.",
      },
      {
        id: "CC-10.condition.postnatal",
        kind: "condition",
        statement:
          "En el supuesto maternal descrito, se cuenta desde el término del descanso postnatal.",
        sourceRefs: [REF.compendioL3T1_9],
        effectiveFrom: "2026-12-10",
        validityStatus: "indeterminate",
        consultedAt: "2026-12-10",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de consulta de la página del Compendio; la fuente no acredita una fecha de vigencia.",
      },
      {
        id: "CC-10.condition.prescriptionScope",
        kind: "condition",
        statement:
          "La prescripción comprende tanto la solicitud como el cobro efectivo del subsidio.",
        sourceRefs: [REF.compendioL3T1_8Circular, REF.compendioL3T1_9],
        effectiveFrom: "2026-12-10",
        validityStatus: "indeterminate",
        consultedAt: "2026-12-10",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de consulta de la página del Compendio; la fuente no acredita una fecha de vigencia.",
      },
      {
        id: "CC-10.start.authorization",
        kind: "startEvent",
        statement: "Autorización posterior de la licencia.",
        sourceRefs: [REF.compendioL3T1_8Circular],
        effectiveFrom: "2026-07-21",
        validityStatus: "indeterminate",
        instrumentDate: "2026-07-21",
        consultedAt: "2026-12-10",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha del instrumento (Circular 3.917/2026, 21-07-2026); la vigencia comienza con su publicación en el sitio web de la SUSESO, que el extracto no acredita.",
      },
      {
        id: "CC-10.start.gestion",
        kind: "startEvent",
        statement: "Fecha de la gestión útil.",
        sourceRefs: [REF.compendioL3T1_9],
        effectiveFrom: "2026-12-10",
        validityStatus: "indeterminate",
        consultedAt: "2026-12-10",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de consulta de la página del Compendio; la fuente no acredita una fecha de vigencia.",
      },
      {
        id: "CC-10.start.liberty",
        kind: "startEvent",
        statement: "Recuperación de la libertad.",
        sourceRefs: [REF.compendioL3T1_9],
        effectiveFrom: "2026-12-10",
        validityStatus: "indeterminate",
        consultedAt: "2026-12-10",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de consulta de la página del Compendio; la fuente no acredita una fecha de vigencia.",
      },
      {
        id: "CC-10.start.document",
        kind: "startEvent",
        statement: "Emisión de la nueva cédula de identidad.",
        sourceRefs: [REF.compendioL3T1_9],
        effectiveFrom: "2026-12-10",
        validityStatus: "indeterminate",
        consultedAt: "2026-12-10",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de consulta de la página del Compendio; la fuente no acredita una fecha de vigencia.",
      },
      {
        id: "CC-10.start.regularization",
        kind: "startEvent",
        statement: "Regularización de los períodos superpuestos.",
        sourceRefs: [REF.compendioL3T1_9],
        effectiveFrom: "2026-12-10",
        validityStatus: "indeterminate",
        consultedAt: "2026-12-10",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de consulta de la página del Compendio; la fuente no acredita una fecha de vigencia.",
      },
      {
        id: "CC-10.start.postnatal",
        kind: "startEvent",
        statement: "Término del descanso postnatal.",
        sourceRefs: [REF.compendioL3T1_9],
        effectiveFrom: "2026-12-10",
        validityStatus: "indeterminate",
        consultedAt: "2026-12-10",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de consulta de la página del Compendio; la fuente no acredita una fecha de vigencia.",
      },
      {
        id: "CC-10.deadline",
        kind: "deadline",
        statement:
          "6 meses corridos desde el término de la respectiva licencia.",
        sourceRefs: [REF.dfl1Art155, REF.compendioL3T1_8Circular],
        effectiveFrom: "2006-01-01",
        validityStatus: "proven",
        effectiveFromPrecision: "year",
        effectiveFromNote:
          "D.F.L. 1/2005 (Minsal), art. 155, publicado en 2006; la fuente no acredita el día exacto.",
        startEventId: "CC-10.start",
      },
      {
        id: "CC-10.start",
        kind: "startEvent",
        statement: "Término de la respectiva licencia.",
        sourceRefs: [REF.compendioL3T1_8Circular],
        effectiveFrom: "2026-07-21",
        validityStatus: "indeterminate",
        instrumentDate: "2026-07-21",
        consultedAt: "2026-12-10",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha del instrumento (Circular 3.917/2026, 21-07-2026); la vigencia comienza con su publicación en el sitio web de la SUSESO, que el extracto no acredita.",
      },
      {
        id: "CC-10.deadline.authorization",
        kind: "deadline",
        statement:
          "6 meses desde la autorización posterior de la licencia continuada.",
        sourceRefs: [REF.compendioL3T1_8Circular],
        effectiveFrom: "2026-07-21",
        validityStatus: "indeterminate",
        instrumentDate: "2026-07-21",
        consultedAt: "2026-12-10",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha del instrumento (Circular 3.917/2026, 21-07-2026); la vigencia comienza con su publicación en el sitio web de la SUSESO, que el extracto no acredita.",
        startEventId: "CC-10.start.authorization",
      },
      {
        id: "CC-10.deadline.gestion",
        kind: "deadline",
        statement: "6 meses desde la fecha de la gestión útil.",
        sourceRefs: [REF.compendioL3T1_9],
        effectiveFrom: "2026-12-10",
        validityStatus: "indeterminate",
        consultedAt: "2026-12-10",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de consulta de la página del Compendio; la fuente no acredita una fecha de vigencia.",
        startEventId: "CC-10.start.gestion",
      },
      {
        id: "CC-10.deadline.liberty",
        kind: "deadline",
        statement: "6 meses desde la recuperación de la libertad.",
        sourceRefs: [REF.compendioL3T1_9],
        effectiveFrom: "2026-12-10",
        validityStatus: "indeterminate",
        consultedAt: "2026-12-10",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de consulta de la página del Compendio; la fuente no acredita una fecha de vigencia.",
        startEventId: "CC-10.start.liberty",
      },
      {
        id: "CC-10.deadline.document",
        kind: "deadline",
        statement: "Saldo del plazo desde la emisión de la nueva cédula.",
        sourceRefs: [REF.compendioL3T1_9],
        effectiveFrom: "2026-12-10",
        validityStatus: "indeterminate",
        consultedAt: "2026-12-10",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de consulta de la página del Compendio; la fuente no acredita una fecha de vigencia.",
        startEventId: "CC-10.start.document",
      },
      {
        id: "CC-10.deadline.regularization",
        kind: "deadline",
        statement:
          "6 meses desde la regularización de los períodos superpuestos.",
        sourceRefs: [REF.compendioL3T1_9],
        effectiveFrom: "2026-12-10",
        validityStatus: "indeterminate",
        consultedAt: "2026-12-10",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de consulta de la página del Compendio; la fuente no acredita una fecha de vigencia.",
        startEventId: "CC-10.start.regularization",
      },
      {
        id: "CC-10.deadline.postnatal",
        kind: "deadline",
        statement: "6 meses desde el término del descanso postnatal.",
        sourceRefs: [REF.compendioL3T1_9],
        effectiveFrom: "2026-12-10",
        validityStatus: "indeterminate",
        consultedAt: "2026-12-10",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de consulta de la página del Compendio; la fuente no acredita una fecha de vigencia.",
        startEventId: "CC-10.start.postnatal",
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
          "CC-10.condition.gestion",
          "CC-10.condition.liberty",
          "CC-10.condition.document",
          "CC-10.condition.regularization",
          "CC-10.condition.postnatal",
          "CC-10.condition.prescriptionScope",
          "CC-10.deadline",
          "CC-10.deadline.authorization",
          "CC-10.deadline.gestion",
          "CC-10.deadline.liberty",
          "CC-10.deadline.document",
          "CC-10.deadline.regularization",
          "CC-10.deadline.postnatal",
          "CC-10.start",
          "CC-10.start.authorization",
          "CC-10.start.gestion",
          "CC-10.start.liberty",
          "CC-10.start.document",
          "CC-10.start.regularization",
          "CC-10.start.postnatal",
        ],
        mustInclude: [
          "6 meses corridos",
          "por separado para cada una",
          "desde su autorización, si esta fue posterior",
          "desde la autorización posterior",
          "gestión útil",
          "privación de libertad",
          "cédula",
          "períodos superpuestos",
          "descanso postnatal",
          "solicitud y el cobro efectivo",
        ],
        mutation: {
          from: "por separado para cada una",
          to: "desde el término de la última",
        },
      },
      {
        id: "CC-10.article.gestionDate",
        surface: "article",
        selector: "Plazos que debes conocer",
        covers: ["CC-10.condition.gestion"],
        mustInclude: ["fecha de la gestión útil"],
        mutation: {
          from: "fecha de la gestión útil",
          to: "fecha del reclamo",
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
        mustExclude: ["nunca interrumpe"],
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
    scope: "Vía de rechazo o reducción de la licencia (CC-05, CC-06 y CC-08).",
    components: [
      {
        id: "CC-11.rule",
        kind: "rule",
        statement:
          "Las tres fechas de inicio son distintas: reclamo por rechazo o reducción contra la Isapre (art. 40: recepción del pronunciamiento), reposición ante la COMPIN (notificación de la resolución que se impugna) y reclamación general ante la SUSESO (término de cada licencia).",
        sourceRefs: [REF.ds3Art40, REF.compendioL2T4_2, REF.compendioL2T4_4],
        effectiveFrom: "2026-07-21",
        validityStatus: "indeterminate",
        instrumentDate: "2026-07-21",
        consultedAt: "2026-12-10",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha del instrumento (Circular 3.917/2026, 21-07-2026); la vigencia comienza con su publicación en el sitio web de la SUSESO, que el extracto no acredita.",
      },
      {
        id: "CC-11.start.isapre",
        kind: "startEvent",
        statement: "Recepción del pronunciamiento de la Isapre.",
        sourceRefs: [REF.ds3Art40],
        effectiveFrom: "1984-05-28",
        validityStatus: "proven",
        instrumentDate: "1984-01-04",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de publicación del D.S. 3/1984 (BCN), 28-05-1984.",
      },
      {
        id: "CC-11.start.reposicion",
        kind: "startEvent",
        statement: "Notificación de la resolución de la COMPIN.",
        sourceRefs: [REF.compendioL2T4_2],
        effectiveFrom: "2003-05-29",
        validityStatus: "proven",
        instrumentDate: "2003-05-22",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de publicación de la Ley 19.880 (BCN), 29-05-2003.",
      },
      {
        id: "CC-11.start.suseso",
        kind: "startEvent",
        statement: "Término de cada licencia.",
        sourceRefs: [REF.compendioL2T4_4],
        effectiveFrom: "2026-07-21",
        validityStatus: "indeterminate",
        instrumentDate: "2026-07-21",
        consultedAt: "2026-12-10",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha del instrumento (Circular 3.917/2026, 21-07-2026); la vigencia comienza con su publicación en el sitio web de la SUSESO, que el extracto no acredita.",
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
          "rechazo o reducción",
          "recepción de su pronunciamiento",
          "notificación de la resolución",
          "término de cada licencia",
          "pronunciamiento de la Isapre",
        ],
        mutation: {
          from: "pronunciamiento de la Isapre",
          to: "emisión de la Isapre",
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
          "La entidad recibe la licencia con su fecha, completa los datos omitidos que obren en su poder; si no es posible, devuelve inmediatamente el formulario al empleador o al trabajador independiente para que lo complete dentro del 2.º día hábil siguiente.",
        sourceRefs: [REF.ds3Art19],
        effectiveFrom: "1984-05-28",
        validityStatus: "proven",
        instrumentDate: "1984-01-04",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de publicación del D.S. 3/1984 (BCN), 28-05-1984.",
      },
      {
        id: "CC-12.condition.ownRecords",
        kind: "condition",
        statement:
          "La entidad completa de oficio los datos omitidos que obren en su poder.",
        sourceRefs: [REF.ds3Art19],
        effectiveFrom: "1984-05-28",
        validityStatus: "proven",
        instrumentDate: "1984-01-04",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de publicación del D.S. 3/1984 (BCN), 28-05-1984.",
      },
      {
        id: "CC-12.condition.recipient",
        kind: "condition",
        statement:
          "La devolución se dirige al empleador o al trabajador independiente.",
        sourceRefs: [REF.ds3Art19],
        effectiveFrom: "1984-05-28",
        validityStatus: "proven",
        instrumentDate: "1984-01-04",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de publicación del D.S. 3/1984 (BCN), 28-05-1984.",
      },
      {
        id: "CC-12.condition.receptionDate",
        kind: "condition",
        statement:
          "La entidad deja constancia de la fecha de recepción de la licencia.",
        sourceRefs: [REF.ds3Art19],
        effectiveFrom: "1984-05-28",
        validityStatus: "proven",
        instrumentDate: "1984-01-04",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de publicación del D.S. 3/1984 (BCN), 28-05-1984.",
      },
      {
        id: "CC-12.condition.immediateReturn",
        kind: "condition",
        statement:
          "Si no puede completar de oficio los datos, devuelve inmediatamente el formulario al empleador o al trabajador independiente.",
        sourceRefs: [REF.ds3Art19],
        effectiveFrom: "1984-05-28",
        validityStatus: "proven",
        instrumentDate: "1984-01-04",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de publicación del D.S. 3/1984 (BCN), 28-05-1984.",
      },
      {
        id: "CC-12.condition.reentry",
        kind: "condition",
        statement:
          "El cómputo de los plazos del artículo 25 del D.S. 3/1984 empieza desde la fecha de reingreso de la licencia devuelta.",
        sourceRefs: [REF.ds3Art19],
        effectiveFrom: "1984-05-28",
        validityStatus: "proven",
        instrumentDate: "1984-01-04",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de publicación del D.S. 3/1984 (BCN), 28-05-1984.",
      },
      {
        id: "CC-12.deadline",
        kind: "deadline",
        statement: "2 días hábiles desde la devolución del formulario.",
        sourceRefs: [REF.ds3Art19],
        effectiveFrom: "1984-05-28",
        validityStatus: "proven",
        instrumentDate: "1984-01-04",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de publicación del D.S. 3/1984 (BCN), 28-05-1984.",
        startEventId: "CC-12.start",
      },
      {
        id: "CC-12.start",
        kind: "startEvent",
        statement: "Devolución del formulario para completar datos.",
        sourceRefs: [REF.ds3Art19],
        effectiveFrom: "1984-05-28",
        validityStatus: "proven",
        instrumentDate: "1984-01-04",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de publicación del D.S. 3/1984 (BCN), 28-05-1984.",
      },
    ],
    relations: [],
    surfaces: ["article", "matrix"],
    assertions: [
      {
        id: "CC-12.article.rule",
        surface: "article",
        selector: "Errores comunes",
        covers: [
          "CC-12.rule",
          "CC-12.condition.ownRecords",
          "CC-12.condition.recipient",
          "CC-12.condition.receptionDate",
          "CC-12.condition.immediateReturn",
          "CC-12.condition.reentry",
          "CC-12.deadline",
          "CC-12.start",
        ],
        mustInclude: [
          "2.º día hábil siguiente",
          "fecha de recepción",
          "devolución inmediata",
          "reingreso",
          "artículo 25 del D.S. 3/1984",
        ],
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
          "Ejemplo con remuneraciones de septiembre, octubre y noviembre de 2026: AFP Uno (10,46%) y AFP Provida (11,45%), salud 7%, sueldos $800.000/$850.000/$900.000 → netos Uno $660.320/$701.590/$742.860 y Provida $652.400/$693.175/$733.950 → promedios $701.590 y $693.175 → $23.386 y $23.106/día; AFC ≈ $180/día de reposo.",
        sourceRefs: [
          REF.spPrevisional10,
          REF.spComisiones,
          REF.superdesalud7,
          REF.siiIusc,
          REF.afcCotizaciones,
          REF.exampleCalc,
        ],
        effectiveFrom: "2026-12-10",
        validityStatus: "proven",
        consultedAt: "2026-12-10",
        effectiveFromPrecision: "date",
        effectiveFromNote: "Fecha de cálculo del ejemplo.",
      },
      {
        id: "CC-13.condition.months",
        kind: "condition",
        statement:
          "El ejemplo usa las remuneraciones de septiembre, octubre y noviembre de 2026 y la tabla de impuesto único de segunda categoría del SII para 2026.",
        sourceRefs: [REF.siiIusc, REF.exampleCalc],
        effectiveFrom: "2026-12-10",
        validityStatus: "proven",
        consultedAt: "2026-12-10",
        effectiveFromPrecision: "date",
        effectiveFromNote: "Fecha de cálculo del ejemplo.",
      },
      {
        id: "CC-13.condition.command",
        kind: "condition",
        statement:
          "El cálculo se reproduce ejecutando `python3 docs/editorial/audits/licencia-medica-20261209/evidence/remediation8/recalculate-example.py`; la salida archivada incluye ambos extremos y la AFC.",
        sourceRefs: [REF.exampleCalc, REF.exampleScript],
        effectiveFrom: "2026-12-10",
        validityStatus: "proven",
        consultedAt: "2026-12-10",
        effectiveFromPrecision: "date",
        effectiveFromNote: "Fecha de cálculo del ejemplo.",
      },
      {
        id: "CC-13.condition.range",
        kind: "condition",
        statement:
          "El rango por AFP es ilustrativo: usa la comisión de AFP Uno (0,46%) y la mayor comisión de la tabla vigente (AFP Provida, 1,45%); no es un derecho a elegir una comisión distinta de la que cobra la AFP del trabajador.",
        sourceRefs: [REF.spComisiones],
        effectiveFrom: "2026-12-10",
        validityStatus: "proven",
        consultedAt: "2026-12-10",
        effectiveFromPrecision: "date",
        effectiveFromNote: "Fecha de cálculo del ejemplo.",
      },
      {
        id: "CC-13.condition.health",
        kind: "condition",
        statement:
          "La cotización de salud del ejemplo es 7% de la remuneración imponible, con el tope de 90 UF vigente desde febrero de 2026.",
        sourceRefs: [REF.superdesalud7],
        effectiveFrom: "2026-12-10",
        validityStatus: "proven",
        consultedAt: "2026-12-10",
        effectiveFromPrecision: "date",
        effectiveFromNote: "Fecha de cálculo del ejemplo.",
      },
      {
        id: "CC-13.condition.afcAssumption",
        kind: "condition",
        statement:
          "La AFC del ejemplo es 0,6% de la remuneración imponible del mes anterior ($900.000) y se expresa por día sobre un mes de 30 días solo como aproximación del ejemplo; supone contrato indefinido y que corresponde el descuento personal.",
        sourceRefs: [REF.afcCotizaciones, REF.ley19728],
        effectiveFrom: "2026-12-10",
        validityStatus: "proven",
        consultedAt: "2026-12-10",
        effectiveFromPrecision: "date",
        effectiveFromNote: "Fecha de cálculo del ejemplo.",
      },
      {
        id: "CC-13.condition.rounding",
        kind: "condition",
        statement:
          "El cálculo usa Decimal y redondea al peso con ROUND_HALF_UP solo al final.",
        sourceRefs: [REF.exampleCalc],
        effectiveFrom: "2026-12-10",
        validityStatus: "proven",
        consultedAt: "2026-12-10",
        effectiveFromPrecision: "date",
        effectiveFromNote: "Fecha de cálculo del ejemplo.",
      },
      {
        id: "CC-13.condition.noTax",
        kind: "condition",
        statement: "Sin impuesto único con esos sueldos.",
        sourceRefs: [REF.siiIusc, REF.exampleCalc],
        effectiveFrom: "2026-12-10",
        validityStatus: "proven",
        consultedAt: "2026-12-10",
        effectiveFromPrecision: "date",
        effectiveFromNote: "Fecha de cálculo del ejemplo.",
      },
    ],
    relations: [],
    surfaces: ["article", "registry", "matrix"],
    assertions: [
      {
        id: "CC-13.article.example",
        surface: "article",
        selector: "Cuánto es el subsidio: cómo se calcula",
        covers: [
          "CC-13.rule",
          "CC-13.condition.months",
          "CC-13.condition.command",
          "CC-13.condition.range",
          "CC-13.condition.health",
          "CC-13.condition.afcAssumption",
          "CC-13.condition.rounding",
          "CC-13.condition.noTax",
        ],
        mustInclude: [
          "$660.320",
          "$701.590",
          "$742.860",
          "$23.386",
          "$23.106",
          "$180",
          "AFP Uno",
          "Provida",
          "sin impuesto",
          "redondeo",
          "septiembre",
          "octubre",
          "noviembre",
          "recalculate-example.py",
        ],
        mutation: {
          from: "$23.386",
          to: "$28.333",
        },
      },
      {
        id: "CC-13.article.rangeLower",
        surface: "article",
        selector: "Cuánto es el subsidio: cómo se calcula",
        covers: ["CC-13.rule"],
        mustInclude: ["$23.106"],
        mutation: {
          from: "$23.106",
          to: "$22.106",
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
        covers: [
          "CC-13.rule",
          "CC-13.condition.months",
          "CC-13.condition.command",
          "CC-13.condition.range",
          "CC-13.condition.health",
          "CC-13.condition.afcAssumption",
          "CC-13.condition.rounding",
          "CC-13.condition.noTax",
        ],
        mustInclude: ["$23.386", "$180", "AFP Uno", "Provida"],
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
          "La controversia por cálculo, rechazo del pago o pago insuficiente es distinta del rechazo o reducción de la licencia. En Fonasa se interpone un recurso de reposición ante la entidad pagadora (COMPIN o Caja de Compensación). En Isapre, el recurso de reposición por monto inferior al legal, rechazo del pago o pago insuficiente se presenta ante la COMPIN correspondiente al domicilio fijado en el contrato.",
        sourceRefs: [REF.susesoCiclo, REF.ds3Art47, REF.ds3Art47Version],
        effectiveFrom: "2006-03-16",
        validityStatus: "indeterminate",
        instrumentDate: "2006-03-16",
        consultedAt: "2026-12-10",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Art. 47 del D.S. 3/1984 en su versión publicada el 16-03-2006 (BCN) para la rama Isapre; la primera instancia Fonasa y el paso a SUSESO provienen de la guía administrativa consultada el 2026-12-10. La fecha no acredita una vigencia única para ambas ramas.",
      },
      {
        id: "CC-14.condition.written",
        kind: "condition",
        statement:
          "El reclamo Isapre se presenta por escrito, detallando su naturaleza y acompañado del formulario de licencia, la liquidación del subsidio, el contrato con la Isapre y los demás antecedentes pertinentes.",
        sourceRefs: [REF.ds3Art47, REF.ds3Art47Version],
        effectiveFrom: "2006-03-16",
        validityStatus: "proven",
        instrumentDate: "2006-03-16",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Art. 47 del D.S. 3/1984, versión publicada el 16-03-2006 (BCN).",
      },
      {
        id: "CC-14.condition.legitimation",
        kind: "condition",
        statement:
          "Pueden reclamar los trabajadores o sus cargas familiares cuando consideren que el monto del subsidio obtenido de la Isapre es inferior al legal.",
        sourceRefs: [REF.ds3Art47],
        effectiveFrom: "2006-03-16",
        validityStatus: "proven",
        instrumentDate: "2006-03-16",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Art. 47 del D.S. 3/1984, versión publicada el 16-03-2006 (BCN).",
      },
      {
        id: "CC-14.condition.distinct",
        kind: "condition",
        statement:
          "No exige el agotamiento de todas las reposiciones de la vía de rechazo o reducción.",
        sourceRefs: [REF.susesoCiclo],
        effectiveFrom: "2026-12-10",
        validityStatus: "indeterminate",
        consultedAt: "2026-12-10",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de consulta de la guía administrativa; no acredita una vigencia normativa.",
      },
      {
        id: "CC-14.deadline.isapre",
        kind: "deadline",
        statement:
          "15 días hábiles desde la fecha del rechazo de cancelación del subsidio o de su pago insuficiente.",
        sourceRefs: [REF.ds3Art47, REF.ley19880],
        effectiveFrom: "2006-03-16",
        validityStatus: "proven",
        instrumentDate: "2006-03-16",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Art. 47 del D.S. 3/1984, versión publicada el 16-03-2006 (BCN).",
        startEventId: "CC-14.start.isapre",
      },
      {
        id: "CC-14.start.isapre",
        kind: "startEvent",
        statement:
          "Fecha del rechazo de cancelación del subsidio o de su pago insuficiente.",
        sourceRefs: [REF.ds3Art47],
        effectiveFrom: "2006-03-16",
        validityStatus: "proven",
        instrumentDate: "2006-03-16",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Art. 47 del D.S. 3/1984, versión publicada el 16-03-2006 (BCN).",
      },
      {
        id: "CC-14.condition.unspecifiedDeadline",
        kind: "condition",
        statement:
          "La evidencia consultada no acredita un plazo específico para la primera instancia Fonasa ni para el reclamo posterior ante la SUSESO en esta vía de cálculo o pago; este modelo no fija uno y remite a la normativa aplicable.",
        sourceRefs: [REF.susesoCiclo],
        effectiveFrom: "2026-12-10",
        validityStatus: "indeterminate",
        consultedAt: "2026-12-10",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de consulta de la guía administrativa; no se afirma una vigencia normativa distinta.",
      },
      {
        id: "CC-14.condition.susesoAfter",
        kind: "condition",
        statement:
          "Si la resolución del recurso de reposición ante la entidad pagadora o la COMPIN es negativa, se puede reclamar ante la SUSESO.",
        sourceRefs: [REF.susesoCiclo],
        effectiveFrom: "2026-12-10",
        validityStatus: "indeterminate",
        consultedAt: "2026-12-10",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Fecha de consulta de la guía administrativa; no acredita una vigencia normativa.",
      },
    ],
    relations: [],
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
          "CC-14.condition.written",
          "CC-14.condition.legitimation",
          "CC-14.condition.distinct",
          "CC-14.condition.unspecifiedDeadline",
          "CC-14.condition.susesoAfter",
          "CC-14.deadline.isapre",
          "CC-14.start.isapre",
        ],
        mustInclude: [
          "recurso de reposición",
          "por escrito",
          "liquidación del subsidio",
          "Caja de Compensación",
          "entidad pagadora",
          "COMPIN correspondiente al domicilio",
          "cargas familiares",
          "15 días hábiles",
          "rechazo del pago",
          "pago insuficiente",
          "no fija un plazo específico",
        ],
        mutation: {
          from: "rechazo del pago",
          to: "notificación del cálculo erróneo",
        },
      },
      {
        id: "CC-14.article.suseso",
        surface: "article",
        selector: "Plazos que debes conocer",
        covers: ["CC-14.condition.susesoAfter"],
        mustInclude: ["reclamar ante la SUSESO"],
        mustExclude: [
          "no se puede reclamar ante la SUSESO",
          "no procede reclamar ante la SUSESO",
        ],
        mutation: {
          from: "reclamar ante la SUSESO",
          to: "no se puede reclamar ante la SUSESO",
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
          "CC-14.condition.legitimation",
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
          "CC-14.condition.legitimation",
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
  {
    id: "CC-15",
    title: "Reajuste del monto del subsidio",
    scope:
      "Subsidio por incapacidad laboral de origen común; serie ininterrumpida de 12 meses o más.",
    components: [
      {
        id: "CC-15.rule",
        kind: "rule",
        statement:
          "El monto del subsidio se reajusta cada vez que cumple 12 meses de duración ininterrumpida, cualquiera que sea el diagnóstico de las licencias que lo originen; el reajuste equivale al 100% de la variación del IPC entre el último día del mes anteprecedente al inicio del subsidio o del último mes considerado en el reajuste anterior y el último día del mes anteprecedente a aquel en que comience a devengarse el reajuste.",
        sourceRefs: [
          REF.dfl44Art18,
          REF.dfl44Art18History,
          REF.compendioL3T1_5,
        ],
        effectiveFrom: "1994-11-14",
        validityStatus: "proven",
        instrumentDate: "1994-11-14",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Art. 18 del D.F.L. 44, texto modificado por Ley 19.350 (D.O. 14-11-1994).",
      },
      {
        id: "CC-15.condition.continuity",
        kind: "condition",
        statement:
          "La serie debe durar 12 meses ininterrumpidos; puede comprender licencias por distintos diagnósticos.",
        sourceRefs: [REF.dfl44Art18, REF.dfl44Art18History],
        effectiveFrom: "1994-11-14",
        validityStatus: "proven",
        instrumentDate: "1994-11-14",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Art. 18 del D.F.L. 44, texto modificado por Ley 19.350 (D.O. 14-11-1994).",
      },
      {
        id: "CC-15.condition.ipc",
        kind: "condition",
        statement:
          "Se aplica la variación del IPC; si la variación es negativa, el subsidio ya reajustado no se reduce.",
        sourceRefs: [
          REF.dfl44Art18,
          REF.dfl44Art18History,
          REF.compendioL3T1_5,
        ],
        effectiveFrom: "1994-11-14",
        validityStatus: "proven",
        instrumentDate: "1994-11-14",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Art. 18 del D.F.L. 44, texto modificado por Ley 19.350 (D.O. 14-11-1994).",
      },
      {
        id: "CC-15.exception.negative",
        kind: "exception",
        statement:
          "Los subsidios que duren 12 o más meses ininterrumpidos no pueden sufrir un reajuste negativo.",
        sourceRefs: [
          REF.dfl44Art18,
          REF.dfl44Art18History,
          REF.compendioL3T1_5,
        ],
        effectiveFrom: "1994-11-14",
        validityStatus: "proven",
        instrumentDate: "1994-11-14",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Art. 18 del D.F.L. 44, texto modificado por Ley 19.350 (D.O. 14-11-1994).",
      },
      {
        id: "CC-15.start",
        kind: "startEvent",
        statement: "Cada cumplimiento de 12 meses de duración ininterrumpida.",
        sourceRefs: [REF.dfl44Art18, REF.dfl44Art18History],
        effectiveFrom: "1994-11-14",
        validityStatus: "proven",
        instrumentDate: "1994-11-14",
        effectiveFromPrecision: "date",
        effectiveFromNote:
          "Art. 18 del D.F.L. 44, texto modificado por Ley 19.350 (D.O. 14-11-1994).",
      },
    ],
    relations: [
      {
        id: "CC-15.rel.subsidy",
        from: "CC-15.rule",
        to: "CC-03.rule",
        type: "appliesTo",
        statement:
          "El reajuste se aplica al monto del subsidio calculado conforme a CC-03 y no altera la base de la primera licencia.",
        sourceRefs: [REF.dfl44Art18, REF.dfl44Art18History, REF.dictamen131921],
      },
    ],
    surfaces: ["article", "matrix"],
    assertions: [
      {
        id: "CC-15.article.reajuste",
        surface: "article",
        selector: "Cuánto es el subsidio: cómo se calcula",
        covers: [
          "CC-15.rule",
          "CC-15.condition.continuity",
          "CC-15.condition.ipc",
          "CC-15.exception.negative",
          "CC-15.start",
        ],
        mustInclude: [
          "12 meses",
          "reajuste",
          "IPC",
          "no pueden sufrir un reajuste negativo",
        ],
        mutation: {
          from: "no pueden sufrir un reajuste negativo",
          to: "pueden sufrir un reajuste negativo",
        },
      },
      {
        id: "CC-15.matrix.row",
        surface: "matrix",
        selector: "row",
        covers: [
          "CC-15.rule",
          "CC-15.condition.continuity",
          "CC-15.condition.ipc",
          "CC-15.exception.negative",
          "CC-15.start",
        ],
        mustInclude: [
          "12 meses",
          "IPC",
          "no pueden sufrir un reajuste negativo",
        ],
        mutation: {
          from: "no pueden sufrir un reajuste negativo",
          to: "pueden sufrir un reajuste negativo",
        },
      },
    ],
  },
];
