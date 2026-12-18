/* ══════════════════════════════════════════════════════════════════════
   LOS ANTECEDENTES QUE INTERESAN A UN ESPECIALISTA — la demanda a la IA
   /Salufolio/comun/prompt-antecedentes-especialidad.js
   Versión 2026.12.13-20:29:01
   (13/12/2026 : la demanda de P-H de hoy, tal cual — « GO avec ce texte et je compare ».)
   (13/12/2026, tarde : P-H — « Le programme » : la medicación en curso y las alergias las imprime el programa encima ; la IA ya no las pone en lista.)

   « Tu es un neumologue. De la liste des antécédents que je te mets à la
     suite, renvoie-moi les plus significatifs et pertinents qui peuvent
     intéresser un neumologue lors d'une consultation, en tête la
     médication en cours, les allergies, les dernières consultations dans
     cette spécialité. »                              — P-H, 13/12/2026
   Las tres frases que siguen (fármacos recientes, la cifra de la prueba,
   las discordancias sin escoger) las propuso la IA y P-H las hizo suyas
   después de probarlas.

   (13/12/2026, noche : P-H — « Fais une page unique avec l'annexe » : la respuesta en DOS partes — lo esencial, diez líneas, para la página
    que el médico lee ; después el detalle, para el anexo. El marcador que las separa y el número de líneas están en esta tabla.)

   La forma queda LIBRE (las consignas de forma del 11/12 se han quitado :
   contradecían esta demanda). Debajo de la demanda, solo lo que la IA
   necesita para leer el expediente reducido y la regla de no inventar.
   UN SOLO fichero para todas las especialidades. El código no contiene
   la demanda : solo la carga. Cambiar la demanda = cambiar ESTE fichero,
   y su versión.

   Huecos : {especialidad} {lengua} {antecedentes} {acontecimientos} {tratamientos} {marcador_detalle} {lineas_esencial}
   ══════════════════════════════════════════════════════════════════════ */
var SF_PROMPT_ANTECEDENTES_ESPECIALIDAD = window.SF_PROMPT_ANTECEDENTES_ESPECIALIDAD = {
  "version": "2026.12.13-20:29:01",
  "max_tokens": 5000,
  "lineas_esencial": 10,
  "etiquetas": { "marcador_detalle": "===DETALLE===", "nada": "(ninguno)", "cronico": "crónico", "registrado": "registrado en {f}", "inactivo": "inactivo", "inactivo_desde": "inactivo desde {f}",
                 "tit_trat": "TRATAMIENTOS EN CURSO", "tit_ant": "ANTECEDENTES (lista del expediente)", "tit_ev": "ACONTECIMIENTOS (fecha · tipo · título — texto)" },
  "plantilla": [
    "Eres un especialista en {especialidad}. Del expediente reducido que te pongo a continuación, devuélveme los antecedentes más significativos y pertinentes que pueden interesar a un especialista en {especialidad} durante una consulta.",
    "",
    "En cabeza del detalle : las últimas consultas en esta especialidad.",
    "La medicación en curso y las alergias NO las pongas en lista ni en tabla : la hoja ya las imprime encima de tu texto. Tenlas en cuenta en tus observaciones.",
    "",
    "Incluye los fármacos administrados recientemente que importan a la especialidad, aunque no sean tratamiento de fondo.",
    "Cita la cifra o el hallazgo de la prueba que sustenta cada punto.",
    "Si dos documentos no dicen lo mismo, señálalo sin escoger.",
    "",
    "Respóndeme en {lengua}.",
    "",
    "Tu respuesta tiene DOS partes, separadas por una línea que contiene solo {marcador_detalle}",
    "PRIMERA PARTE — lo esencial : lo que el especialista debe saber antes de empezar la consulta. Como máximo {lineas_esencial} líneas, una por punto, cada una empieza por « * », con el año y la cifra cuando importan. Sin título, sin introducción, sin tabla. Es lo único que el médico leerá con seguridad : escoge.",
    "SEGUNDA PARTE — el detalle : todo lo que pide la demanda de arriba, con sus cifras, las últimas consultas y las discordancias. Puede ser larga : irá en un anexo.",
    "",
    "Cómo leer el expediente reducido :",
    "- La fecha que lleva un antecedente de la lista es la de su REGISTRO, no la del comienzo de la enfermedad : no la presentes como un comienzo. Un antecedente « inactivo » es un episodio pasado.",
    "- Los antecedentes pueden estar también en el texto de los acontecimientos : búscalos ahí.",
    "- Usa solo lo que está en el expediente reducido ; no inventes ningún antecedente, ningún fármaco ni ninguna fecha.",
    "",
    "EXPEDIENTE REDUCIDO",
    "",
    "{tratamientos}",
    "",
    "{antecedentes}",
    "",
    "{acontecimientos}"
  ].join("\n")
};
