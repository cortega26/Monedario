/**
 * Fuente única de las afirmaciones normativas de la guía de licencia médica.
 *
 * Motivación: la re-auditoría de Codex (informe 15, P1–P7) encontró la misma
 * regla replicada con variantes en artículo, `articleLead`, FAQ, asistente y
 * registro de correcciones. El patrón es el mismo del ADR
 * `ADR-20261027-payroll-rules-single-source`: la unidad de conocimiento es la
 * regla (valor + condición + excepción + evento de inicio), no el número.
 *
 * El artículo y el registro son prosa/JSON históricos y no se templatizan; se
 * validan contra este registro en
 * `tests/static-analysis/licencia-medica-claims-guard.test.ts`. El asistente
 * importa `LICENCIA_MEDICA_TEXT` directamente.
 *
 * Vigencia: cada afirmación se verificó contra la fuente primaria el
 * 2026-12-10. `vigenteDesde` es la fecha de la norma o de la instrucción que
 * la contiene; no se inventa historia anterior.
 */

export type LicenciaMedicaSurface = "A" | "L" | "W" | "R" | "D" | "T";

export interface LicenciaMedicaDeadline {
  readonly id: string;
  readonly cantidad: number;
  readonly unidad: "días hábiles" | "días corridos" | "meses corridos";
  /** Incluye el artículo: p. ej. "la recepción del pronunciamiento...". */
  readonly inicio: string;
}

export interface LicenciaMedicaSourceRef {
  readonly file: string;
  readonly quote: string;
}

export interface LicenciaMedicaClaim {
  readonly id: `CC-${string}`;
  readonly regla: string;
  readonly ambito: string;
  readonly condiciones: readonly string[];
  readonly excepciones: readonly string[];
  readonly plazos: readonly LicenciaMedicaDeadline[];
  readonly fuente: string;
  readonly sourceRefs: readonly LicenciaMedicaSourceRef[];
  readonly superficies: readonly LicenciaMedicaSurface[];
}

const R6 =
  "docs/editorial/audits/licencia-medica-20261209/evidence/remediation6/sources";
const R7 =
  "docs/editorial/audits/licencia-medica-20261209/evidence/remediation7/sources";

export const LICENCIA_MEDICA_SCOPE = {
  incluido:
    "subsidio por incapacidad laboral de origen común, tanto para trabajadores dependientes como para independientes",
  excluido:
    "licencias de protección a la maternidad, accidentes del trabajo y enfermedades profesionales, y funcionarios públicos con estatuto propio",
} as const;

export const LICENCIA_MEDICA_FACTS = {
  carencia: {
    umbralDias: 10,
    pagoDesdeDiaLicenciaLarga: 1,
    pagoDesdeDiaLicenciaCorta: 4,
  },
  formula: {
    meses: 3,
    mesesTexto: "tres",
    divisor: 30,
    busquedaMaximaMeses: 6,
  },
  afc: {
    tasaTexto: "0,6",
    topeLegalUF: 90,
    topeVigenteUF: 135.2,
    topeVigenteTexto: "135,2",
    topeVigenteDesde: "febrero de 2026",
    aniosExclusion: 11,
  },
  ejemplo: {
    sueldos: [800_000, 850_000, 900_000],
    descuento: 0.1746,
    netos: [660_320, 701_590, 742_860],
    promedio: 701_590,
    diario: 23_386,
    afcDiario: 180,
  },
} as const;

export const LICENCIA_MEDICA_DEADLINES = {
  fonasaReposicion: {
    id: "fonasa.reposicion",
    cantidad: 5,
    unidad: "días hábiles",
    inicio: "la notificación de la resolución de la COMPIN",
  },
  isapreReclamo: {
    id: "isapre.reclamo",
    cantidad: 15,
    unidad: "días hábiles",
    inicio: "la recepción del pronunciamiento de la Isapre",
  },
  isapreReposicion: {
    id: "isapre.reposicion",
    cantidad: 5,
    unidad: "días hábiles",
    inicio: "la notificación de la resolución de la COMPIN",
  },
  isapreResolucion: {
    id: "isapre.resolucion",
    cantidad: 30,
    unidad: "días hábiles",
    inicio: "la presentación de la reposición",
  },
  susesoReclamo: {
    id: "suseso.reclamo",
    cantidad: 6,
    unidad: "meses corridos",
    inicio: "el término de cada licencia",
  },
  cobro: {
    id: "cobro.prescripcion",
    cantidad: 6,
    unidad: "meses corridos",
    inicio: "el término de la respectiva licencia",
  },
} as const satisfies Record<string, LicenciaMedicaDeadline>;

