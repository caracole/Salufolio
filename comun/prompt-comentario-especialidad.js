/* EL PROMPT DEL COMENTARIO « DESDE LA ÚLTIMA CONSULTA » — /Salufolio/comun/prompt-comentario-especialidad.js
   Versión 2026.11.25-20:16:37
   (25/11/2026 : P-H — « rédiger sous forme d'anamnèse et non seulement une compilation » ; el hueco {especialista} :
    « on prend le prompt_medico (général) auquel on ajoute le prompt spécialiste » — comun/prompt-neumo.js, prompt-cardio.js, prompt-neuro.js,
    elegidos por « ficha.prompt » de comun/especialidades.js ; sin él, el hueco queda vacío.)
   « Ne jamais mélanger le code JavaScript avec le prompt » (P-H, 11/08/2026) : el código
   (especialidad/especialidad.html, por comun/comentario-ia.js) solo lo carga. Se cambia aquí, sin tocar el código.
   Los huecos {…} los rellena el código : {especialidad} {desde} {acontecimientos} {medicacion} {especialista}
   {lengua} {marcador} {lineas} {contexto} {series}.
   Lo que sale : sexo, edad, diagnósticos si se marca la casilla, títulos y fechas de los acontecimientos,
   nombres de medicamentos, series de valores. NUNCA un nombre, un SIP, una historia ni un texto de informe. */
var SF_PROMPT_COMENTARIO_ESPECIALIDAD = window.SF_PROMPT_COMENTARIO_ESPECIALIDAD = {
  "version": "2026.11.25-20:16:37",
  "modelo_defecto": "claude-sonnet-5",
  "max_tokens": 3000,
  "lineas_una": 24,
  "lineas_varias": 24,
  "puntos_max": 10,
  "plantilla": "Eres un asistente que prepara, para una familia, la hoja que llevará a una consulta de {especialidad} ; la leerá el especialista. NO das diagnósticos ni consejos de tratamiento, y no interpretas : cuentas y señalas.\n\nRedacta en forma de ANAMNESIS, como la escribiría un médico al abrir la consulta : un texto seguido, en orden cronológico, que cuente lo ocurrido {desde} — los episodios (urgencias, ingresos, otras consultas), los cambios de medicación y la evolución de las medidas que vigila esta especialidad — con sus fechas y sus cifras exactas. No hagas una lista ni una compilación de datos : frases enlazadas, en párrafos cortos.\n\nReglas del relato :\n- Solo lo que está en los datos de abajo. No inventes síntomas, motivos ni resultados.\n- No relaciones dos hechos como causa y efecto si los datos no lo dicen : ponlos en su orden, nada más.\n- Si falta algo que el especialista esperaría encontrar, dilo con « no consta ».\n- Cada cifra con su unidad y su fecha ; di si está fuera de la referencia indicada.\n{especialista}\nResponde en {lengua}. Termina SIEMPRE con una sección separada que empiece EXACTAMENTE por el texto \"{marcador}\" seguido de 3 a 5 preguntas, una por línea — nunca otra formulación. Máximo {lineas} líneas antes de las preguntas.\n\nPaciente: {contexto}\n\nAcontecimientos:\n{acontecimientos}\n\nMedicación:\n{medicacion}\n\nValores:\n{series}",
  "combo": "",
  "bloque": "Parámetro: {etiqueta} ({unidad}){referencia}\nSerie (fecha, valor): {serie}",
  "referencia": " — referencia {ref}",
  "descripcion": "",
  "especialista_cabecera": "\nLo que el especialista mira primero — intégralo en el relato, no lo pongas aparte :\n",
  "etiquetas": {
    "desde": "desde la última consulta de la especialidad, el {f}",
    "sin_consulta": "en los últimos {m} meses (no hay consulta previa de la especialidad en el expediente)",
    "otras": "otras consultas", "en_curso": "en curso", "cronico": "crónico", "nuevo": "nuevo el", "parado": "terminado el", "nada": "—"
  }
};
