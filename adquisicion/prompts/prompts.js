/* ══════════════════════════════════════════════════════════════════════
   LOS PROMPTS — /Salufolio/adquisicion/prompts/prompts.js

   « NE JAMAIS MÉLANGER LE CODE JAVASCRIPT AVEC LE PROMPT. » (P-H, 11/08)
   El prompt vive en su .js; esta tabla dice cuáles hay.
   La VERSIÓN de cada prompt vive en su propio fichero (SF_PROMPTS_VERSION),
   no aquí: aquí se quedaba atrasada (P-H, 13/11/2026). Un solo código,
   varios prompts — cambiar de prompt es cambiar una línea aquí.
   ══════════════════════════════════════════════════════════════════════ */
var SF_PROMPTS = window.SF_PROMPTS = {
 "_doctrina": "LOS PROMPTS VIVEN AQUÍ, FUERA DEL CÓDIGO (P-H, 11/08/2026).\n\nEl 11/08 el prompt estaba metido en el template literal de un .js: se\ncargó una versión equivocada y nadie lo vio. Si hubiera sido un .txt\naparte, habría bastado con cambiar el fichero.\n\nLos tres programas de adquisición —manual, asistida, automática— leen\nesta tabla. Cada uno toma el prompt que le conviene.",
 "version": "2026.12.15-18:22:02",
 "carpeta": "./prompts/",
 "prompts": [
  {
   "id": "extraccion",
   "fichero": "prompt-extraccion.js",
   "por_defecto": true,
   "para_modo": [
    "A"
   ],
   "nombre": {
    "es": "Extracción general",
    "fr": "Extraction générale",
    "ca": "Extracció general",
    "en": "General extraction"
   },
   "para": {
    "es": "PDF nativo, con su capa de texto. La vía de la API.",
    "fr": "PDF natif, avec sa couche de texte. La voie de l'API.",
    "ca": "PDF natiu, amb la seva capa de text.",
    "en": "Native PDF with its text layer."
   },
   "devuelve": [
    "identificacion",
    "documento",
    "mediciones",
    "medicamentos",
    "eventos",
    "antecedentes",
    "dudas",
    "incoherencias",
    "reglas_aplicadas",
    "otros",
    "hcr"
   ],
   "_cambio": "15/12/2026 (18h) : bloque hcr — la Historia Clínica Resumida copiada rúbrica por rúbrica, columnas incluidas : intervenciones_enfermeria, alertas, instrucciones_previas, informacion_reservada, alergias_medicamentosas, efectos_adversos, vacunas, problemas_activos, problemas_inactivos, otras_rubricas ; otros[] y la regla NADA SE OMITE. — 15/12/2026 (tarde) : documento.fecha_creacion y documento.fecha_actualizacion (HCR : FECHA DE CREACIÓN no fecha nada más ; FECHA DE ACTUALIZACIÓN = fecha_informe) ; etiquetas castellano/valenciano en cualquier orden ; lo repetido en cada página no es duda ; un campo impreso vacío no es duda. — 15/12/2026 : documento.firmantes[] {nombre, rol, cargo, seccion} — varios firmantes, firmante = el principal sólo si el documento lo designa ; normas de un solo límite, con palabra delante o en escalones, nunca en nota ; incoherencias[] {donde, que} y reglas_aplicadas[] aparte de dudas. — 24/11/2026 : antecedentes[] {texto, codigo, codificacion, estado, fecha, fecha_fin, categoria} — el bloque de antecedentes y las listas de problemas ya no van a eventos. — 13/11/2026 : mediciones[].valor siempre, texto, nota, normas {para, min, max, texto, rango, vigencia} ; fecha de la toma ; resultado en palabras ; medida no hecha. — 04/11/2026 : medicamentos[].principio_activo, atc, categoria. — 03/11/2026 : documento.servicio sin planta, documento.unidad, documento.firmante {nombre, rol}, medicamentos[].prescriptor (tablas de referencia del .sf).",
   "variable": "SF_PROMPT_EXTRACCION"
  },
  {
   "id": "extraccion-ocr",
   "fichero": "prompt-extraccion-ocr.js",
   "para_modo": [
    "S"
   ],
   "nombre": {
    "es": "Extracción de un escaneo (OCR)",
    "fr": "Extraction d'un scan (OCR)",
    "ca": "Extracció d'un escaneig (OCR)",
    "en": "Scan extraction (OCR)"
   },
   "para": {
    "es": "Documento escaneado, leído por OCR. El texto viene estropeado y el lector lo sabe.",
    "fr": "Document scanné, lu par OCR. Le texte arrive abîmé et le lecteur le sait.",
    "ca": "Document escanejat, llegit per OCR.",
    "en": "Scanned document read by OCR."
   },
   "devuelve": [
    "identificacion",
    "documento",
    "mediciones",
    "medicamentos",
    "eventos",
    "incertidumbres_ocr",
    "dudas"
   ],
   "_porque": "El OCR confunde letras: « 4 cigdia » por « 4 cig/día », « 71 laUmin »\npor « 71 lat/min ». Este prompt le pide que corrija lo evidente PERO QUE\nDIGA QUÉ HA CORREGIDO, con lo que leyó y lo que propone. Un número a\nmedias no se completa: un SIP con una cifra ilegible no es un SIP.\n\nNació de una prueba de P-H el 12/09: pasó un ICU escaneado a claude.ai\ny la respuesta traía « incertidumbres_ocr » sin que nadie la pidiera.\nEra mejor que nuestras « dudas »: dice lo leído, lo propuesto, y cuánto\nse fía. Eso se comprueba; una lista de frases, no.",
   "variable": "SF_PROMPT_EXTRACCION_OCR"
  }
 ],
 "_por_anadir": "Un prompt no se inventa: se prueba con documentos de verdad y se\ncorrige. Cuando uno nuevo funcione, se añade aquí con su .js al lado\n— el código no cambia.",
 "_como": "Cada prompt vive en su .js, que declara una variable con su texto.\nEl programa lo carga con <script src> — asi pasa SIN SERVIDOR, que es\nlo que necesita la adquisicion asistida.\n\nPara cambiar un prompt: se reemplaza su fichero. El codigo no cambia."
};
