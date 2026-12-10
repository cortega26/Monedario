# Verifica que cada extracto citado en 09-third-audit.md aparece literal (espacios normalizados) en la fuente descargada.
# Uso: python3 -I 06-quote-check.py <dir_sources>
import sys, re, html
d = sys.argv[1]
Q = [
 ("L4252-dfl44.txt", "Remuneración neta, para la determinación de las bases de cálculo, es la remuneración imponible con deducción de la cotización personal y de los impuestos correspondientes a dicha remuneración."),
 ("L4252-dfl44.txt", "promedio de la remuneración mensual neta, del subsidio, o de ambos, que se hayan devengado en los tres meses calendario más próximos al mes en que se inicia la licencia."),
 ("L4252-dfl44.txt", "Los subsidios se devengarán desde el primer día de la correspondiente licencia médica, si ésta fuere superior a diez días o desde el cuarto día, si ella fuere igual o inferior a dicho plazo."),
 ("L4252-dfl44.txt", "no podrá ser inferior a la trigésima parte del cincuenta por ciento del ingreso mínimo que rija para el sector privado."),
 ("L4252-dfl44.txt", "Los subsidios se pagarán, por lo menos, con la misma periodicidad que la remuneración, sin que pueda ser, en caso alguno, superior a un mes."),
 ("L4252-dfl44.txt", "tales como gratificaciones, bonificaciones o aguinaldos de Navidad o Fiestas Patrias, no se considerarán"),
 ("L4252-dfl44.txt", "se requiere un mínimo de seis meses de afiliación y de tres meses de cotización dentro de los seis meses anteriores a la fecha inicial de la licencia médica correspondiente."),
 ("L4252-dfl44.txt", "Los subsidios durarán hasta el término de la correspondiente licencia médica, aun cuando haya terminado el contrato de trabajo."),
 ("C-768477.txt", "dentro del concepto de cotización personal del trabajador se deben entender las cotizaciones de su cargo excluidas las de la Ley N°19.728, sobre seguro de cesantía."),
 ("C-768477.txt", "la cotización para este Seguro, que es de cargo del trabajador, deberá ser descontada del subsidio, retenida y enterada en la Sociedad Administradora del Seguro por la respectiva entidad pagadora de subsidios."),
 ("C-768477.txt", "corresponde descontar del subsidio a que tenga derecho el trabajador, la cotización para el seguro de cesantía respecto de la totalidad del período de incapacidad."),
 ("C-768477.txt", "en el caso de licencias médicas originalmente rechazadas que se autorizan posteriormente en un proceso de reconsideración o reclamación"),
 ("C-768477.txt", "No procederá que las entidades pagadoras de subsidios efectúen la cotización del seguro de cesantía durante los períodos de incapacidad laboral en el caso de los trabajadores contratados a plazo"),
 ("C-768467.txt", "la cotización personal corresponde a todas aquellas que son de cargo del trabajador para previsión o salud."),
 ("C-768468.txt", "pueden no ser necesariamente los inmediatamente anteriores al inicio de la licencia médica, debiendo en todo caso, ser los más próximos al inicio de ella, por lo que es posible buscar remuneraciones y/o subsidios hacia atrás, hasta por 6 meses."),
 ("C-768470.txt", "En caso de licencias médicas continuas, es decir sin solución de continuidad y por el mismo cuadro clínico, deben sumarse los días de reposo prescritos en ellas para efectos de aplicar o no el período de carencia."),
 ("C-768479.txt", "Tratándose de licencias médicas continuadas, el plazo de prescripción se cuenta de manera individual desde la fecha de término de cada una de ellas o bien desde la fecha de su autorización, si ésta se efectuare posterior al término de la licencia médica."),
 ("C-768479.txt", "el plazo de seis meses para el cobro del respectivo subsidio, debe contabilizarse desde el término del reposo de la última de las licencias médicas continuas autorizadas."),
 ("C-774964.txt", "Respecto del caso de licencias médicas continuadas, el plazo para efectuar las reclamaciones ante la Superintendencia de Seguridad Social, deberá computarse de manera individual para cada licencia médica emitida."),
 ("C-774964.txt", "es de 6 meses, contados desde la fecha de término de la respectiva licencia."),
 ("C-774964.txt", "es necesario, como requisito mínimo, que se encuentren agotadas las instancias de reclamo ante la COMPIN, es decir, debe existir un pronunciamiento de dichas entidades respecto de un recurso de reposición"),
 ("Circ3917-pdf.txt", "Con todo, el plazo de 6 meses indicado en el referido inciso segundo del artículo 155 deberá entenderse como días corridos."),
 ("C-774962.txt", "El plazo para la presentación del recurso de reposición ante la COMPIN es de 5 días contados desde la notificación de la respectiva resolución."),
 ("C-774963.txt", "En todo caso, de la resolución que dicte la COMPIN se puede apelar ante la Superintendencia de Seguridad Social."),
 ("C-768481.txt", "Por regla general, no corresponde autorizar licencias médicas a un trabajador cesante"),
 ("L184979-ley19728.txt", "deberá ser retenida y enterada en la Sociedad Administradora, por la respectiva entidad pagadora de subsidios."),
 ("L184979-ley19728.txt", "el empleador o la entidad pagadora de subsidios deducirán las cotizaciones de cargo del trabajador, de la remuneración o subsidio por incapacidad laboral transitoria"),
 ("L184979-ley19728.txt", "Un 0,6% de las remuneraciones imponibles, de cargo del trabajador con contrato de duración indefinida con,excepción de los trabajadores de casa particular."),
 ("L184979-ley19728.txt", "Estas cotizaciones deberán enterarse durante un período máximo de once años en cada relación laboral."),
 ("L184979-ley19728.txt", "correspondiente al mes anterior a aquél en que se haya iniciado la licencia médica"),
 ("L7281-ds3.txt", "dentro del plazo de dos días hábiles, en el caso de trabajadores del sector privado y tres días hábiles, respecto de trabajadores del sector público, en ambos casos, contados desde el día hábil siguiente al de la fecha de inicio del reposo médico."),
 ("L7281-ds3.txt", "directamente a la Compin o ISAPRE correspondiente, para su autorización dentro de los dos días hábiles siguientes a la fecha de inicio del reposo."),
 ("L7281-ds3.txt", "dentro de los 3 días hábiles siguientes a la fecha de recepción por el empleador."),
 ("L7281-ds3.txt", "tendrán un plazo de siete días hábiles para pronunciarse sobre las licencias, el que se contará desde la fecha en que el respectivo formulario se reciba en su oficina. Este plazo podrá ampliarse por otros siete días hábiles"),
 ("L7281-ds3.txt", "el que no podrá exceder de 60 días"),
 ("L7281-ds3.txt", "dentro del plazo fatal de tres días hábiles, contados desde la fecha de presentación y recepción conforme en sus oficinas, de la respectiva licencia."),
 ("L7281-ds3.txt", "sin que la entidad competente emita el pronunciamiento respectivo sobre la licencia, ésta se entenderá autorizada"),
 ("L7281-ds3.txt", "Es competente para conocer de estos reclamos la Compin correspondiente al domicilio que el cotizante haya fijado en el contrato."),
 ("L7281-ds3.txt", "El plazo para interponer estos reclamos, será de quince días hábiles contados desde la recepción del pronunciamiento de la ISAPRE"),
 ("L7281-ds3.txt", "habilitará a la Compin o a la ISAPRE para rechazarla."),
 ("L7281-ds3.txt", "reducir o ampliar el período de reposo solicitado"),
 ("L7281-ds3.txt", "puede o no dar derecho a percibir el subsidio o remuneración que proceda, según el caso."),
 ("C-768479.txt", "El derecho a impetrar el subsidio por incapacidad laboral prescribe en seis meses desde el término de la respectiva licencia"),  # cita literal del art. 155 inc. 2 D.F.L. 1/2005 (en el XML de leychile la frase está intercalada con notas al margen)
 ("L249177-dfl1-2005.txt", "además con las regidas por la Ley N° 16.744 y con el subsidio de cesantía, el que podrá ser solicitado cuando aquellas terminen."),
 ("L249177-dfl1-2005.txt", "a partir del día 1 de julio del año en que se pagaron las cotizaciones y hasta el día 30 de junio del año siguiente a dicho pago."),
 ("L249177-dfl1-2005.txt", "Tener doce meses de afiliación a salud anteriores al mes en el que se inicia la licencia;"),
 ("L7147-dl3500.txt", "será determinado mediante resolución de la Superintendencia de Pensiones."),
 ("S1-suseso-568.txt", "Durante los períodos de incapacidad laboral, tienen derecho a la mantención de sus remuneraciones."),
 ("S1-suseso-568.txt", "Además, debe descontar del subsidio y enterar en la Administradora de Fondos de Cesantía (AFC), la cotización para el seguro de cesantía de cargo de la persona trabajadora."),
 ("S1-suseso-568.txt", "remuneración imponible menos las cotizaciones previsionales e impuestos personales"),
 ("S1-suseso-568.txt", "Cuando una licencia es otorgada inmediatamente a continuación de otra licencia y por el mismo diagnóstico, se consideran como una sola licencia"),
 ("S1-suseso-568.txt", "no puede ser inferior a la trigésima parte del 50% del ingreso mínimo para fines no remuneracionales."),
 ("F19931.txt", "que sumen más de diez días, caso en el cual se debe reliquidar el primer subsidio y pagarlo desde el primer día de incapacidad laboral."),
 ("F19932.txt", "cuando ha sido extendida sin solución de continuidad, esto es, inmediatamente a continuación de la anterior, y por el mismo diagnóstico."),
 ("F19933.txt", "La entidad empleadora no tiene la obligación de pagar estos tres días, salvo que se haya obligado por contrato individual o colectivo del trabajo, por un convenio colectivo o fallo arbitral."),
 ("F19935.txt", "En caso de varias licencias médicas que sean continuadas, el plazo se cuenta desde el término de la última."),
 ("F19938.txt", "Se reclama ante la Superintendencia de Seguridad Social si el organismo involucrado es la COMPIN o C.C.A.F."),
 ("F19938.txt", "se debe reclamar ante la COMPIN que corresponda al domicilio señalado por la persona afiliada en el contrato de salud, dentro del plazo de 15 días hábiles"),
 ("S2-dt-95277.txt", "no dan derecho al subsidio, ni el empleador está obligado a pagar remuneración por ellos."),
 ("S3-dictamen-28803.txt", "Solo en tal evento y siempre que la suma de ellas exceda de los 10 días de descanso, procede el reconocimiento de los tres primeros días de la licencia inicial"),
 ("S4-ca-53052.txt", "El plazo para apelar es de cinco días hábiles contados desde que recibiste la resolución."),
 ("S4-ca-53052.txt", "Si tu licencia médica fue rechazada, reducida o autorizada sin derecho a subsidio, ingresa un recurso de reposición"),
 ("S4-ca-53052.txt", "no necesitas presentarla a tu empleador, ya que la recibirá automáticamente."),
 ("S5-ca-682.txt", "tienes 15 días hábiles para ingresar un reclamo, contados desde que recibiste la resolución."),
 ("SP-comisiones.txt", "Desde el 1 de octubre de 2025, AFP Uno tiene la comisión más baja, de 0,46% de la remuneración o renta imponible de la persona."),
 ("SP-comisiones.txt", "AFP Provida: 1,45%"),
]
norm = lambda s: re.sub(r"\s+", " ", html.unescape(s)).strip()
cache = {}
bad = 0
for f, q in Q:
    if f not in cache:
        cache[f] = norm(open(f"{d}/{f}", encoding="utf-8", errors="replace").read())
    ok = norm(q) in cache[f]
    bad += not ok
    print(("OK   " if ok else "FAIL ") + f + " :: " + q[:90])
print(f"\nTotal {len(Q)}; fallos {bad}")
