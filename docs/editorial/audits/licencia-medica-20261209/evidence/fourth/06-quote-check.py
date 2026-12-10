"""Verifica que cada extracto literal citado en 10-fourth-delta-audit.md exista
en el texto fuente descargado (espacios normalizados). Uso:
python3 -I 06-quote-check.py <dir sources>"""
import re, sys
S = sys.argv[1]
norm = lambda s: re.sub(r"\s+", " ", s).strip()
Q = [
 ("Circ3917-pdf.txt", "Tratándose de licencias médicas continuadas, el plazo de prescripción se cuenta de manera individual desde la fecha de término de cada una de ellas o bien desde la fecha de su autorización, si ésta se efectuare posterior al término de la licencia médica."),
 ("Circ3917-pdf.txt", "el plazo de 6 meses indicado en el referido inciso segundo del artículo 155 deberá entenderse como días corridos."),
 ("Circ3917-pdf.txt", "es de 6 meses, contados desde la fecha de término de la respectiva licencia."),
 ("Circ3917-pdf.txt", "Respecto del caso de licencias médicas continuadas, el plazo para efectuar las reclamaciones ante la Superintendencia de Seguridad Social, deberá computarse de manera individual para cada licencia médica emitida."),
 ("Circ3917-pdf.txt", "no resultará aplicable cuando existan gestiones útiles que suspendan el plazo de prescripción"),
 ("C-768479.txt", "Tratándose de licencias médicas continuadas, el plazo de prescripción se cuenta de manera individual desde la fecha de término de cada una de ellas o bien desde la fecha de su autorización, si ésta se efectuare posterior al término de la licencia médica."),
 ("C-768479.txt", "transcurridos los seis meses desde el término del respectivo reposo, precluye el derecho a cobro por parte del beneficiario."),
 ("C-768479.txt", "el plazo de seis meses para el cobro del respectivo subsidio, debe contabilizarse desde el término del reposo de la última de las licencias médicas continuas autorizadas."),
 ("C-774964.txt", "es de 6 meses, contados desde la fecha de término de la respectiva licencia."),
 ("C-774964.txt", "es necesario, como requisito mínimo, que se encuentren agotadas las instancias de reclamo ante la COMPIN"),
 ("C-774964.txt", "Informe médico del tratante legible, actualizado y con fecha."),
 ("C-774964.txt", "sólo procede el recurso de reposición adjuntando nuevos antecedentes."),
 ("F19938.txt", "El reclamo debe efectuarse antes de que transcurran 6 meses desde el término de la licencia médica"),
 ("F19938.txt", "se debe reclamar ante la COMPIN que corresponda al domicilio señalado por la persona afiliada en el contrato de salud, dentro del plazo de 15 días hábiles"),
 ("F19935.txt", "En caso de varias licencias médicas que sean continuadas, el plazo se cuenta desde el término de la última."),
 ("F19931.txt", "se debe reliquidar el primer subsidio y pagarlo desde el primer día de incapacidad laboral."),
 ("C-768470.txt", "deben sumarse los días de reposo prescritos en ellas para efectos de aplicar o no el período de carencia."),
 # El XML de leychile intercala notas al margen ("Ley N° 18.681 Art. 25, letra b)") dentro del inciso: se verifica por fragmentos
 ("L249177-dfl1-arts149-155-extracto.txt", "El derecho a impetrar el subsidio por incapacidad"),
 ("L249177-dfl1-arts149-155-extracto.txt", "laboral prescribe en seis meses desde el término de la"),
 ("Circ3917-pdf.txt", "el derecho a impetrar el subsidio por incapacidad laboral prescribe en seis meses desde el término de la respectiva licencia"),
 ("L249177-dfl1-arts149-155-extracto.txt", "con el subsidio de cesantía, el que podrá ser solicitado cuando aquellas terminen."),
 ("L4252-dfl44.txt", "Los subsidios durarán hasta el término de la correspondiente licencia médica, aun cuando haya terminado el contrato de trabajo."),
 ("L4252-dfl44.txt", "El monto diario de los subsidios no podrá ser inferior a la trigésima parte del cincuenta por ciento del ingreso mínimo que rija para el sector privado."),
 ("L4252-dfl44.txt", "Los subsidios se devengarán desde el primer día de la correspondiente licencia médica, si ésta fuere superior a diez días o desde el cuarto día, si ella fuere igual o inferior a dicho plazo."),
 ("C-768481.txt", "Los subsidios durarán hasta el término de la correspondiente licencia médica, aun cuando haya terminado el contrato de trabajo"),
 ("C-768481.txt", "cuando ésta se inicia antes de la fecha del término de sus servicios y se trata de un reposo continuo y por el mismo cuadro clínico."),
 ("L184979-ley19728-arts5-10-extracto.txt", "a) Un 0,6% de las remuneraciones imponibles, de cargo del trabajador con contrato de duración indefinida con,excepción de los trabajadores de casa particular."),
 ("L184979-ley19728-arts5-10-extracto.txt", "deberá ser retenida y enterada en la Sociedad Administradora, por la respectiva entidad pagadora de subsidios."),
 ("L184979-ley19728-arts5-10-extracto.txt", "correspondiente al mes anterior a aquél en que se haya iniciado la licencia médica"),
 ("L184979-ley19728-arts5-10-extracto.txt", "Estas cotizaciones deberán enterarse durante un período máximo de once años en cada relación laboral."),
 ("C-768477.txt", "corresponde descontar del subsidio a que tenga derecho el trabajador, la cotización para el seguro de cesantía respecto de la totalidad del período de incapacidad."),
 # la fuente trae la errata "n o procederá" (espacio interno), se cita tal cual
 ("C-768477.txt", "n o procederá que la entidad pagadora de subsidios entere la cotización para el seguro de cesantía, por cuanto no existe subsidio del cual efectuar el descuento."),
 ("C-768477.txt", "dentro del concepto de cotización personal del trabajador se deben entender las cotizaciones de su cargo excluidas las de la Ley N°19.728, sobre seguro de cesantía."),
 ("L7281-ds3.txt", "serán causal de devolución de la licencia por no cumplir ésta con los correspondientes requisitos."),
 ("L7281-ds3.txt", "se devolverá de inmediato el formulario al empleador o al trabajador independiente, para que lo complete dentro del 2° día hábil siguiente."),
 ("L7281-ds3.txt", "el plazo se prorrogará por el lapso necesario para el cumplimiento de esas diligencias, el que no podrá exceder de 60 días"),
 ("C-774939.txt", "Corresponde estampar el N°5 = Pendiente de Resolución, cuando la Unidad de Licencias Médicas o la COMPIN, según corresponda, han prorrogado el plazo"),
 ("C-774939.txt", "Las ISAPRE no pueden utilizar el N°5 Pendiente de Resolución"),
 ("S1-568.txt", "Tener seis meses de afiliación previsional anteriores al mes en que se inicia la licencia."),
 ("SP-comisiones.txt", "AFP Uno: 0,46%"),
 ("SP-comisiones.txt", "AFP Provida: 1,45%"),
]
ok = 0
for f, q in Q:
    hit = norm(q) in norm(open(f"{S}/{f}", encoding="utf-8").read())
    ok += hit
    print(f"{'OK  ' if hit else 'MISS'} {f}: {q[:90]}")
print(f"{ok}/{len(Q)} OK")
