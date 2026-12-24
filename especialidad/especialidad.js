/* ══════════════════════════════════════════════════════════════════════
   ESPECIALIDAD — su configuración (P-H, 05/11/2026)

   UN SOLO PROGRAMA, UNA TARJETA POR ESPECIALIDAD en la casa. Cada tarjeta
   tiene su pequeño fichero en esta carpeta (neumologia.js, cardiologia.js…)
   que dice qué especialidad abre ; lo que la página MUESTRA de cada una
   (sus parámetros, sus normales, sus medicamentos) vive en la tabla común
   comun/especialidades.js, bajo « ficha ». Añadir una especialidad = unas
   líneas de tabla y un fichero de tarjeta ; ningún programa nuevo.
   ══════════════════════════════════════════════════════════════════════ */
var SF_CONFIG = window.SF_CONFIG = {
  "id": "especialidad",
  "version": "2026.12.21-21:50:19",
  "programa": "especialidad.html",
  "lanzador": "../casa/casa.js",
  "icono": "🩺",
  "familia": "ver",
  "nombre": { "es": "Especialidad", "fr": "Spécialité", "ca": "Especialitat", "en": "Specialty" },
  "ayuda": "especialidad.help.html",
  "escribe": true,
  "_escribe": "La página LEE el expediente ; escribe UNA sola clave, nueva : preguntas_consulta (las preguntas para el médico, una nota por especialidad — P-H, 05/11/2026).",
  "ficha": {
    "meses_sin_visita": 12,
    "_meses_sin_visita": "Si el servicio no tiene ninguna consulta en el expediente, « desde la última consulta » mira los últimos N meses.",
    "meses_tratamiento": 12,
    "_meses_tratamiento": "La misma regla que el Resumen (P-H, 04/11/2026) : un tratamiento está en curso si su prescripción tiene menos de N meses y su fin es posterior a hoy — o es crónico.",
    "estados_fin": ["abandonne", "abandonado", "abandoned", "suspendu", "suspendido", "suspended", "termine", "terminado", "stopped"],
    "estados_no_curso": ["abandonne", "abandonado", "abandoned", "suspendu", "suspendido", "suspended", "termine", "terminado", "stopped", "no administrado", "non administre", "not administered", "rechazado", "obsoleto", "obsolete"],
    "_estados_no_curso": "P-H, 10/11/2026 : « en cours seulement les médicaments PRIS ». Un estado de esta lista nunca está en curso, sea cual sea su fecha. Se comparan sin mayúsculas, sin acentos, « _ » y « - » como espacio. « No administrado » : una receta que no se ha seguido, por decisión propia.",
    "estados_curso": ["en curso", "activo", "en cours", "ongoing"],
    "_estados_curso": "Un estado escrito « en curso » : se toma, sea cual sea la fecha de la receta.",
    "estados_si_necesario": ["si necesario", "si es necesario", "a demanda", "si besoin", "au besoin", "as needed", "prn"],
    "_estados_si_necesario": "Aspirina, paracetamol, jarabe… casi sin receta (P-H, 10/11/2026) : ni en curso ni terminados ; se ven aparte, en un pliegue cerrado.",
    "estados_abandono": ["abandonne", "abandonado", "abandoned", "suspendu", "suspendido", "suspended"],
    "_estados_abandono": "Los que la HOJA imprime en « abandonados o suspendidos del año », con su razón (motif_suspension). Los terminados no se imprimen nunca (P-H, 05/11/2026).",
    "max_anteriores": 8,
    "_max_anteriores": "Cuántos tratamientos anteriores (ya terminados) se enseñan bajo los que están en curso.",
    "umbral_flecha": 0.05,
    "espera": { "segundos": "lado" },
    "_espera": "P-H, 13/12/2026 — el reloj de la casa en los botones de la IA : dónde van los segundos respecto del ⏳ (lado, debajo, encima). Lo demás (icono, velocidad, formato) viene de comun/espera.idiomas.js.",
    "alergias": {"por_sustancia": true, "sin_contenidas": true, "palabra_minima": 3, "sin_peso": "alergi[a-z]*|lergi[a-z]*|allerg[a-z]*|hipersensib[a-z]*|sensibiliz[a-z]*|intoleranci[a-z]*|reacci[a-z]*|positiv[a-z]*|pruebas?|tests?|epicutane[a-z]*|parches?", "negacion": "^(no|sin|sense|niega|ningun[ao]?)\\b|\\bno\\s+(se\\s+)?(conoc|refier|consta|present)|desconocid|\\bnamc\\b|\\b(sin|no)\\s+ram\\b|\\bno$"},
    "_alergias": "P-H, 21/12/2026 — LAS ALERGIAS DE LA HOJA, UNA VEZ CADA UNA (« la même répétée 9 fois ! ») : por_sustancia — la tabla comun/sustancias-alergias.js dice qué sustancia nombra una frase ; una sustancia, una línea ; sin_contenidas — una línea cuyas palabras que pesan están todas en otra no se imprime (palabra_minima : las de menos letras no cuentan ; sin_peso : las palabras que no dicen de qué es la alergia, comparadas sin acentos ni mayúsculas) ; negacion — cómo se reconoce una frase que NIEGA : nunca borra una alergia, se imprime debajo en pequeño ; vacía = ninguna frase se toma por una negación. false = como antes. El .sf no se toca.",
    "antecedentes_ia": { "con_tratamientos": true, "con_fechas": true, "con_inactivos": true, "con_acontecimientos": true, "max_texto_acontecimiento": 700,
                         "sin_problemas_de_lista": true, "problema_de_lista": "^\\s*problema\\s+(activo|cerrado)\\s*:?\\s*", "sin_repetidos": true, "palabra_minima": 3,
                         "titulo_general": "resumen|s[ií]ntesis|antecedentes|informe|r[ée]sum[ée]|synth[èe]se|ant[ée]c[ée]dents|summary|history|resum" },
    "_antecedentes_ia": "P-H, 11/12/2026 — « Antecedentes relevantes para la especialidad » : lo que acompaña a la lista de antecedentes cuando se pide la selección a la IA. con_tratamientos : los tratamientos en curso (nombre y dosis) ; con_fechas : la fecha de un antecedente, si la lleva. La demanda vive en comun/prompt-antecedentes-especialidad.js. — 21h, el EXPEDIENTE REDUCIDO (P-H : « rien de plus ») : con_inactivos (los antecedentes inactivos, marcados) ; con_acontecimientos (fecha, tipo, título y texto de los acontecimientos pasados) ; max_texto_acontecimiento : cuántos caracteres del texto de cada uno (0 = entero). — 13/12/2026, titulo_general : si la primera línea de la respuesta de la IA es un título que contiene una de estas palabras, se quita (la página ya pone « Antecedentes relevantes para… ») ; vacío = no se quita nada. — 16/12/2026, SIN REPETIDOS (la pregunta entera, guardada en comentarios-ia.js, enseñó que la mitad se repetía) : sin_problemas_de_lista — un acontecimiento cuyo título empieza como dice « problema_de_lista » y cuyo código o nombre ya está en la lista de antecedentes no se manda otra vez ; sin_repetidos — una línea cuyas palabras están todas en otra línea del mismo día no se manda (palabra_minima : las palabras de menos letras no cuentan, salvo si llevan una cifra). false = como antes. El .sf no se toca.",
    "impresion": { "papel": "#ffffff", "tinta": "#222222", "suave": "#666666", "linea": "#cccccc", "acento": "#1a5276", "fuera": "#a82015",
                   "orden": ["tratamientos", "alergias", "esencial", "preguntas", "antecedentes", "ia", "valores", "desde", "consultas", "citas"],
                   "anexo": ["antecedentes", "ia", "valores", "desde", "consultas", "citas"],
                   "anexo_defecto": false,
                   "pagina_nueva": [],
                   "max_antecedentes": 40 },
    "_impresion": "Los colores de la HOJA IMPRESA (los mismos que Courbes y la Tabla) ; « fuera » : un valor fuera de la normal.",
    "_orden": "P-H, 11/12/2026 — el orden de los trozos de la hoja, tal como lo pidió el cardiólogo : antecedentes personales · alergias · tratamientos · lo que nota la IA · resultados (valores, desde la última consulta, consultas) · preguntas ; las próximas citas al final. Cambiar el orden = cambiar esta lista ; un trozo que no se nombre sale detrás de los demás, no se pierde.",
    "_orden_13_12": "P-H, 13/12/2026 — « Le programme » : los tratamientos y las alergias los imprime el programa, en cabeza, antes de los antecedentes que escoge la IA (que ya no los repite) ; las preguntas pasan al final.",
    "_pagina_nueva": "Los trozos que empiezan en una página nueva al imprimir (P-H, 13/12/2026 : las preguntas para el médico, en su propia hoja). Lista vacía = todo seguido.",
    "_anexo": "P-H, 13/12/2026, noche — « Fais une page unique avec l'annexe » : los trozos de esta lista no están en la página que el médico lee ; van detrás, en hoja nueva, bajo el título « Anexo », y solo se imprimen si se marca la casilla « Añadir el anexo » en la ventana de impresión. anexo_defecto : cómo sale esa casilla la primera vez. Las preguntas vuelven a la página única (pagina_nueva vacía).",
    "_max_antecedentes": "Cuántos antecedentes caben en la hoja ; los demás se anuncian con « y N más » (0 = todos)."
  }
};