export const renderDeadline = (deadline: LicenciaMedicaDeadline): string =>
  `${deadline.cantidad} ${deadline.unidad} desde ${deadline.inicio}`;

export const LICENCIA_MEDICA_TEXT = {
  scope: {
    instruccion:
      "Esta guía trata el subsidio por licencias médicas de origen común, tanto para trabajadores dependientes como para independientes. Las licencias de protección a la maternidad, los accidentes del trabajo y las enfermedades profesionales, y el sector público tienen reglas propias y quedan fuera de este análisis.",
  },
  carencia: {
    regla: `Si la licencia autorizada dura ${LICENCIA_MEDICA_FACTS.carencia.umbralDias} días o menos, el subsidio se paga desde el día ${LICENCIA_MEDICA_FACTS.carencia.pagoDesdeDiaLicenciaCorta}; si dura más de ${LICENCIA_MEDICA_FACTS.carencia.umbralDias} días, se paga desde el día ${LICENCIA_MEDICA_FACTS.carencia.pagoDesdeDiaLicenciaLarga}.`,
    continuidad: `Las licencias continuas, sin solución de continuidad y por el mismo cuadro clínico, suman sus días para aplicar la carencia. Si el total supera los ${LICENCIA_MEDICA_FACTS.carencia.umbralDias} días, corresponde reliquidar el primer subsidio si se pagó con carencia y pagarlo desde el día ${LICENCIA_MEDICA_FACTS.carencia.pagoDesdeDiaLicenciaLarga}.`,
    diagnostico:
      "Un diagnóstico distinto puede corresponder al mismo cuadro clínico; SUSESO puede determinar la continuidad al resolver un caso.",
  },
  formula: {
    regla: `El subsidio diario es el promedio de la remuneración mensual neta, del subsidio por incapacidad laboral o de ambos, devengados en los ${LICENCIA_MEDICA_FACTS.formula.mesesTexto} meses calendario más próximos al mes de inicio de la licencia, dividido por ${LICENCIA_MEDICA_FACTS.formula.divisor}.`,
    neta: "La remuneración neta es la remuneración imponible menos las cotizaciones personales de pensión y salud y el impuesto.",
    busqueda: `Si faltan meses con remuneración o subsidio por incapacidad laboral, se puede buscar hasta ${LICENCIA_MEDICA_FACTS.formula.busquedaMaximaMeses} meses hacia atrás.`,
    parciales: "No se descartan los meses con ingresos parciales.",
    ocasionales:
      "No se consideran las remuneraciones ocasionales o que correspondan a períodos mayores a un mes, como gratificaciones, bonificaciones o aguinaldos.",
    exclusionCesantia:
      "El subsidio de cesantía se exceptúa de la base de cálculo.",
    afcNoBase:
      "La cotización del seguro de cesantía no se resta de la base: se descuenta después, del subsidio.",
  },
  afc: {
    regla: `La cotización personal del seguro de cesantía (${LICENCIA_MEDICA_FACTS.afc.tasaTexto}%) se descuenta del subsidio sobre la remuneración imponible para ese seguro del mes anterior al inicio de la licencia o, en su defecto, la pactada en el contrato de trabajo.`,
    periodo:
      "El descuento cubre todo el período de incapacidad, incluidos los días de carencia, si se paga al menos un día de subsidio; en licencias continuadas, el período se considera en conjunto.",
    sinSubsidio:
      "Si el reposo no genera ningún día de subsidio, no hay descuento.",
    exclusiones: `No aplica a trabajadores de casa particular ni a quienes hayan cotizado ${LICENCIA_MEDICA_FACTS.afc.aniosExclusion} años en esa relación laboral.`,
    tope: `La cotización se calcula con el tope imponible vigente para ese seguro: la ley fija ${LICENCIA_MEDICA_FACTS.afc.topeLegalUF} UF reajustables anualmente y, desde ${LICENCIA_MEDICA_FACTS.afc.topeVigenteDesde}, el tope es ${LICENCIA_MEDICA_FACTS.afc.topeVigenteTexto} UF.`,
  },
  fonasa: {
    reposicion: `reposición ante la misma COMPIN dentro de ${renderDeadline(LICENCIA_MEDICA_DEADLINES.fonasaReposicion)}`,
  },
  isapre: {
    domicilio: "domicilio fijado en el contrato de salud",
    reclamo: `reclamo ante la COMPIN correspondiente al domicilio fijado en el contrato de salud dentro de ${renderDeadline(LICENCIA_MEDICA_DEADLINES.isapreReclamo)}`,
    reposicion: `reposición ante la misma COMPIN dentro de ${renderDeadline(LICENCIA_MEDICA_DEADLINES.isapreReposicion)}`,
    resolucion: renderDeadline(LICENCIA_MEDICA_DEADLINES.isapreResolucion),
    legitimacion:
      "puede reclamar la persona trabajadora o sus cargas familiares si la Isapre rechaza o modifica la licencia; el empleador, si estima que la autorización es improcedente o excesiva",
  },
  suseso: {
    plazo: `El plazo general es de ${renderDeadline(LICENCIA_MEDICA_DEADLINES.susesoReclamo)}.`,
    agotamiento:
      "La SUSESO no es una instancia de apelación: solo admite la reclamación cuando se agotaron las instancias de reclamo ante la COMPIN y existe pronunciamiento sobre la reposición.",
    todas:
      "Si la reposición la presentaron varias partes, deben estar resueltas todas las reposiciones presentadas.",
    excepciones:
      "El cómputo no se aplica cuando existen gestiones útiles que suspenden el plazo, cuando hay caso fortuito o fuerza mayor —incluido el atraso de la COMPIN que excede su plazo para pronunciarse y te impide reclamar a tiempo—, ni respecto de licencias anteriores a una pensión de invalidez con dictamen definitivo y legalmente ejecutoriado que fueron rechazadas o reducidas.",
    calculo:
      "Si la discrepancia es de cálculo, en Fonasa reclama primero ante la entidad pagadora (COMPIN o Caja de Compensación); en Isapre, ante la COMPIN dentro de 15 días hábiles desde la notificación del cálculo erróneo. Si la respuesta es negativa, puedes reclamar ante la SUSESO una vez agotada la instancia de reposición.",
  },
  cobro: {
    plazo: `El derecho a cobrar el subsidio prescribe en ${renderDeadline(LICENCIA_MEDICA_DEADLINES.cobro)}.`,
    individual:
      "En licencias continuadas, el plazo se cuenta por separado para cada una, desde su término o desde su autorización, si esta fue posterior.",
    gestionUtil: "Una gestión útil oportuna interrumpe la prescripción.",
    fuerzaMayor:
      "El caso fortuito o la fuerza mayor acreditados impiden aplicarla.",
  },
  devolucion:
    "Si devuelven la licencia para completar datos, quien la tramitó debe completarla dentro del 2.º día hábil siguiente.",
} as const;

