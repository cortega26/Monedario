import { LICENCIA_MEDICA_TEXT as LM } from "@/domain/editorial/licenciaMedicaClaims";
import type { WizardConfig } from "@/domain/wizard/WizardConfig";

const capitalize = (text: string): string =>
  text.charAt(0).toUpperCase() + text.slice(1);

export const LICENCIA_MEDICA_WIZARD_CONFIG: WizardConfig = {
  id: "licencia-medica-dia-pago",
  firstStep: "duracion",
  steps: {
    duracion: {
      id: "duracion",
      pregunta: "¿Cuántos días dura tu licencia autorizada?",
      opciones: [
        {
          label: "1 a 10 días (menos de 11 días)",
          next: "continuacion-corta",
        },
        {
          label: "11 días o más",
          next: "sector-largo",
        },
      ],
    },
    "continuacion-corta": {
      id: "continuacion-corta",
      pregunta:
        "¿Es una continuación de una licencia anterior (mismo cuadro clínico, sin intervalo)?",
      opciones: [
        {
          label: "Sí, continúa una licencia anterior del mismo cuadro clínico",
          next: "sector-corta-continuacion",
        },
        {
          label: "No, es una licencia nueva",
          next: "sector-corta-nueva",
        },
      ],
    },
    "sector-corta-nueva": {
      id: "sector-corta-nueva",
      pregunta: "¿Eres trabajador dependiente privado o del sector público?",
      opciones: [
        {
          label: "Dependiente privado (Fonasa o Isapre)",
          resultado: {
            resultKey: "licencia-corta-privado-dia-4",
            titulo: "Pagan desde el día 4",
            descripcion: `Para licencias de 1 a 10 días en el sector privado, el subsidio se paga desde el día 4. Los días 1, 2 y 3 no generan subsidio. ${LM.formula.regla} ${LM.formula.neta} ${LM.formula.busqueda} ${LM.formula.parciales} ${LM.formula.ocasionales} ${LM.formula.exclusionCesantia} ${LM.formula.afcNoBase}`,
            pasos: [
              "Verifica que tu empleador ingresó la licencia al sistema.",
              "Espera la resolución de tu COMPIN o Isapre.",
              `Si rechazan o reducen la licencia: en Fonasa, la ${LM.fonasa.reposicion}. En Isapre, el ${LM.isapre.reclamo}; si la COMPIN mantiene el rechazo o la reducción, la ${LM.isapre.reposicion}.`,
              "Si reducen los días, el pago aplica sobre los días autorizados.",
            ],
            links: [
              {
                label: "SUSESO: información sobre licencias médicas",
                href: "https://www.suseso.gob.cl/606/w3-article-19938.html",
              },
              {
                label: "ChileAtiende: licencia médica",
                href: "https://www.chileatiende.gob.cl/fichas/53052",
              },
            ],
            nota: "Esta información es educativa. Para situaciones específicas, consulta directamente con SUSESO o la COMPIN de tu región.",
          },
        },
        {
          label: "Funcionario público o estatuto especial",
          resultado: {
            resultKey: "licencia-publico-remuneracion",
            titulo: "En el sector público se mantiene remuneración",
            descripcion:
              "Los funcionarios públicos con estatuto propio generalmente mantienen su remuneración íntegra durante la licencia médica. No aplica la regla de subsidio con días de espera del sector privado. Consulta las normas de tu institución.",
            pasos: [
              "Entrega la licencia a tu empleador dentro de 3 días hábiles, contados desde el día hábil siguiente al inicio del reposo, si es en papel.",
              "El departamento de RRHH tramitará la licencia.",
              "Verifica que el trámite fue ingresado al sistema.",
            ],
            links: [
              {
                label: "ChileAtiende: licencia médica",
                href: "https://www.chileatiende.gob.cl/fichas/53052",
              },
            ],
            nota: "Esta información es educativa. Cada institución puede tener normas específicas.",
          },
        },
      ],
    },
    "sector-corta-continuacion": {
      id: "sector-corta-continuacion",
      pregunta: "¿Eres trabajador dependiente privado o del sector público?",
      opciones: [
        {
          label: "Dependiente privado (Fonasa o Isapre)",
          resultado: {
            resultKey: "licencia-continuacion-posible-dia-1",
            titulo:
              "Si la suma total supera 10 días, puede aplicar desde el día 1",
            descripcion: `${LM.carencia.continuidad} ${LM.carencia.diagnostico}`,
            pasos: [
              "Verifica que ambas licencias corresponden al mismo cuadro clínico (puede haber diagnósticos distintos).",
              "Confirma con tu COMPIN o Isapre la suma de días y la regla de pago aplicada.",
              `Si hay discrepancia en el cálculo y te paga la COMPIN o una Caja de Compensación, reclama ante la SUSESO solo cuando se hayan agotado las instancias de reclamo ante la COMPIN y resuelto todas las reposiciones presentadas. Si te paga la Isapre y rechazan o reducen la licencia, el ${LM.isapre.reclamo}; si la COMPIN mantiene el rechazo o la reducción, la ${LM.isapre.reposicion}.`,
            ],
            links: [
              {
                label: "SUSESO: apelaciones de licencias",
                href: "https://www.suseso.gob.cl/606/w3-article-19938.html",
              },
              {
                label: "ChileAtiende: licencia médica",
                href: "https://www.chileatiende.gob.cl/fichas/53052",
              },
            ],
            nota: "Esta información es educativa. La regla de continuidad tiene matices; consulta tu caso directamente con SUSESO.",
          },
        },
        {
          label: "Funcionario público o estatuto especial",
          resultado: {
            resultKey: "licencia-publico-remuneracion",
            titulo: "En el sector público se mantiene remuneración",
            descripcion:
              "Los funcionarios públicos con estatuto propio generalmente mantienen su remuneración íntegra durante la licencia médica. Consulta las normas de tu institución.",
            pasos: [
              "Informa a tu empleador dentro del plazo exigido.",
              "Tu departamento de RRHH tramitará la continuación.",
            ],
            links: [
              {
                label: "ChileAtiende: licencia médica",
                href: "https://www.chileatiende.gob.cl/fichas/53052",
              },
            ],
            nota: "Esta información es educativa.",
          },
        },
      ],
    },
    "sector-largo": {
      id: "sector-largo",
      pregunta: "¿Eres trabajador dependiente privado o del sector público?",
      opciones: [
        {
          label: "Dependiente privado (Fonasa o Isapre)",
          next: "rechazada-largo",
        },
        {
          label: "Funcionario público o estatuto especial",
          resultado: {
            resultKey: "licencia-publico-remuneracion",
            titulo: "En el sector público se mantiene remuneración",
            descripcion:
              "Los funcionarios públicos con estatuto propio generalmente mantienen su remuneración íntegra durante la licencia médica. No aplica la regla de subsidio del sector privado.",
            pasos: [
              "Informa a tu empleador dentro del plazo exigido.",
              "Tu departamento de RRHH tramitará la licencia.",
            ],
            links: [
              {
                label: "ChileAtiende: licencia médica",
                href: "https://www.chileatiende.gob.cl/fichas/53052",
              },
            ],
            nota: "Esta información es educativa.",
          },
        },
      ],
    },
    "rechazada-largo": {
      id: "rechazada-largo",
      pregunta: "¿La licencia fue aprobada o hay algún problema?",
      opciones: [
        {
          label: "Fue aprobada sin problemas",
          resultado: {
            resultKey: "licencia-larga-privado-dia-1",
            titulo: "Pagan desde el día 1",
            descripcion: `Para licencias de 11 días o más en el sector privado, el subsidio se paga desde el primer día de la licencia. ${LM.formula.regla} ${LM.formula.neta} ${LM.formula.busqueda} ${LM.formula.parciales} ${LM.formula.ocasionales} ${LM.formula.exclusionCesantia} ${LM.formula.afcNoBase} Si esta licencia continúa una licencia anterior de 10 días o menos por el mismo cuadro clínico, sin solución de continuidad, y la suma supera los 10 días, corresponde reliquidar la primera y pagar desde el día 1.`,
            pasos: [
              "Verifica que tu empleador ingresó la licencia al sistema.",
              "El pago lo gestiona tu COMPIN (si es Fonasa) o tu Isapre.",
              "El subsidio se paga al menos con la misma periodicidad que tu remuneración y nunca con un intervalo superior a un mes.",
            ],
            links: [
              {
                label: "SUSESO: información sobre licencias médicas",
                href: "https://www.suseso.gob.cl/606/w3-article-19938.html",
              },
            ],
            nota: "Esta información es educativa.",
          },
        },
        {
          label: "La rechazaron o redujeron días",
          resultado: {
            resultKey: "licencia-apelar",
            titulo:
              "Plazos para reclamar: Fonasa 5 días hábiles; Isapre 15 y luego 5 días hábiles",
            descripcion: `Si tu licencia fue rechazada o reducida: en Fonasa, la ${LM.fonasa.reposicion}. En Isapre, el ${LM.isapre.reclamo}; si la COMPIN mantiene total o parcialmente el rechazo o la reducción, la ${LM.isapre.reposicion}. ${capitalize(LM.isapre.legitimacion)}. La COMPIN debe resolver la reposición dentro de ${LM.isapre.resolucion}. ${LM.suseso.agotamiento} ${LM.suseso.todas} ${LM.suseso.plazo} ${LM.suseso.excepciones}`,
            pasos: [
              "Pide la resolución de rechazo o reducción por escrito.",
              "Reúne los antecedentes médicos: historial, exámenes, informe del médico.",
              `Fonasa: la ${LM.fonasa.reposicion}. Isapre: el ${LM.isapre.reclamo}; si la COMPIN mantiene el rechazo o la reducción, la ${LM.isapre.reposicion}.`,
              `La COMPIN debe resolver la reposición dentro de ${LM.isapre.resolucion}. Cuando haya resuelto todas las reposiciones presentadas y la decisión siga afectándote, puedes reclamar ante la SUSESO con la resolución de la reposición y un escrito fundado.`,
              `${LM.suseso.plazo} ${LM.suseso.excepciones} No dependas de las excepciones: presenta tu reclamo cuanto antes.`,
            ],
            links: [
              {
                label: "SUSESO: apelaciones de licencias",
                href: "https://www.suseso.gob.cl/606/w3-article-19938.html",
              },
              {
                label: "ChileAtiende: licencia médica (Fonasa)",
                href: "https://www.chileatiende.gob.cl/fichas/53052",
              },
              {
                label: "ChileAtiende: reclamo contra una Isapre",
                href: "https://www.chileatiende.gob.cl/fichas/682",
              },
            ],
            nota: "Esta información es educativa. Para situaciones complejas, considera asistencia legal.",
          },
        },
      ],
    },
  },
};

