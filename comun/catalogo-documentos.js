/* EL CATÁLOGO DE LOS NOMBRES DE DOCUMENTOS — comun/catalogo-documentos.js
   Versión 2026.12.16-10:08:57
   (P-H, 12/12/2026 : PAÍS-CÓDIGO_fecha.pdf ; el código, alfanumérico, remite a comun/codigos-documentos.js.
    Clases según el RD 1093/2010 + RPE, PRS, TRV ; las palabras que permiten reconocer cada clase están aquí, no en el programa.) */
var SF_CATALOGO_DOCUMENTOS = window.SF_CATALOGO_DOCUMENTOS = {
 "version": "2026.12.16-10:08:57",
 "regla": "{pais}-{codigo}_{aaaammdd}[-{hhmm}][-{n}].pdf",
 "regla_notas": {
  "codigo": "Una letra (sin I ni O) y tres cifras, en mayúsculas : A001… Número de orden sin significado propio : el sentido está en comun/codigos-documentos.js (centro + tipo + servicio). Se toma el siguiente libre cuando aparece una combinación nueva (P-H, 12/12/2026).",
  "fecha": "La del DOCUMENTO, nunca la de impresión ni de descarga. Informe : fecha de firma. Prueba : fecha de la prueba. HCR/RPE : su fecha de actualización. EXCEPCIÓN : las clases con « fecha »: « impresion » (TRV, REC) no tienen fecha propia → fecha de impresión, leída en el nombre del portal (P-H, 12/12/2026, coherencia verificada). Para las demás, si el documento no da fecha, se propone la del nombre del portal, en amarillo « a verificar ».",
  "hora": "Solo si el documento la imprime.",
  "duplicado": "Si el nombre ya existe : -2, -3…",
  "origen": "El nombre original del portal se guarda en el .sf (clave nueva nombre_origen).",
  "clase_no_reconocida": "Si ni el prefijo ni el texto dan la clase, la línea queda en amarillo : « clase de documento no reconocida ».",
  "centro": "Se busca primero en el campo « centro » del documento, luego en « emisor ». Si varios centros encajan, gana el más preciso ; la Conselleria (GVA-SAN) solo en último recurso. Las clases TRV y REC sin centro impreso se atribuyen al portal (GVA-SAN)."
 },
 "paises": {
  "ES": {
   "es": "España",
   "fr": "Espagne",
   "ca": "Espanya",
   "en": "Spain"
  },
  "FR": {
   "es": "Francia",
   "fr": "France",
   "ca": "França",
   "en": "France"
  },
  "PT": {
   "es": "Portugal",
   "fr": "Portugal",
   "ca": "Portugal",
   "en": "Portugal"
  },
  "DE": {
   "es": "Alemania",
   "fr": "Allemagne",
   "ca": "Alemanya",
   "en": "Germany"
  },
  "GB": {
   "es": "Reino Unido",
   "fr": "Royaume-Uni",
   "ca": "Regne Unit",
   "en": "United Kingdom"
  },
  "EU": {
   "es": "Unión Europea",
   "fr": "Union européenne",
   "ca": "Unió Europea",
   "en": "European Union"
  }
 },
 "centros": {
  "CAS-HGU": {
   "nombre": "Hospital General Universitari de Castelló",
   "pais": "ES",
   "region": "GVA",
   "dependencia": "publica",
   "regcess": "",
   "buscar": [
    "general universitari",
    "hospital general",
    "hgucs",
    "general de castell"
   ],
   "nivel": "hospital"
  },
  "CAS-MAG": {
   "nombre": "Hospital La Magdalena",
   "pais": "ES",
   "region": "GVA",
   "dependencia": "publica",
   "regcess": "",
   "buscar": [
    "magdalena"
   ],
   "nivel": "hospital"
  },
  "CAS-PRO": {
   "nombre": "Hospital Provincial de Castelló",
   "pais": "ES",
   "region": "GVA",
   "dependencia": "publica",
   "regcess": "",
   "buscar": [
    "provincial"
   ],
   "nivel": "hospital"
  },
  "GVA-SAN": {
   "nombre": "Conselleria de Sanitat — historia clínica (portal del paciente)",
   "pais": "ES",
   "region": "GVA",
   "dependencia": "publica",
   "regcess": "",
   "buscar": [
    "conselleria",
    "generalitat"
   ],
   "nivel": "portal",
   "ultimo_recurso": true,
   "nota": "Solo si ningún otro centro encaja : la Conselleria es a menudo el EMISOR, no el centro (P-H, 12/12/2026)."
  },
  "CAS-VIT": {
   "nombre": "Vithas Castellón",
   "pais": "ES",
   "region": "GVA",
   "dependencia": "privada",
   "regcess": "",
   "buscar": [
    "vithas"
   ],
   "nivel": "hospital"
  },
  "NAV-CUN": {
   "nombre": "Clínica Universidad de Navarra",
   "pais": "ES",
   "region": "Navarra",
   "dependencia": "privada",
   "regcess": "",
   "buscar": [
    "universidad de navarra"
   ],
   "nivel": "hospital"
  },
  "NAV-CHN": {
   "nombre": "Complejo Hospitalario de Navarra",
   "pais": "ES",
   "region": "Navarra",
   "dependencia": "publica",
   "regcess": "",
   "buscar": [
    "hospitalario de navarra"
   ],
   "nivel": "hospital"
  },
  "CAS-ASC": {
   "nombre": "Ascires",
   "pais": "ES",
   "region": "GVA",
   "dependencia": "privada",
   "regcess": "",
   "buscar": [
    "ascires"
   ],
   "nivel": "hospital"
  },
  "CAS-CDM": {
   "nombre": "Clínica Diago Muñoz",
   "pais": "ES",
   "region": "GVA",
   "dependencia": "privada",
   "regcess": "",
   "buscar": [
    "diago"
   ],
   "localidad": "Burriana",
   "nivel": "hospital",
   "servicio_si_vacio": "NEU",
   "servicio_nota": "Por ahora ; la clínica tiene también neumología. Si el documento dice su servicio, gana el documento (P-H, 12/12/2026)."
  },
  "CAS-VDA": {
   "nombre": "Centro de Salud Vall d'Alba",
   "pais": "ES",
   "region": "GVA",
   "localidad": "Vall d'Alba",
   "dependencia": "publica",
   "nivel": "primaria",
   "regcess": "",
   "buscar": [
    "vall d'alba",
    "vall dalba",
    "vall d alba"
   ]
  },
  "CAS-ATZ": {
   "nombre": "Centro de Salud de Atzeneta del Maestrat",
   "pais": "ES",
   "region": "GVA",
   "localidad": "Atzeneta del Maestrat",
   "dependencia": "publica",
   "nivel": "primaria",
   "regcess": "",
   "buscar": [
    "atzeneta"
   ]
  },
  "CAS-CAL": {
   "nombre": "Laboratorio Calderón",
   "pais": "ES",
   "region": "GVA",
   "localidad": "Castellón de la Plana",
   "direccion": "Calle Colón",
   "dependencia": "privada",
   "nivel": "laboratorio",
   "regcess": "",
   "buscar": [
    "calderon",
    "calle colon"
   ],
   "nota": "El documento imprime solo « LABORATORIO CALLE COLON - PLATAFORMA » : la dirección sirve de nombre (P-H, 12/12/2026)."
  }
 },
 "tipos": {
  "ALT": {
   "nombre": {
    "es": "Informe clínico de alta",
    "fr": "Compte rendu de sortie",
    "ca": "Informe clínic d'alta",
    "en": "Discharge report"
   },
   "norma": "RD 1093/2010 a)",
   "con_servicio": true
  },
  "CEX": {
   "nombre": {
    "es": "Informe clínico de consulta externa",
    "fr": "Compte rendu de consultation externe",
    "ca": "Informe clínic de consulta externa",
    "en": "Outpatient report"
   },
   "norma": "RD 1093/2010 b)",
   "con_servicio": true
  },
  "URG": {
   "nombre": {
    "es": "Informe clínico de urgencias",
    "fr": "Compte rendu des urgences",
    "ca": "Informe clínic d'urgències",
    "en": "Emergency report"
   },
   "norma": "RD 1093/2010 c)",
   "con_servicio": false
  },
  "APR": {
   "nombre": {
    "es": "Informe clínico de atención primaria",
    "fr": "Compte rendu de médecine générale",
    "ca": "Informe clínic d'atenció primària",
    "en": "Primary care report"
   },
   "norma": "RD 1093/2010 d)",
   "con_servicio": false
  },
  "LAB": {
   "nombre": {
    "es": "Resultados de laboratorio",
    "fr": "Résultats de laboratoire",
    "ca": "Resultats de laboratori",
    "en": "Laboratory results"
   },
   "norma": "RD 1093/2010 e)",
   "con_servicio": false
  },
  "IMG": {
   "nombre": {
    "es": "Resultados de pruebas de imagen",
    "fr": "Résultats d'imagerie",
    "ca": "Resultats de proves d'imatge",
    "en": "Imaging results"
   },
   "norma": "RD 1093/2010 f)",
   "con_servicio": true
  },
  "ENF": {
   "nombre": {
    "es": "Informe de cuidados de enfermería",
    "fr": "Compte rendu de soins infirmiers",
    "ca": "Informe de cures d'infermeria",
    "en": "Nursing care report"
   },
   "norma": "RD 1093/2010 g)",
   "con_servicio": true
  },
  "HCR": {
   "nombre": {
    "es": "Historia clínica resumida",
    "fr": "Historique clinique résumé",
    "ca": "Història clínica resumida",
    "en": "Summary clinical history"
   },
   "norma": "RD 1093/2010 h)",
   "con_servicio": false
  },
  "RPE": {
   "nombre": {
    "es": "Resumen de Paciente Europeo",
    "fr": "Résumé patient européen",
    "ca": "Resum de Pacient Europeu",
    "en": "European Patient Summary"
   },
   "norma": "UE",
   "con_servicio": false
  },
  "PRU": {
   "nombre": {
    "es": "Otras pruebas diagnósticas",
    "fr": "Autres examens",
    "ca": "Altres proves diagnòstiques",
    "en": "Other diagnostic tests"
   },
   "norma": "",
   "con_servicio": true
  },
  "PRS": {
   "nombre": {
    "es": "Informe de salud para el reconocimiento de prestaciones sociales",
    "fr": "Rapport de santé pour la reconnaissance de prestations sociales",
    "ca": "Informe de salut per al reconeixement de prestacions socials",
    "en": "Health report for social benefits"
   },
   "norma": "",
   "con_servicio": false
  },
  "TRV": {
   "nombre": {
    "es": "Informe de tratamientos vigentes",
    "fr": "Relevé des traitements en cours",
    "ca": "Informe de tractaments vigents",
    "en": "Current treatments report"
   },
   "norma": "",
   "con_servicio": false,
   "fecha": "impresion",
   "centro_si_vacio": "GVA-SAN"
  },
  "REC": {
   "nombre": {
    "es": "Informe de disponibilidad de recetas en farmacia",
    "fr": "Relevé des ordonnances disponibles en pharmacie",
    "ca": "Informe de disponibilitat de receptes en farmàcia",
    "en": "Prescriptions available at the pharmacy"
   },
   "norma": "",
   "con_servicio": false,
   "fecha": "impresion",
   "centro_si_vacio": "GVA-SAN"
  }
 },
 "prefijos_portal": {
  "ICU": "URG",
  "ICA": "ALT",
  "ICS": "CEX",
  "ICC": "ENF",
  "HCR": "HCR",
  "RPE": "RPE",
  "RAD": "IMG",
  "LAB": "LAB",
  "IRS": "PRS",
  "ITV": "TRV"
 },
 "servicios": {
  "URG": {
   "es": "Urgencias",
   "fr": "Urgences",
   "ca": "Urgències",
   "en": "Emergency"
  },
  "MIN": {
   "es": "Medicina Interna",
   "fr": "Médecine interne",
   "ca": "Medicina Interna",
   "en": "Internal medicine"
  },
  "NML": {
   "es": "Neumología",
   "fr": "Pneumologie",
   "ca": "Pneumologia",
   "en": "Pulmonology"
  },
  "CAR": {
   "es": "Cardiología",
   "fr": "Cardiologie",
   "ca": "Cardiologia",
   "en": "Cardiology"
  },
  "NEU": {
   "es": "Neurología",
   "fr": "Neurologie",
   "ca": "Neurologia",
   "en": "Neurology"
  },
  "NEF": {
   "es": "Nefrología",
   "fr": "Néphrologie",
   "ca": "Nefrologia",
   "en": "Nephrology"
  },
  "END": {
   "es": "Endocrinología y Nutrición",
   "fr": "Endocrinologie",
   "ca": "Endocrinologia i Nutrició",
   "en": "Endocrinology"
  },
  "DIG": {
   "es": "Aparato Digestivo",
   "fr": "Gastro-entérologie",
   "ca": "Aparell Digestiu",
   "en": "Gastroenterology"
  },
  "HEM": {
   "es": "Hematología",
   "fr": "Hématologie",
   "ca": "Hematologia",
   "en": "Haematology"
  },
  "GER": {
   "es": "Geriatría",
   "fr": "Gériatrie",
   "ca": "Geriatria",
   "en": "Geriatrics"
  },
  "UHD": {
   "es": "Hospitalización a Domicilio",
   "fr": "Hospitalisation à domicile",
   "ca": "Hospitalització a Domicili",
   "en": "Hospital at home"
  },
  "PAL": {
   "es": "Cuidados Paliativos",
   "fr": "Soins palliatifs",
   "ca": "Cures Pal·liatives",
   "en": "Palliative care"
  },
  "UCI": {
   "es": "Medicina Intensiva",
   "fr": "Réanimation",
   "ca": "Medicina Intensiva",
   "en": "Intensive care"
  },
  "REH": {
   "es": "Rehabilitación",
   "fr": "Rééducation",
   "ca": "Rehabilitació",
   "en": "Rehabilitation"
  },
  "COT": {
   "es": "Traumatología",
   "fr": "Traumatologie",
   "ca": "Traumatologia",
   "en": "Orthopaedics"
  },
  "CGE": {
   "es": "Cirugía General",
   "fr": "Chirurgie générale",
   "ca": "Cirurgia General",
   "en": "General surgery"
  },
  "CVA": {
   "es": "Angiología y Cirugía Vascular",
   "fr": "Chirurgie vasculaire",
   "ca": "Angiologia i Cirurgia Vascular",
   "en": "Vascular surgery"
  },
  "URO": {
   "es": "Urología",
   "fr": "Urologie",
   "ca": "Urologia",
   "en": "Urology"
  },
  "OFT": {
   "es": "Oftalmología",
   "fr": "Ophtalmologie",
   "ca": "Oftalmologia",
   "en": "Ophthalmology"
  },
  "ORL": {
   "es": "Otorrinolaringología",
   "fr": "ORL",
   "ca": "Otorinolaringologia",
   "en": "ENT"
  },
  "DER": {
   "es": "Dermatología",
   "fr": "Dermatologie",
   "ca": "Dermatologia",
   "en": "Dermatology"
  },
  "PSQ": {
   "es": "Psiquiatría",
   "fr": "Psychiatrie",
   "ca": "Psiquiatria",
   "en": "Psychiatry"
  },
  "APR": {
   "es": "Atención Primaria",
   "fr": "Médecine générale",
   "ca": "Atenció Primària",
   "en": "Primary care"
  },
  "ENF": {
   "es": "Enfermería",
   "fr": "Soins infirmiers",
   "ca": "Infermeria",
   "en": "Nursing"
  },
  "RAD": {
   "es": "Radiodiagnóstico",
   "fr": "Radiologie",
   "ca": "Radiodiagnòstic",
   "en": "Radiology"
  },
  "LAB": {
   "es": "Laboratorio / Análisis Clínicos",
   "fr": "Laboratoire",
   "ca": "Laboratori / Anàlisis Clíniques",
   "en": "Laboratory"
  },
  "MIC": {
   "es": "Microbiología",
   "fr": "Microbiologie",
   "ca": "Microbiologia",
   "en": "Microbiology"
  },
  "MNU": {
   "es": "Medicina Nuclear",
   "fr": "Médecine nucléaire",
   "ca": "Medicina Nuclear",
   "en": "Nuclear medicine"
  }
 },
 "prefijos_por_confirmar": {},
 "prefijos_portal_notas": {
  "ICS": "Informe de consulta, formato antiguo GVA (P-H, 12/12/2026). Si viene de un centro de salud → atención primaria (APR).",
  "IRS": "Informe de Salud para el reconocimiento de prestaciones sociales (P-H, 12/12/2026).",
  "ITV": "Informes de Tratamientos Vigentes : tratamientos con fecha de inicio, fin o renovación (P-H, 12/12/2026). El portal pone también bajo ITV el « Informe de disponibilidad de recetas » → REC, reconocido por el texto.",
  "ICC": "Informe de Continuidad de Cuidados — confirmado por el encabezado de los documentos de un expediente real (12/12/2026)."
 },
 "reconocer_clase": {
  "nota": "Se busca en lo que dice el documento (tipo, título, prueba) y en el nombre del fichero, sin acentos ni mayúsculas. La primera regla que encaja gana : por eso la imagen va antes que « prueba ». Para enseñar un documento nuevo, se añade una palabra aquí, sin tocar el programa. Una regla con gana_al_prefijo se impone incluso al prefijo del portal.",
  "reglas": [
   {
    "clase": "REC",
    "palabras": [
     "disponibilidad de recetas",
     "recetas disponibles"
    ],
    "gana_al_prefijo": true
   },
   {
    "clase": "HCR",
    "palabras": [
     "historia clinica resumida",
     "historia de salud resumida"
    ]
   },
   {
    "clase": "RPE",
    "palabras": [
     "paciente europeo",
     "patient summary"
    ]
   },
   {
    "clase": "PRS",
    "palabras": [
     "prestaciones sociales",
     "reconocimiento de prestaciones"
    ]
   },
   {
    "clase": "TRV",
    "palabras": [
     "tratamientos vigentes",
     "tratamiento vigente"
    ]
   },
   {
    "clase": "URG",
    "palabras": [
     "urgencia"
    ]
   },
   {
    "clase": "ALT",
    "palabras": [
     "informe de alta",
     "informe clinico de alta",
     "alta hospitalaria"
    ]
   },
   {
    "clase": "ENF",
    "palabras": [
     "continuidad de cuidados",
     "cuidados de enfermeria",
     "informe de enfermeria"
    ]
   },
   {
    "clase": "IMG",
    "palabras": [
     "tc ",
     "tc-",
     "tac ",
     "tomograf",
     "escaner",
     "scanner",
     "resonancia",
     "rm ",
     "radiograf",
     "rx ",
     "ecograf",
     "ecocardio",
     "transtorac",
     "mamograf",
     "densitometr",
     "angio-tc",
     "gammagraf"
    ]
   },
   {
    "clase": "LAB",
    "palabras": [
     "analitic",
     "laboratorio",
     "hemograma",
     "bioquimica"
    ]
   },
   {
    "clase": "PRU",
    "palabras": [
     "prueba diagnostica",
     "informe de prueba",
     "espirometr",
     "electrocardiogr",
     "electroencefalogr",
     "polisomnogr",
     "holter",
     "estudio"
    ]
   },
   {
    "clase": "CEX",
    "palabras": [
     "primera visita",
     "seguimiento",
     "informe de consulta",
     "consulta externa",
     "historia clinica -"
    ]
   },
   {
    "clase": "APR",
    "palabras": [
     "atencion primaria"
    ]
   }
  ]
 },
 "atencion_primaria": {
  "nota": "Una consulta (CEX) de un centro de salud o de medicina de familia es un informe de atención primaria (APR, RD 1093/2010 d), sin servicio (P-H, 12/12/2026).",
  "palabras": [
   "centro de salud",
   "centre de salut",
   "medico familia",
   "medico de familia",
   "medicina familiar",
   "medicina de familia",
   "atencion primaria"
  ]
 }
};
