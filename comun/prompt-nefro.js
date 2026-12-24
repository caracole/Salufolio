/* EL PROMPT DEL ESPECIALISTA — Nefrología — /Salufolio/comun/prompt-nefro.js
   Versión 2026.12.21-19:37:16
   Se añade al prompt general (comun/prompt-comentario-especialidad.js) en su hueco {especialista} ; lo elige « ficha.prompt »
   de la especialidad en comun/especialidades.js. Completa, nunca contradice el general. Solo texto : ningún código, ningún hueco {…}.
   PRIMERA VERSIÓN (P-H, 21/12/2026, GO), a revisar por P-H y por un clínico : es medicina, no informática. */
var SF_PROMPT_ESPECIALISTA = window.SF_PROMPT_ESPECIALISTA = window.SF_PROMPT_ESPECIALISTA || {};
SF_PROMPT_ESPECIALISTA["prompt-nefro"] = {
  "version": "2026.12.21-19:37:16",
  "texto": "Para Nefrología, por este orden :\n1. El filtrado glomerular : su tendencia entre la primera y la última medida, y el estadio que corresponde. No mezcles MDRD-4 y CKD-EPI.\n2. La creatinina : el valor habitual y cada subida, con su fecha y lo que pasaba entonces (ingreso, infección, contraste, fármaco nuevo).\n3. La orina : albúmina o proteínas, sangre, sedimento ; di si falta el cociente albúmina/creatinina.\n4. El potasio, el sodio y el bicarbonato : el último valor y los que salieron de la referencia.\n5. El calcio, el fósforo, la vitamina D y la PTH.\n6. La hemoglobina, la ferritina y la saturación de transferrina.\n7. La tensión arterial, la glucosa y la HbA1c.\n8. Los fármacos : los que pueden dañar el riñón, los que lo protegen, los que piden ajuste de dosis ; los contrastes yodados recientes.\n9. Las pruebas de imagen del riñón : tamaño, asimetría, quistes, litiasis.\n10. Lo que falta : di qué medida habitual de la especialidad no aparece en el periodo.\nDa cifras y fechas exactas, no adjetivos."
};