export const LICENCIA_MEDICA_CLAIMS = [
  {
    id: "CC-01",
    regla: LICENCIA_MEDICA_TEXT.carencia.regla,
    ambito: "Trabajadores dependientes e independientes, Fonasa o Isapre.",
    condiciones: [
      "La duración relevante es la de la licencia autorizada.",
      "Los días 1 a 3 no generan subsidio en la licencia de 10 días o menos.",
    ],
    excepciones: [
      "El sector público y los estatutos especiales tienen reglas propias.",
    ],
    plazos: [],
    fuente: "D.F.L. 44/1978 art. 14; Compendio L.III T.I §5.",
    sourceRefs: [
      {
        file: `${R7}/dfl44-art14.txt`,
        quote:
          "Los subsidios se devengarán desde el primer día de la correspondiente licencia médica, si ésta fuere superior a diez días o desde el cuarto día, si ella fuere igual o inferior a dicho plazo.",
      },
    ],
    superficies: ["A", "L", "W", "D"],
  },
  {
    id: "CC-02",
    regla: `${LICENCIA_MEDICA_TEXT.carencia.continuidad} ${LICENCIA_MEDICA_TEXT.carencia.diagnostico}`,
    ambito: "Trabajadores dependientes e independientes.",
    condiciones: [
      "Sin solución de continuidad: no puede haber un día sin licencia entre una y otra.",
      "El mismo cuadro clínico lo determina SUSESO con sus profesionales médicos al resolver un caso.",
    ],
    excepciones: [
      "Si hay un día sin licencia o se trata de cuadros clínicos distintos, la carencia se evalúa por separado.",
    ],
    plazos: [],
    fuente:
      "Compendio L.III T.I §5; Dictamen SUSESO 34891-2016 (vigencia «No alterado»); FAQ 19931.",
    sourceRefs: [
      {
        file: `${R6}/L3T1-5.txt`,
        quote:
          "En caso de licencias médicas continuas, es decir sin solución de continuidad y por el mismo cuadro clínico, deben sumarse los días de reposo prescritos en ellas para efectos de aplicar o no el período de carencia.",
      },
      {
        file: `${R6}/Dictamen-34891-2016.txt`,
        quote:
          "los diagnósticos por los cuales fueron emitidas las licencias médicas en comento, pertenecen a un mismo cuadro clínico",
      },
    ],
    superficies: ["A", "L", "W", "R", "D"],
  },
  {
    id: "CC-03",
    regla: `${LICENCIA_MEDICA_TEXT.formula.regla} ${LICENCIA_MEDICA_TEXT.formula.neta}`,
    ambito: "Trabajadores dependientes del sector privado.",
    condiciones: [
      LICENCIA_MEDICA_TEXT.formula.busqueda,
      LICENCIA_MEDICA_TEXT.formula.parciales,
      LICENCIA_MEDICA_TEXT.formula.ocasionales,
      LICENCIA_MEDICA_TEXT.formula.exclusionCesantia,
      LICENCIA_MEDICA_TEXT.formula.afcNoBase,
    ],
    excepciones: [],
    plazos: [],
    fuente: "D.F.L. 44/1978 arts. 7, 8 y 10; Compendio L.III T.I §3.2 y §7.2.",
    sourceRefs: [
      {
        file: `${R6}/L3T1-3-excerpt-3.2.txt`,
        quote:
          "Por regla general, la base de cálculo de los subsidios por incapacidad laboral considerará los datos existentes a la fecha de iniciación de la licencia médica y será una cantidad equivalente al promedio de la remuneración mensual neta, del subsidio, o de ambos, que se hayan devengado en los tres meses calendario más próximos al mes en que se inicia la licencia.",
      },
      {
        file: `${R7}/dfl44-art10.txt`,
        quote:
          "Las remuneraciones ocasionales o que correspondan a períodos de mayor extensión que un mes, tales como gratificaciones, bonificaciones o aguinaldos de Navidad o Fiestas Patrias, no se considerarán para la determinación de las bases de cálculo establecidas en los artículos anteriores.",
      },
      {
        file: `${R7}/dfl44-art8.txt`,
        quote:
          "El subsidio de cesantía se exceptúa de la base de cálculo establecida en este artículo.",
      },
    ],
    superficies: ["A", "W", "R", "D"],
  },
  {
    id: "CC-04",
    regla: `${LICENCIA_MEDICA_TEXT.afc.regla} ${LICENCIA_MEDICA_TEXT.afc.periodo}`,
    ambito:
      "Trabajadores con contrato indefinido; los de plazo fijo no pagan el 0,6%.",
    condiciones: [
      LICENCIA_MEDICA_TEXT.afc.tope,
      LICENCIA_MEDICA_TEXT.afc.sinSubsidio,
    ],
    excepciones: [LICENCIA_MEDICA_TEXT.afc.exclusiones],
    plazos: [],
    fuente:
      "Ley 19.728 arts. 5, 8 y 9; Compendio L.III T.I §7.2 y §5; Superintendencia de Pensiones, topes 2026.",
    sourceRefs: [
      {
        file: `${R7}/ley19728-arts5-10.txt`,
        quote:
          "0,6% de las remuneraciones imponibles, de cargo del trabajador con contrato de duración indefinida",
      },
      {
        file: `${R6}/L3T1-7.2.txt`,
        quote: "en su defecto a la estipulada en el contrato de trabajo",
      },
      {
        file: `${R6}/L3T1-7.2.txt`,
        quote:
          "la cotización para el seguro de cesantía respecto de la totalidad del período de incapacidad",
      },
      {
        file: `${R7}/sp-topes-2026.txt`,
        quote: "en el caso del seguro de cesantía, quedará en 135,2 UF",
      },
    ],
    superficies: ["A", "R"],
  },
  {
    id: "CC-05",
    regla: `Fonasa: ${LICENCIA_MEDICA_TEXT.fonasa.reposicion}.`,
    ambito: "Trabajadores dependientes e independientes afiliados a Fonasa.",
    condiciones: [
      "La COMPIN debe notificar por escrito el derecho a reposición.",
    ],
    excepciones: [],
    plazos: [LICENCIA_MEDICA_DEADLINES.fonasaReposicion],
    fuente: "Compendio L.II T.IV §2; Ley 19.880 arts. 25 y 59.",
    sourceRefs: [
      {
        file: `${R6}/L2T4-2.txt`,
        quote:
          "El plazo para la presentación del recurso de reposición ante la COMPIN es de 5 días contados desde la notificación de la respectiva resolución.",
      },
    ],
    superficies: ["A", "W", "R", "D"],
  },
  {
    id: "CC-06",
    regla: `Isapre: ${LICENCIA_MEDICA_TEXT.isapre.reclamo}; si la COMPIN mantiene total o parcialmente el rechazo o la reducción, ${LICENCIA_MEDICA_TEXT.isapre.reposicion}.`,
    ambito: "Trabajadores dependientes e independientes afiliados a Isapre.",
    condiciones: [
      `La COMPIN competente es la correspondiente al ${LICENCIA_MEDICA_TEXT.isapre.domicilio}.`,
      `Legitimación inicial: ${LICENCIA_MEDICA_TEXT.isapre.legitimacion}.`,
      "Procede contra el rechazo, la modificación o la reducción de la licencia.",
    ],
    excepciones: [],
    plazos: [
      LICENCIA_MEDICA_DEADLINES.isapreReclamo,
      LICENCIA_MEDICA_DEADLINES.isapreReposicion,
    ],
    fuente:
      "D.S. 3/1984 arts. 39 y 40; Compendio L.II T.IV §§2-3; Ley 19.880 arts. 25 y 59; ChileAtiende 682.",
    sourceRefs: [
      {
        file: `${R6}/DS3-art40.txt`,
        quote:
          "Es competente para conocer de estos reclamos la Compin correspondiente al domicilio que el cotizante haya fijado en el contrato. El plazo para interponer estos reclamos, será de quince días hábiles contados desde la recepción del pronunciamiento de la ISAPRE",
      },
      {
        file: `${R6}/L2T4-2.txt`,
        quote:
          "el mismo derecho tendrá el empleador respecto de las licencias médicas que hayan autorizado las ISAPRE, cuando estime que dichas licencias no han debido otorgarse o sean otorgadas por un período superior al necesario",
      },
    ],
    superficies: ["A", "W", "R", "D"],
  },
  {
    id: "CC-07",
    regla: `La COMPIN debe resolver la reposición dentro de ${LICENCIA_MEDICA_TEXT.isapre.resolucion}.`,
    ambito: "Fonasa e Isapre.",
    condiciones: ["Los plazos de días de la Ley 19.880 son hábiles (art. 25)."],
    excepciones: [],
    plazos: [LICENCIA_MEDICA_DEADLINES.isapreResolucion],
    fuente: "Compendio L.II T.IV §2; Ley 19.880 arts. 25 y 59.",
    sourceRefs: [
      {
        file: `${R6}/L2T4-2.txt`,
        quote:
          "Las COMPIN deben resolver los recursos en un plazo no superior a treinta días contados desde su presentación",
      },
      {
        file: `${R6}/l19880.txt`,
        quote:
          "Los plazos de días establecidos en esta ley son de días hábiles",
      },
    ],
    superficies: ["A", "W"],
  },
  {
    id: "CC-08",
    regla: `${LICENCIA_MEDICA_TEXT.suseso.plazo} ${LICENCIA_MEDICA_TEXT.suseso.agotamiento} ${LICENCIA_MEDICA_TEXT.suseso.todas}`,
    ambito: "Fonasa e Isapre; sector público y privado.",
    condiciones: [
      "La SUSESO no es una instancia de apelación.",
      "Debe existir pronunciamiento sobre la reposición.",
      "Si repusieron varias partes, todas las reposiciones deben estar resueltas.",
    ],
    excepciones: [],
    plazos: [LICENCIA_MEDICA_DEADLINES.susesoReclamo],
    fuente:
      "Compendio L.II T.IV §§1 y 4; Circular SUSESO 3.917/2026 (vigente desde 2026-07-21).",
    sourceRefs: [
      {
        file: `${R6}/L2T4-4.txt`,
        quote:
          "es necesario, como requisito mínimo, que se encuentren agotadas las instancias de reclamo ante la COMPIN",
      },
      {
        file: `${R6}/L2T4-4.txt`,
        quote:
          "en caso que el recurso de reposición haya sido interpuesto por más de una parte, es necesario que se encuentren resueltos todos ellos",
      },
      {
        file: `${R6}/L2T4-4.txt`,
        quote:
          "6 meses, contados desde la fecha de término de la respectiva licencia",
      },
    ],
    superficies: ["A", "W", "R", "D"],
  },
  {
    id: "CC-09",
    regla: "Excepciones al plazo de reclamo ante la SUSESO.",
    ambito: "Ídem CC-08.",
    condiciones: [LICENCIA_MEDICA_TEXT.suseso.excepciones],
    excepciones: [LICENCIA_MEDICA_TEXT.suseso.excepciones],
    plazos: [],
    fuente: "Compendio L.II T.IV §4; Circular SUSESO 3.917/2026.",
    sourceRefs: [
      {
        file: `${R6}/L2T4-4.txt`,
        quote:
          "Excepcionalmente, el cómputo del plazo de seis meses indicado en el párrafo anterior no resultará aplicable cuando existan gestiones útiles que suspendan el plazo de prescripción, así como cuando se verifique la concurrencia de circunstancias constitutivas de caso fortuito o fuerza mayor.",
      },
      {
        file: `${R6}/L2T4-4.txt`,
        quote:
          "aquellas situaciones en que el trámite de una reclamación ante la COMPIN exceda del plazo establecido para su pronunciamiento, impidiendo efectuar el reclamo ante la Superintendencia en el plazo de 6 meses",
      },
      {
        file: `${R6}/L2T4-4.txt`,
        quote:
          "licencias médicas previas a la pensión de invalidez rechazadas o reducidas",
      },
    ],
    superficies: ["A", "W", "R"],
  },
  {
    id: "CC-10",
    regla: `${LICENCIA_MEDICA_TEXT.cobro.plazo} ${LICENCIA_MEDICA_TEXT.cobro.individual}`,
    ambito:
      "Subsidio de origen común; las licencias de protección a la maternidad tienen reglas propias.",
    condiciones: [
      "La prescripción del cobro es un plazo distinto del reclamo ante la SUSESO.",
    ],
    excepciones: [
      LICENCIA_MEDICA_TEXT.cobro.gestionUtil,
      LICENCIA_MEDICA_TEXT.cobro.fuerzaMayor,
    ],
    plazos: [LICENCIA_MEDICA_DEADLINES.cobro],
    fuente:
      "D.F.L. 1/2005 (publ. 2006) art. 155 inc. 2; Compendio L.III T.I §§8 y 9; Circular 3.917.",
    sourceRefs: [
      {
        file: `${R6}/L2T4-4.txt`,
        quote:
          "el derecho a impetrar el subsidio por incapacidad laboral prescribe en seis meses desde el término de la respectiva licencia",
      },
      {
        file: `${R6}/L3T1-9.txt`,
        quote:
          "La realización de una o más gestiones útiles efectuadas por el beneficiario, dentro del lapso de los seis meses contados desde el término del reposo, tales como presentaciones ante esta Superintendencia o ante las entidades pagadoras, interrumpirán el plazo de prescripción",
      },
      {
        file: `${R7}/compendio-l3t1-8-circular.txt`,
        quote:
          "el plazo de prescripción se cuenta de manera individual desde la fecha de término de cada una de ellas o bien desde la fecha de su autorización, si ésta se efectuare posterior al término de la licencia médica",
      },
    ],
    superficies: ["A", "R"],
  },
  {
    id: "CC-11",
    regla:
      "Las tres fechas de inicio son distintas: reclamo contra la Isapre (recepción del pronunciamiento), reposición ante la COMPIN (notificación de la resolución que se impugna) y reclamación general ante la SUSESO (término de cada licencia).",
    ambito: "—",
    condiciones: [],
    excepciones: [],
    plazos: [
      LICENCIA_MEDICA_DEADLINES.isapreReclamo,
      LICENCIA_MEDICA_DEADLINES.isapreReposicion,
      LICENCIA_MEDICA_DEADLINES.susesoReclamo,
    ],
    fuente: "Ídem CC-05, CC-06 y CC-08.",
    sourceRefs: [
      {
        file: `${R6}/DS3-art40.txt`,
        quote:
          "El plazo para interponer estos reclamos, será de quince días hábiles contados desde la recepción del pronunciamiento de la ISAPRE",
      },
      {
        file: `${R6}/L2T4-4.txt`,
        quote:
          "6 meses, contados desde la fecha de término de la respectiva licencia",
      },
    ],
    superficies: ["A", "W"],
  },
  {
    id: "CC-12",
    regla: `${LICENCIA_MEDICA_TEXT.devolucion} «Pendiente de Resolución» es un estado de la COMPIN.`,
    ambito: "Trabajadores dependientes e independientes.",
    condiciones: [],
    excepciones: [],
    plazos: [
      {
        id: "devolucion",
        cantidad: 2,
        unidad: "días hábiles",
        inicio: "el día hábil siguiente al requerimiento",
      },
    ],
    fuente: "D.S. 3/1984 arts. 13, 19 y 24; Compendio L.II T.II §5.2.",
    sourceRefs: [
      {
        file: `${R7}/ds3-art19.txt`,
        quote: "para que lo complete dentro del 2° día hábil siguiente",
      },
    ],
    superficies: ["A"],
  },
  {
    id: "CC-13",
    regla: `Ejemplo: AFP Uno (10,46%) + salud 7%, sueldos $800.000/$850.000/$900.000 → netos $660.320/$701.590/$742.860 → promedio $701.590 → $23.386/día (rango por AFP $23.106–$23.386); AFC ≈ $180/día de reposo.`,
    ambito: "Ejemplo.",
    condiciones: ["Sin impuesto único con esos sueldos."],
    excepciones: [],
    plazos: [],
    fuente:
      "Recálculo independiente con Decimal (Codex y rondas 3-4); no cambia.",
    sourceRefs: [],
    superficies: ["A", "R", "T"],
  },
] as const satisfies readonly LicenciaMedicaClaim[];

// Registro canónico cerrado de la fase 1. Las superficies se proyectan desde
// `LICENCIA_MEDICA_CLOSED_CLAIMS`; la matriz y la guarda validan esa lista.
export * from "./licenciaMedicaClosedModel";
