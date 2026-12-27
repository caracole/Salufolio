/* ADQUISICIÓN MANUAL — su configuración */
var SF_CONFIG = window.SF_CONFIG = {
  "id": "manual",
  "version": "2026.12.27-20:26:32",
  "programa": "manual.html",
  "lanzador": "../../casa/casa.js",
  "carpeta": "adquisicion/manual/",
  "icono": "✍️",
  "familia": "trabajar",
  "paleta": "obsidiana",
  "nombre": {
    "es": "Adquisición manual",
    "fr": "Saisie manuelle",
    "ca": "Adquisició manual",
    "en": "Manual entry"
  },
  "descripcion": {
    "es": "A mano, sin documento y sin internet",
    "fr": "À la main, sans document ni internet",
    "ca": "A mà, sense document ni internet",
    "en": "By hand, no document, no internet"
  },
  "acceso": [
    "todos"
  ],
  "escribe": true,
  "ayuda": "manual.help.html",
  "tabla": "adquisicion",
  "extension": ".sf",
  "_extension": "La extensión del expediente que este programa crea cuando no hay ninguno abierto (P-H, 27/12/2026 : el .mf era un vestigio). Con un expediente abierto no escribe ningún fichero : lo hace la Casa.",
  "temporal": "pacientes/_temporal/en-curso",
  "_temporal": "El borrador de lo escrito antes de decir de quién es ; se le añade « extension ».",
  "diario": "diario.js",
  "marca_fuente": "S",
  "_marca_fuente": "La marca de lo escrito a mano en las rúbricas que guardan en la forma del expediente (las que llevan « escribe » en la tabla) : fuente = S, la S de Salufolio del propio expediente. El lugar queda libre en « source ».",
  "principios": "../../medicamentos/principios.js",
  "_doctrina": "EL PROGRAMA NO SABE NADA (P-H, 14/09/2026).\n\n« Ce systeme est universel, on peut saisir n'importe quoi. Il suffit\n  d'une table bien renseignee. »\n\nDiecisiete rubricas, noventa y cinco campos — y ninguno esta en el\ncodigo. Todo vive en comun/formularios/adquisicion.js.\n\nAntes habia cinco formularios escritos a mano aqui dentro. Para\nanadir la decimoctava rubrica, se anade a la tabla.",
  "_modo": "M — el diario lo distingue de la automatica (A) y la asistida (S).",
  "detalle": {
    "es": "A mano, sin documento y sin internet. Diecisiete rúbricas: tensión, peso, gasometría, medicamentos, escalas, citas. Es el modo que no depende de nada.",
    "fr": "À la main, sans document ni internet. Dix-sept rubriques : tension, poids, gaz du sang, médicaments, échelles, rendez-vous. C'est le mode qui ne dépend de rien.",
    "ca": "A mà, sense document i sense internet. Dèsset rúbriques.",
    "en": "By hand, no document and no internet. Seventeen topics: blood pressure, weight, blood gases, medication, scales, appointments. The mode that depends on nothing."
  },
  "_detalle": "Lo que dice la burbuja cuando se pasa por encima de la tarjeta en la casa. Vive aqui, con el programa que describe (P-H, 16/09/2026)."
};
