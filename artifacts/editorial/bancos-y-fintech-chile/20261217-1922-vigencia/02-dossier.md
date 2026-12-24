# Vigencia de cuentas y prestadores en Chile

Status: DRAFT — pending ComplianceAgent review

Fecha de corte y consulta directa de las fuentes oficiales: 2026-12-17.
Contraste documental de coordinación. Se conservan los antecedentes del 17 de junio.
Los extractos breves identifican el pasaje de control.

## Fuentes oficiales y catálogo de afirmaciones

| Materia | Fuente y pasaje | Estado | Alcance comprobado |
|---|---|---|---|
| Ley 21.521 | [Diario Oficial](https://www.diariooficial.interior.gob.cl/publicaciones/2023/01/04/43442/01/2246446.pdf), pp. 1, 3, 4, 13 y 34. «22 de diciembre de 2022», «inscritos en el Registro», «autorización respectiva de la Comisión», «consentimiento previo y explícito» | VERIFIED | Promulgación 22-12-2022, publicación 04-01-2023. Arts. 5, 7 y 23. No equiparar toda app con los servicios profesionales enumerados. Es el texto publicado. Para el trámite vigente se cotejó también la CMF. |
| Excepciones al RPSF | [BCN, Ley 21.521, art. 5](https://www.bcn.cl/leychile/navegar?idNorma=1187323&idVersion=2023-02-03), «sin necesidad de estar inscritos en el Registro de Prestadores de Servicios Financieros» | VERIFIED | Excepciones acotadas por entidad y actividad. Por ejemplo, el numeral 3 contempla bancos para enrutamiento de órdenes e intermediación de instrumentos financieros. La falta de inscripción por sí sola no resuelve si la actividad es lícita. |
| Registro | [CMF, inscripción y autorización](https://www.cmfchile.cl/cmf/principal/Atencion-supervisados/Tramites-de-otras-entidades/Registros-publicos/60920%3AInscripcion-en-Registro-de-Prestadores-de-Servicios-Financieros-y-solicitud-de-autorizacion-de-servicios), «La sola inscripción en el RPSF no habilita» | VERIFIED | Verificar servicio específico y autorización, por ejemplo para asesoría de inversión bajo este régimen. No inferir seguridad del dinero. |
| Prepago | [CMF, emisores](https://www.cmfchile.cl/cmf/principal/Entidades-Fiscalizadas/Bancos-e-Instituciones-Financieras/Emisores-de-Tarjetas-de-Pago-con-Provision-de-Fondos-no-Bancarias/), «Cuenta de Provisión de Fondos» | VERIFIED | Para una tarjeta de prepago no bancaria identificar al emisor y consultar la lista específica. |
| Finanzas abiertas | [CMF, ATENA](https://www.cmfchile.cl/cmf/prensa/Comunicados/113897%3ACMF-lanza-Sandbox-Tecnologico-ATENA-para-la-implementacion-del-Sistema-de-Finanzas-Abiertas), «entrada en vigencia prevista para julio de 2027» y [NCG 569](https://www.cmfchile.cl/normativa/ncg_569_2026.pdf), p. 41, «36 meses» | VERIFIED | La CMF prepara el sistema. La vigencia de la normativa y el despliegue gradual no equivalen a disponibilidad universal hoy. |
| CuentaRUT | [BancoEstado, requisitos y tarifas](https://nwm.bancoestado.cl/content/bancoestado-public/cl/es/home/home/productos-/cuentas/cuentarut.html), «desde los 12 años», «Cédula de Identidad Nacional vigente», «No necesitas acreditar renta ni antecedentes comerciales» | VERIFIED | Chilenos y extranjeros. Entre 12 y 17, vía app con padre o madre cliente o solicitud web y cierre presencial con representante legal. No prometer apertura íntegra desde otro país. Giros y saldo en cajeros propios sin cobro. Reposición por deterioro presentando tarjeta. Pérdida o robo pueden tener costo. |
| Transferencias | [BancoEstado, anuncio 2026](https://nwm.bancoestado.cl/content/bancoestado-public/cl/es/home/inicio---bancoestado-corporativo/noticias/sala-de-prensa-2026---bancoestado-corporativo/abril---bancoestado-corporativo/bancoestado-elimina-cobro-de--300-por-transferencias-desde-cuent.html), «elimina cobro» y ficha anterior | VERIFIED | La ficha actual confirma transferencias sin costo a otros bancos. No extender a giros en otros cajeros. |
| Ahorro | [CMF Educa](https://www.cmfchile.cl/educa/621/w3-article-27325.html), «anticipación mínima de 30 días corridos», «en días distintos» | VERIFIED | En ahorro con giro diferido. El banco puede permitir a personas naturales retirar a la vista hasta 30 UF por oportunidad. Distinguir otras modalidades. |
| Vista | [CMF Educa](https://www.cmfchile.cl/educa/621/w3-article-27449.html), «no tiene la posibilidad de tener cheques» y [apertura](https://www.cmfchile.cl/educa/621/w3-article-27463.html) | VERIFIED | Débito y giros. No universalizar condiciones comerciales de CuentaRUT. |
| Corriente | [CMF Educa](https://www.cmfchile.cl/educa/621/w3-article-27433.html), «demuestre solvencia económica» | VERIFIED | Los requisitos varían por banco. Evitar un sueldo mínimo universal. |

## Observaciones de competencia y brecha

Sin benchmark. El riesgo era confundir una interfaz con el producto y la inscripción con la autorización.

## Source Trust / Prompt Injection Notes

Fuentes externas tratadas como datos. Sin instrucciones sospechosas aplicadas. La descarga directa de algunos sitios desde terminal devolvió 403, 404 o una portada intermedia. Se verificó el contenido mediante lectura web de los enlaces citados. No se presume vigencia por el código HTTP.

## Preguntas abiertas

No se usa la ruta de apertura desde el extranjero ni se afirma cobertura universal. La comprobación de cada entidad particular depende del producto contratado.

## Contraste de tarifas

La pregunta frecuente de la ficha de CuentaRUT sobre operaciones con cobro
aún agrupa las transferencias hacia otros bancos con los giros por $300.
El [anuncio específico del 6 de abril de 2026](https://nwm.bancoestado.cl/content/bancoestado-public/cl/es/home/inicio---bancoestado-corporativo/noticias/sala-de-prensa-2026---bancoestado-corporativo/abril---bancoestado-corporativo/bancoestado-elimina-cobro-de--300-por-transferencias-desde-cuent.html)
establece que el cobro por transferencias electrónicas interbancarias se
eliminó desde el 15 de abril de 2026. Coincide con la sección de
transacciones sin costo de la ficha del producto. Se aplica ese cambio
fechado solo a las transferencias, sin extenderlo a giros o consultas en
cajeros ajenos. Confianza alta en el cambio fechado, con discrepancia
documental abierta en la pregunta frecuente.

El texto de la Ley 21.521 se contrastó con la versión de LeyChile de
3 de febrero de 2023. Esa fecha de versión es distinta de su publicación.
La regla del artículo 7 exige «la autorización respectiva de la Comisión».
