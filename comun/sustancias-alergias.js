/* LAS SUSTANCIAS DE LAS ALERGIAS — /Salufolio/comun/sustancias-alergias.js
   Versión 2026.12.21-21:50:19 — una tabla, ningún código. Se lee en _leeme. */
var SF_SUSTANCIAS_ALERGIAS = window.SF_SUSTANCIAS_ALERGIAS = {
 "version": "2026.12.21-21:50:19",
 "_leeme": [
  "LAS SUSTANCIAS DE LAS ALERGIAS — /Salufolio/comun/sustancias-alergias.js — una tabla, ningún código.",
  "P-H, 21/12/2026 : « on a les médicaments organisés par nom » — lo mismo para las alergias. Los informes escriben la misma alergia con una frase distinta cada vez, en dos lenguas y con faltas ; esta tabla dice qué SUSTANCIA nombra una frase. El .sf no se toca.",
  "Cada sustancia : su clave (una sola escritura, sin acentos) ; « nombre » — lo que se imprime, en 4 lenguas ; « escrituras » — las otras formas de escribirla (se comparan sin acentos ni mayúsculas ; puede ser una frase de varias palabras).",
  "tolerancia : una palabra de al menos « largo_minimo » letras que solo se aparta de una escritura en « letras » letra(s) se toma por esa sustancia (« etilendiamida », « etilemdiamina »). Solo vale contra ESTA tabla : nunca entre dos medicamentos. activa : false = solo las escrituras exactas.",
  "Una sustancia nueva : una entrada más. No es la tabla de los principios activos (medicamentos/principios.js) : una alergia puede ser a un excipiente."
 ],
 "tolerancia": {
  "activa": true,
  "letras": 1,
  "largo_minimo": 8
 },
 "sustancias": {
  "etilendiamina": {
   "nombre": {
    "es": "Diclorhidrato de etilendiamina",
    "fr": "Dichlorhydrate d'éthylènediamine",
    "ca": "Diclorhidrat d'etilendiamina",
    "en": "Ethylenediamine dihydrochloride"
   },
   "escrituras": [
    "etilenodiamina",
    "ethylenediamine",
    "ethylendiamin"
   ],
   "_nota": "P-H, 21/12/2026 : « Diclorhidrato de etilendiamina », tal como lo dice su tarjeta de alergias después de las pruebas epicutáneas. Estabilizante de cremas (antibiótico + corticoide) ; no es un principio activo.",
   "_contenida_en": "Para una futura alerta sobre los tratamientos (sin hacer) : aminofilina ; la pomada de origen, cuyo nombre falta."
  }
 }
};