export const FRAUDE_CARGO_NO_RECONOCIDO_WIZARD_CONFIG: WizardConfig = {
  id: "fraude-cargo-no-reconocido",
  firstStep: "tipo-producto",
  steps: {
    "tipo-producto": {
      id: "tipo-producto",
      pregunta: "¿Qué tipo de operación no reconoces?",
      opciones: [
        {
          label: "Cargo en tarjeta, compra online o suscripción no autorizada",
          next: "aviso-banco-tarjeta",
        },
        {
          label: "Transferencia electrónica no autorizada",
          next: "aviso-banco-transferencia",
        },
      ],
    },
    "aviso-banco-tarjeta": {
      id: "aviso-banco-tarjeta",
      pregunta: "¿Ya diste aviso al banco o emisor de la tarjeta?",
      opciones: [
        {
          label: "Sí, ya avisé y bloqueé la tarjeta",
          next: "tiene-folio",
        },
        {
          label: "No, todavía no he avisado",
          resultado: {
            resultKey: "fraude-avisa-banco-ahora",
            titulo: "Avisa al banco AHORA — tienes 5 días hábiles",
            descripcion:
              "La Ley 20.009 te protege si avisas dentro de 5 días hábiles desde que detectaste el cargo. Llama inmediatamente al número de emergencias de tu banco para bloquear la tarjeta y dejar constancia.",
            pasos: [
              "Llama ahora al número de emergencias de tu banco (24/7).",
              "Solicita el bloqueo de la tarjeta comprometida.",
              "Pide un número de folio o registro del aviso.",
              "Guarda captura de pantalla del cargo en tu app o cartola.",
              "Haz una denuncia en Carabineros o PDI (en línea o presencial).",
              "Presenta el reclamo formal al banco con el folio del aviso y la denuncia.",
            ],
            links: [
              {
                label: "Ley 20.009 — texto oficial (BCN)",
                href: "https://www.bcn.cl/leychile/navegar?idNorma=236736",
              },
              {
                label: "CMF: guía de protección al consumidor financiero",
                href: "https://www.cmfchile.cl/portal/principal/613/w3-article-27264.html",
              },
              {
                label: "PDI: denuncia en línea",
                href: "https://www.pdichile.cl/",
              },
            ],
            nota: "Esta información es educativa. Monedario no entrega asesoría legal. Para situaciones complejas consulta a un abogado o a SERNAC.",
          },
        },
      ],
    },
    "aviso-banco-transferencia": {
      id: "aviso-banco-transferencia",
      pregunta: "¿Ya contactaste a tu banco para reportar la transferencia?",
      opciones: [
        {
          label: "Sí, ya reporté la transferencia no autorizada",
          next: "tiene-folio",
        },
        {
          label: "No, no he contactado al banco todavía",
          resultado: {
            resultKey: "fraude-contacta-banco-inmediato",
            titulo: "Contacta al banco DE INMEDIATO",
            descripcion:
              "En transferencias no autorizadas el tiempo es crítico. Algunos bancos pueden solicitar bloqueo o recuperación si actúas dentro de pocas horas. Llama ahora.",
            pasos: [
              "Llama al número de emergencias de tu banco (24/7) ahora.",
              "Informa que hubo una transferencia no autorizada e indica el monto.",
              "Solicita bloqueo preventivo de tu cuenta si es necesario.",
              "Pide número de folio del reporte.",
              "Haz denuncia en PDI o Carabineros.",
              "Presenta reclamo formal ante el banco con los antecedentes.",
            ],
            links: [
              {
                label: "CMF: canales de reclamo",
                href: "https://www.cmfchile.cl/portal/principal/613/w3-article-27264.html",
              },
              {
                label: "SERNAC: reclamo financiero",
                href: "https://www.sernac.cl/portal/604/w3-propertyvalue-24390.html",
              },
            ],
            nota: "Esta información es educativa. Monedario no entrega asesoría legal.",
          },
        },
      ],
    },
    "tiene-folio": {
      id: "tiene-folio",
      pregunta: "¿Tienes el número de folio o registro del aviso al banco?",
      opciones: [
        {
          label: "Sí, tengo el folio del reclamo",
          next: "estado-devolucion",
        },
        {
          label: "No, no me dieron folio",
          resultado: {
            resultKey: "fraude-solicita-folio",
            titulo: "Solicita el folio por escrito",
            descripcion:
              "El banco está obligado a darte un registro de tu reclamo. Si no lo tienes, vuelve a llamar o escribe por los canales escritos (correo, sucursal) y solicita el comprobante explícitamente.",
            pasos: [
              "Contacta nuevamente al banco por escrito (email o chat oficial).",
              "Solicita el 'número de folio', 'número de caso' o 'comprobante de reclamo'.",
              "Guarda el correo o captura del chat como respaldo.",
              "Si el banco no responde en 48 horas, presenta queja ante CMF.",
            ],
            links: [
              {
                label: "CMF: formulario de denuncia",
                href: "https://www.cmfchile.cl/educa/621/w3-channel.html",
              },
            ],
            nota: "Esta información es educativa. Monedario no entrega asesoría legal.",
          },
        },
      ],
    },
    "estado-devolucion": {
      id: "estado-devolucion",
      pregunta: "¿El banco ya respondió tu reclamo?",
      opciones: [
        {
          label: "El banco aceptó devolver el dinero",
          resultado: {
            resultKey: "fraude-monitorea-deposito",
            titulo: "Bien — monitorea que el depósito se concrete",
            descripcion:
              "El banco tiene plazo para devolver. Revisa los plazos que te indicaron y guarda el comprobante de aceptación.",
            pasos: [
              "Verifica en tu aplicación el depósito en el plazo prometido.",
              "Si no llega, envía un recordatorio escrito al banco.",
              "Si supera 10 días hábiles sin depósito, presenta queja a CMF.",
            ],
            links: [
              {
                label: "CMF: seguimiento de reclamos",
                href: "https://www.cmfchile.cl/educa/621/w3-channel.html",
              },
            ],
            nota: "Esta información es educativa. Monedario no entrega asesoría legal.",
          },
        },
        {
          label: "El banco rechazó mi reclamo",
          resultado: {
            resultKey: "fraude-escala-cmf-sernac",
            titulo: "Puedes escalar a CMF y SERNAC",
            descripcion:
              "Si el banco rechaza tu reclamo y no estás de acuerdo, tienes derecho a escalar. La CMF supervisa a bancos e instituciones financieras. SERNAC puede intermediar en servicios financieros.",
            pasos: [
              "Pide al banco la respuesta del rechazo por escrito.",
              "Reúne: folio del reclamo, respuesta del banco, denuncia policial, capturas del cargo.",
              "Presenta reclamo ante CMF (formulario en línea en cmfchile.cl).",
              "También puedes presentar reclamo ante SERNAC.",
              "Si el monto es significativo, evalúa consultar un abogado.",
            ],
            links: [
              {
                label: "CMF: formulario de reclamo",
                href: "https://www.cmfchile.cl/educa/621/w3-channel.html",
              },
              {
                label: "SERNAC: reclamo financiero",
                href: "https://www.sernac.cl/portal/604/w3-propertyvalue-24390.html",
              },
            ],
            nota: "Esta información es educativa y no reemplaza asesoría legal. Para situaciones de alto monto, considera consultar a un abogado especializado en derecho del consumidor.",
          },
        },
        {
          label: "El banco todavía no responde",
          resultado: {
            resultKey: "fraude-seguimiento-plazo-legal",
            titulo: "Haz seguimiento y exige respuesta dentro del plazo legal",
            descripcion:
              "El banco tiene 20 días hábiles para responder un reclamo formal bajo la Ley 20.009. Si no responde, puedes escalar directamente a CMF.",
            pasos: [
              "Verifica cuántos días hábiles han pasado desde tu reclamo.",
              "Envía un recordatorio escrito al banco solicitando respuesta.",
              "Si superan 20 días hábiles sin respuesta, presenta queja a CMF.",
              "Guarda todos los registros de comunicación.",
            ],
            links: [
              {
                label: "CMF: formulario de reclamo",
                href: "https://www.cmfchile.cl/educa/621/w3-channel.html",
              },
            ],
            nota: "Esta información es educativa. Monedario no entrega asesoría legal.",
          },
        },
      ],
    },
  },
};
