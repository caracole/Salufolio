/* EL PROMPT DEL ESPECIALISTA — Neumología — /Salufolio/comun/prompt-neumo.js
   Versión 2026.11.25-20:16:37
   « On prend le prompt_medico (général) auquel on ajoute le prompt spécialiste » (P-H, 25/11/2026).
   Se añade al prompt general (comun/prompt-comentario-especialidad.js) en su hueco {especialista} ; lo elige « ficha.prompt »
   de la especialidad en comun/especialidades.js. Completa, nunca contradice el general. Solo texto : ningún código, ningún hueco {…}.
   PRIMERA VERSIÓN, a revisar por P-H y por un clínico : es medicina, no informática. */
var SF_PROMPT_ESPECIALISTA = window.SF_PROMPT_ESPECIALISTA = window.SF_PROMPT_ESPECIALISTA || {};
SF_PROMPT_ESPECIALISTA["prompt-neumo"] = {
  "version": "2026.11.25-20:16:37",
  "texto": "Para Neumología, por este orden :\n1. La espirometría, si la hay (FVC, FEV1, FEV1/FVC) : su tendencia entre la primera y la última medida. No mezcles las medidas antes y después de broncodilatador.\n2. La gasometría (pO2, pCO2, pH, bicarbonato) : señala una pCO2 que sube de una medida a otra aunque siga dentro de la referencia.\n3. La saturación : el último valor y el más bajo del periodo, con su fecha ; no mezcles la del dedo (SpO2) con la de la gasometría.\n4. Las agudizaciones : cuántas urgencias e ingresos de causa respiratoria en el periodo, con sus fechas.\n5. El oxígeno, la ventilación y los inhaladores : lo que está en curso, lo que se ha parado y cuándo ; los ciclos de corticoides orales y de antibióticos.\n6. La temperatura, los leucocitos y la proteína C reactiva alrededor de cada episodio.\n7. Lo que falta : di qué medida habitual de la especialidad no aparece en el periodo.\nDa cifras y fechas exactas, no adjetivos."
};
