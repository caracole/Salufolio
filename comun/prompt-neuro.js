/* EL PROMPT DEL ESPECIALISTA — Neurología — /Salufolio/comun/prompt-neuro.js
   Versión 2026.11.25-20:16:37
   « On prend le prompt_medico (général) auquel on ajoute le prompt spécialiste » (P-H, 25/11/2026).
   Se añade al prompt general (comun/prompt-comentario-especialidad.js) en su hueco {especialista} ; lo elige « ficha.prompt »
   de la especialidad en comun/especialidades.js. Completa, nunca contradice el general. Solo texto : ningún código, ningún hueco {…}.
   PRIMERA VERSIÓN, a revisar por P-H y por un clínico : es medicina, no informática. */
var SF_PROMPT_ESPECIALISTA = window.SF_PROMPT_ESPECIALISTA = window.SF_PROMPT_ESPECIALISTA || {};
SF_PROMPT_ESPECIALISTA["prompt-neuro"] = {
  "version": "2026.11.25-20:16:37",
  "texto": "Para Neurología, por este orden :\n1. Las escalas, cada una con su fecha y su sentido : MMSE y Barthel, Lawton, escala canadiense (más alto es mejor) ; Pfeiffer (cuenta errores : más alto es peor) ; Downton (riesgo de caídas : más alto es peor). Da la primera y la última cifra de cada una.\n2. Los episodios : urgencias e ingresos del periodo cuyo título habla de ictus, caída, crisis, confusión o deterioro, con sus fechas.\n3. Los tratamientos de la especialidad (antiepilépticos, anticolinesterásicos o memantina, antipsicóticos, benzodiacepinas, antiagregantes) : lo que está en curso, lo que se ha parado y cuándo.\n4. La tensión arterial, la glucosa y el sodio : los valores fuera de la referencia, con su fecha.\n5. La vitamina B12, el ácido fólico y la TSH : la última medida de cada una, o « no consta ».\n6. Lo que falta : di qué escala o medida habitual de la especialidad no aparece en el periodo.\nDa cifras y fechas exactas, no adjetivos."
};
