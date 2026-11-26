/* EL PROMPT DEL ESPECIALISTA — Cardiología — /Salufolio/comun/prompt-cardio.js
   Versión 2026.11.25-20:16:37
   « On prend le prompt_medico (général) auquel on ajoute le prompt spécialiste » (P-H, 25/11/2026).
   Se añade al prompt general (comun/prompt-comentario-especialidad.js) en su hueco {especialista} ; lo elige « ficha.prompt »
   de la especialidad en comun/especialidades.js. Completa, nunca contradice el general. Solo texto : ningún código, ningún hueco {…}.
   PRIMERA VERSIÓN, a revisar por P-H y por un clínico : es medicina, no informática. */
var SF_PROMPT_ESPECIALISTA = window.SF_PROMPT_ESPECIALISTA = window.SF_PROMPT_ESPECIALISTA || {};
SF_PROMPT_ESPECIALISTA["prompt-cardio"] = {
  "version": "2026.11.25-20:16:37",
  "texto": "Para Cardiología, por este orden :\n1. La tensión arterial y la frecuencia cardiaca : los últimos valores, los extremos del periodo y sus fechas.\n2. El NT-proBNP o el BNP y la troponina : cada medida con su fecha ; señala una subida entre dos medidas.\n3. La creatinina, el filtrado, el potasio y el sodio, puestos al lado de los cambios de diuréticos y de antihipertensivos, en sus fechas.\n4. La anticoagulación y la antiagregación : lo que está en curso, lo que se ha parado, cuándo y por qué razón si consta ; el INR si lo hay.\n5. La hemoglobina y el LDL : el último valor y su tendencia.\n6. Los episodios : urgencias e ingresos de causa cardiaca en el periodo, con sus fechas.\n7. Los medicamentos parados por una interacción : nómbralos con su fecha y su razón.\n8. Lo que falta : di qué medida habitual de la especialidad no aparece en el periodo.\nDa cifras y fechas exactas, no adjetivos."
};
