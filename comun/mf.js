/* ═══════════════════════════════════════════════════════════════════════
   Versión 2026.12.16-10:00:07
   (16/12/2026 : la burbuja de la casa por encima de todo — variable --z-burbuja.)
   (16/12/2026 : las burbujas del 💾, la abeja, el 📂 y la barra : la de la casa, ya no la del navegador ; sus textos en 4 lenguas.)
   (03/12/2026 : MF.firma() — el estado de la firma del .sf, tal como la Casa lo juzgó al abrirlo.)
   (03/12/2026 : MF.fichero() — el nombre del .sf abierto, que la Casa manda con el expediente.)
   (12/11/2026 : OBSOLETO — un medicamento marcado « obsoleto » no lo ve ningún módulo de solo lectura ; MF.esObsoleto.)
   (10/11/2026 : MF.procedenciaMedida — de dónde viene un valor, en una línea corta : servicio — centro.)
   (05/11/2026 : MF.esCronico y MF.medNuevo, por fin en mf.js — la instalación « Crónica » no los había puesto.)
   (05/11/2026 : EL NÚMERO DE UN PDF — MF.pdfAlta (hueco primero, si no contador + 1) · pdfBaja (solo sin citas) · pdfCitas · pdfNumero.)
   (05/11/2026 : la burbuja se esconde al cerrar una ventana ; MF.ptips().)
   (05/11/2026 : MF.palabra — las palabras comunes en 4 lenguas ; la ✕ de las ventanas con la infobulle de la casa.)
   (05/11/2026 : MF.eventosRegistros — vacunas, NANDA, NIC como acontecimientos.)
   (04/11/2026 : MF.tituloPdf — el título de un PDF dice matrícula:expediente/fichero.)
   (04/11/2026 : LA CLAVE DE LA IA, una sola — MF.claveIA() · guardaClaveIA() · pideClave().)
   (04/11/2026 : B — un PDF ya no se busca nunca fuera de la carpeta del paciente abierto.)
   (04/11/2026 : el PDF de una toma se busca por la tabla del expediente — pdfs.archivos —, no por su identificador.)
   (04/11/2026 : MF.mesuresCanon() — cada medida bajo su clave única según
    comun/sinonimos-parametros.js ; el .sf no cambia. MF.parametro(k).)
   (04/11/2026 10:12 : los productos de principios.js tienen también sus
    nombres — « comerciales » — : Incopack, pañal → absorbente.)
   (04/11/2026 : MF.aliasMeds() — los módulos V1 leen « nom », « date »…
    en los medicamentos V2 por alias invisibles ; el .sf no cambia.
    MF.profesional(código) → el nombre en claro.)
   (03/11/2026 : LAS PROCEDENCIAS — MF.procedencia() sigue las direcciones
    de « referencias » ; mesures/eventos/medicamentos ya no pierden la
    procedencia (leían « source » donde automática escribía « src »).
    La burbuja de versión: solo los números, una línea cada uno, + la matriz.)
   (06/10/2026 : TABLA DE ESTILOS — aplicaEstilos / estilo(rol,prop), alPaleta / alEstilos.
   (30/09/2026 : el 💾 escribe en la carpeta del paciente ; una sola función guarda.
    01/10/2026 : .sf — el .mf ha muerto —, courant MATRICULE.sf, copias en
    historial/MATRICULE_AAAA-MM-DD-HHhMMmSS.sf con la fecha que lleva el .sf ;
    ver « GUARDAR EN LA CARPETA »)
   MF.JS — la pièce commune des modules de Salufolio
   (P-H + Claude, 01/09/2026)

   DOCTRINE (P-H) : chaque fonction devient un PROGRAMME à part entière —
   Curvas, Cronología, Medicamentos, Radar… Ils ont le .mf en commun et
   ne communiquent pas entre eux. Le panal (ou Salufolio réduit à un
   lanceur) appelle celui dont on a besoin, avec le dossier en paramètre.

   CE QUI SE PASSE, C'EST LE MATRICULE, PAS LE FICHIER :
        curvas.html?mf=JMA8986
   Le module va chercher JMA8986.mf lui-même. Rien de lourd ne transite,
   et il n'y a qu'une vérité : le fichier sur le disque.

   Cette pièce est le SEUL savoir partagé : lire un .mf, y trouver les
   mesures, les médicaments, les événements. Le jour où le format évolue,
   un seul fichier à corriger.

   Un paramètre inconnu est ignoré poliment : le jour où un module voudra
   en dire davantage à un autre (« ouvre-toi sur cette date »), il
   ajoutera un paramètre, et les modules qui ne le comprennent pas
   s'ouvriront normalement. Le canal naîtra tout seul, sans réforme.
   ═══════════════════════════════════════════════════════════════════════ */

var MF = (function(){

  var datos=null, matricula=null, ruta=null, fichero=null, firmaCasa=null;   /* fichero : el nombre del .sf abierto (P-H, 03/12/2026) */

  /* ── les paramètres de l'adresse ── */
  function params(){
    var p={}, q=location.search.substring(1);
    if(!q) return p;
    q.split('&').forEach(function(t){
      var i=t.indexOf('=');
      if(i<0) p[decodeURIComponent(t)]=true;
      else p[decodeURIComponent(t.substring(0,i))]=decodeURIComponent(t.substring(i+1));
    });
    return p;
  }


  /* ══ OÙ SONT LES PATIENTS, selon où l'on est (P-H, 15/09) ══
     resumen/ est à un niveau de la racine ; adquisicion/manual/ à deux.
     « ../pacientes/ » ne peut donc pas valoir pour les deux.

     Avec un serveur, le chemin absolu tranche. Sans lui, on compte les
     tronçons de l'adresse pour savoir de combien il faut remonter. */
  function _raizPacientes(){
    if(location.protocol !== 'file:') return '/pacientes/';
    var partes = location.pathname.split('/').filter(Boolean);
    partes.pop();                                   /* le fichier */
    var i = partes.lastIndexOf('Salufolio');
    var hondo = (i >= 0) ? (partes.length - i - 1) : 1;
    var sube = '';
    for(var k = 0; k < hondo; k++) sube += '../';
    return sube + 'pacientes/';
  }

  /* ── charger le dossier ──
     v2 (P-H, 11/09) : « rien n'empêche la sélection manuelle comme elle
     est programmée » — mais le nom du fichier porte déjà la matricule,
     donc on accepte les deux :
         carga('APA0000', '../pacientes/APA0000/')          la matricule
         carga('APA0000_2026-09-02_….mf')                   le fichier
     Dans le second cas le dossier se déduit, et les deux ne peuvent
     plus se contredire. */
  /* ══════════════════════════════════════════════════════════════════
     EL ECO VIVE EN MEMORIA, NUNCA EN EL DISCO (P-H, 17/09/2026)

     « Moi ça ne me plaît pas du tout » — y tenía razón: cada campo
     figuraba DOS veces en el fichero.

         "paciente": { "nombre":"Ana", "matricula":"APA0000", … }
         "patient_name": "Ana Paciente Anonymo"      ← lo mismo
         "patient_label": "APA0000"            ← lo mismo
         "sip": "00000000"                     ← lo mismo

     El eco existía porque DIECISIETE programas leen « patient_label »,
     y no se rompen diecisiete de golpe. Pero no tenía por qué estar en
     el disco: el fichero es la VERDAD, el eco sólo una comodidad.

     Así que se pone al cargar y se quita al guardar. El disco queda
     limpio; los diecisiete leen lo que MF les da, sin saberlo. Y el día
     que ninguno lo lea, estas dos funciones se van sin dejar rastro.
     ══════════════════════════════════════════════════════════════════ */
  var ECO = [['matricula','patient_label'], ['sip','sip'], ['nhc','nhc'],
             ['cip_sns','cip_sns'], ['nacimiento','nacimiento'], ['sexo','sexo']];

  function ponEco(d){
    if(!d) return d;
    var P = d.paciente;
    /* un fichero de antes, sin bloque: se le hace uno */
    if(!P || typeof P !== 'object'){
      P = d.paciente = {};
      ECO.forEach(function(par){ if(d[par[1]]) P[par[0]] = d[par[1]]; });
      if(d.patient_name){
        var t = String(d.patient_name).trim().split(/\s+/);
        P.nombre = t[0] || '';
        P.apellidos = t.slice(1).join(' ');
      }
    }
    /* los apellidos de antes, en dos campos */
    if(!P.apellidos && (P.apellido1 || P.apellido2))
      P.apellidos = [P.apellido1, P.apellido2].filter(Boolean).join(' ');
    delete P.apellido1; delete P.apellido2;

    /* y el eco, para los diecisiete */
    ECO.forEach(function(par){ if(P[par[0]]) d[par[1]] = P[par[0]]; });
    var n = ((P.nombre||'') + ' ' + (P.apellidos||'')).trim();
    d.patient_name = n || P.matricula || '';
    return d;
  }

  function quitaEco(d){
    if(!d || !d.paciente) return d;
    /* lo que el bloque ya dice, no hace falta dos veces */
    ECO.forEach(function(par){
      if(d.paciente[par[0]] && par[1] !== 'sip') delete d[par[1]];
      else if(par[1] === 'sip' && d.paciente.sip) delete d[par[1]];
    });
    delete d.patient_name;
    delete d.patient_label;
    return d;
  }

  function carga(mat, carpeta){
    /* P-H, 01/10 : le courant s'appelle MATRICULE.sf, à la racine de
       pacientes/MATRICULE/. On accepte quand même :
         · un fichier nommé (APA0000_2026-09-15-18:52:11.sf, ou un vieux .mf) — tel quel ;
         · un nom sans extension (la casa passait APA0000_2026-09-18_00h01) —
           on charge alors le courant, MATRICULE.sf. */
    var m = matriculaDe(mat);
    if(m !== matricula){ carpetaH = null; carpetaMat = null; }   /* un autre patient : autre dossier */
    matricula = m;
    var dir = carpeta || (_raizPacientes() + m + '/');
    ruta = _tieneExtension(mat) ? dir + mat : dir + m + HIST.extension;
    return fetch(ruta)
      .then(function(r){ if(!r.ok) throw new Error('no se encuentra '+ruta); return r.json(); })
      .then(function(d){ datos=ponEco(d); try{ letreroDemo(); }catch(e){} return datos; });
  }

  /* le travail en cours reprend la main sur le fichier, s'il est du même
     dossier et plus récent — on prévient, on ne décide pas à sa place. */
  function reanuda(){
    var g=hayTrabajo();
    if(!g) return false;
    if(matricula && g.matricula && g.matricula!==matricula) return false;
    datos = g.datos;
    sucio = true;
    var b=document.getElementById('mf-guardar');
    if(b){ b.style.color='var(--warn,#e8a44a)'; b.textContent='💾*'; tip(b, palabra('sin_guardar')); }
    var f = g.fecha? new Date(g.fecha) : null;
    aviso('↩ Trabajo en curso recuperado' + (f? ' ('+f.toLocaleString()+')' : '') + ' — el 💾 lo escribe en el fichero');
    return true;
  }

  /* ── ce que les modules demandent le plus souvent ── */
  /* ══════════════════════════════════════════════════════════════════
     EL PERFIL DEL PACIENTE (P-H, 04/09) — está EN EL .mf, no fuera.
     El expediente se basta a sí mismo: se abre donde sea, y se sabe de
     quién es. Nombre, apellidos, SIP, matrícula, nacimiento, sexo.
     Todo módulo lo lee con MF.paciente() — para mostrarlo, imprimirlo,
     ponerlo en una receta.
     ══════════════════════════════════════════════════════════════════ */
  /* ══ v3 (P-H, 17/09/2026) : DOS CAMPOS, NO TRES ══
     « [nombre | prénom(s)] [apellidos | nom] »

     « apellido1 » y « apellido2 » suponían la costumbre española. Un
     francés lleva un nombre, y los vascos recitaban OCHO apellidos.
     Dos campos aguantan todo — « Michèle | Rogues de Fursac ».

     Y « etiqueta » es el nombre entero: nombre + apellidos. Si no hay
     ninguno, la matrícula — « sinon on ne sait plus où on est » (P-H). */
  function paciente(){
    if(!datos) return { matricula: matricula||'', etiqueta: matricula||'' };
    var p = datos.paciente || datos.perfil || {};

    var nom = p.nombre || datos.nombre || '';
    var ape = p.apellidos
           || [p.apellido1, p.apellido2].filter(Boolean).join(' ')
           || '';
    /* un fichero de antes: patient_name lo llevaba todo junto */
    if(!nom && !ape && datos.patient_name){
      var t = String(datos.patient_name).trim().split(/\s+/);
      nom = t[0] || '';
      ape = t.slice(1).join(' ');
    }
    var mat = p.matricula || datos.patient_label || datos.matricula
            || matricula || '';
    var entero = (nom + ' ' + ape).trim();

    return {
      matricula:  mat,
      nombre:     nom,
      apellidos:  ape,
      /* los dos de antes, para quien aún los lea */
      apellido1:  p.apellido1 || ape.split(/\s+/)[0] || '',
      apellido2:  p.apellido2 || ape.split(/\s+/).slice(1).join(' ') || '',
      etiqueta:   entero || p.etiqueta || mat,
      sip:        p.sip        || datos.sip || '',
      nhc:        p.nhc        || datos.nhc || '',
      cip_sns:    p.cip_sns    || datos.cip_sns || '',
      nacimiento: p.nacimiento || datos.nacimiento || datos.birth || '',
      sexo:       p.sexo       || datos.sexo || datos.sex || '',
      version:    datos.version || '',
      creado:     datos.creado || '',
      modificado: (datos.historial && datos.historial.modificacion || []).length
                  ? datos.historial.modificacion.slice(-1)[0].fecha : ''
    };
  }

  /* écrire le profil dans le dossier — c'est là qu'il vit */
  function ponPaciente(p){
    if(!datos) return;
    datos.paciente = Object.assign(datos.paciente||{}, p||{});
    tocado();
  }

  /* ── LES MESURES, à plat et triées par date ──
     Le vrai format de Salufolio (vu dans un .sf le 01/09) :
         "mesures": [ { "date":"2012-09-12",
                        "vals": { "hemoglobina":13.7, "vcm":92.9, … },
                        "source":"…", "pdf_id":"PDF004" }, … ]
     Une entrée par prise de sang, tous ses paramètres dedans. On les
     étale : une ligne par valeur. Les autres formes restent acceptées —
     un .sf plus ancien ou d'ailleurs se lit quand même. */
  function mesures(filtro){
    if(!datos) return [];
    var out=[];
    var M = datos.mesures || datos.medidas || datos.measures || [];
    if(Array.isArray(M)){
      M.forEach(function(m){
        var f = m.date || m.fecha || '';
        var V = m.vals || m.valores || m.values;
        if(V && typeof V==='object'){
          /* la forme de Salufolio : une prise, plusieurs paramètres */
          Object.keys(V).forEach(function(c){
            var val=V[c];
            out.push({ fecha:f, clave:c,
                       valor: (val && typeof val==='object')? (val.valor!==undefined?val.valor:val.value) : val,
                       unidad:(val && typeof val==='object')? (val.unidad||val.unit||'') : '',
                       fuente: procedencia(m), pdf: m.pdf_id || '' });
          });
        } else {
          out.push(norm(m));   /* une ligne = une valeur */
        }
      });
    } else {
      Object.keys(M).forEach(function(k){
        var v=M[k];
        if(Array.isArray(v)) v.forEach(function(m){ var n=norm(m); if(!n.clave) n.clave=k; out.push(n); });
        else if(v && typeof v==='object'){
          Object.keys(v).forEach(function(c){
            var val=v[c];
            out.push({ fecha:k, clave:c,
                       valor:(val&&typeof val==='object')?(val.valor!==undefined?val.valor:val.value):val,
                       unidad:(val&&typeof val==='object')?(val.unidad||val.unit||''):'' , fuente:'' });
          });
        }
      });
    }
    out = out.filter(function(m){ return m.fecha && m.clave && m.valor!==undefined && m.valor!==null && m.valor!==''; });
    if(filtro) out = out.filter(function(m){ return m.clave===filtro; });
    out.sort(function(a,b){ return a.fecha < b.fecha ? -1 : a.fecha > b.fecha ? 1 : 0; });
    return out;
  }
  function norm(m){
    return { fecha: m.date||m.fecha||m.f||'', clave: m.clave||m.key||m.nombre||m.parametro||'',
             valor: (m.valor!==undefined)?m.valor:(m.value!==undefined?m.value:m.v),
             unidad: m.unidad||m.unit||m.u||'', fuente: procedencia(m) };
  }

  /* ══════════════════════════════════════════════════════════════════
     LAS PROCEDENCIAS (P-H, 03/11/2026)

     « rien que dans un ICU on répète 16 fois le même nom d'hôpital »

     Un dato ya no lleva el hospital en claro: lleva su DIRECCIÓN,
     « prc_id »: "PRC002". Aquí se siguen los enlaces — doctrina de 1966,
     la dirección se resuelve en UN sitio, no en cada programa:

        PRC002 → { centro:CNT001, servicio:SER003, profesional:PRO001 }
        CNT001 → HOSPITAL GENERAL DE CASTELLON
        SER003 → Neumología
        PRO001 → Dr. X
                 ⇒ « HOSPITAL GENERAL DE CASTELLON — Neumología — Dr. X »

     Se llama « procedencia », no « fuente »: « fuente » es A·X·P·S, cómo
     entró el dato (P-H: evitar al máximo los sinónimos). El campo
     « fuente » que devuelven mesures()/eventos()/medicamentos() conserva
     su nombre para no romper los módulos que lo leen.

     Acepta un dato entero o un código. Un dato de antes, sin prc_id,
     se lee igual: source, src, fuente, origen — en este orden.
     (03/11 : automática escribía « src » en medidas y eventos, y aquí se
     leía « source »: la procedencia salía VACÍA en los módulos.)

     MF.procedencia(x, true) devuelve las partes por separado:
       { centro, servicio, profesional, texto }
     ══════════════════════════════════════════════════════════════════ */
  /* LOS REGISTROS COMO ACONTECIMIENTOS (P-H, 05/11/2026 : « ajouter Infirmería », « les vaccins à part ») — vacunaciones, NANDA, NIC :
     tablas datadas del .sf que el gantt no leía. La lista de tablas vive en comun/especialidades.js (« registros »). */
  function eventosRegistros(d){
    var Rg = (window.SF_ESPECIALIDADES && SF_ESPECIALIDADES.registros) || [], out = [];
    if(!d) return out;
    Rg.forEach(function(r){
      var L = d[r.tabla], C = d[r.catalogo] || {}; if(!Array.isArray(L)) return;
      var tx = (r.texto || {})[LANG_SF] || (r.texto || {}).es || '';
      L.forEach(function(x){ if(!x || !x.fecha) return;
        var nom = (C && typeof C === 'object' && !Array.isArray(C) && C[x.codigo]) || x.codigo || '';
        out.push({ date: x.fecha, type: r.tipo || '', title: String(nom), text: tx + (x.codigo ? ' · ' + x.codigo : ''), pdf_id: x.pdf_id || '', _esp: r.especialidad, _registro: r.tabla });
      });
    });
    return out;
  }
  function procedencia(x, partes){
    var vacio = { centro:'', servicio:'', profesional:'', texto:'' };
    if(!x) return partes ? vacio : '';
    var id = (typeof x === 'string') ? x : (x.prc_id || '');
    if(id && /^PRC\d+$/.test(id)){
      var R = (datos && datos.referencias) || {};
      var p = (R.procedencias || {})[id];
      if(p){
        var pr = (R.profesionales || {})[p.profesional];
        var o = { centro:      (R.centros   || {})[p.centro]   || '',
                  servicio:    (R.servicios || {})[p.servicio] || '',
                  profesional: pr ? (typeof pr === 'string' ? pr : (pr.nombre || '')) : '' };
        o.texto = [o.centro, o.servicio, o.profesional].filter(Boolean).join(' — ');
        return partes ? o : o.texto;
      }
      /* un código que no está en la tabla: se dice tal cual, no se calla */
      return partes ? Object.assign({}, vacio, {texto:id}) : id;
    }
    var t = (typeof x === 'string') ? x
          : (x.source || x.src || x.fuente || x.origen || '');
    /* « fuente » puede ser una letra A·X·P·S: eso no es una procedencia */
    if(/^[AXPS]$/.test(t)) t = '';
    return partes ? Object.assign({}, vacio, {texto:t}) : t;
  }

  /* DE DÓNDE VIENE UN VALOR, en una línea corta (P-H, 10/11/2026 : la burbuja de cada punto de curva) :
     « servicio — centro » de su procedencia ; si no, la fuente del expediente (fuentes[src_id]) ; si no, su « source ». */
  function procedenciaMedida(m){
    if(!m) return '';
    var p = procedencia(m, true);
    var t = [p.servicio, p.centro].filter(Boolean).join(' — ');
    if(t) return t;
    var F = (datos && datos.fuentes) || {}, f = m.src_id && F[m.src_id];
    if(f) return typeof f === 'string' ? f : (f.nombre || f.etiqueta || '');
    return p.texto || '';
  }

  /* un profesional por su código (PRO003) → su nombre en claro */
  function profesional(cod){
    if(!cod) return '';
    var T = (datos && datos.referencias && datos.referencias.profesionales) || {};
    var p = T[cod];
    if(!p) return '';
    return typeof p === 'string' ? p : (p.nombre || '');
  }

  /* ══════════════════════════════════════════════════════════════════
     LOS ALIAS INVISIBLES (P-H, 04/11/2026)

     « Il ne faut pas toucher, sauf erreur, à la structure du sf, mais
       plutôt au niveau des modules. »

     Tratamientos (V1) lee m.nom, m.date, m.statut… ; la adquisición (V2)
     escribe nombre, desde, estado… La tabla comun/alias-campos.js dice
     cuál es cuál, y aquí se pone en CADA DATO un alias:

        m.nom       lee m.nombre      escribe m.nombre
        m.date_fin  lee m.hasta       escribe m.hasta
        m.source    lee la procedencia en claro (MF.procedencia)

     Los alias NO SON ENUMERABLES: JSON.stringify no los ve, el .sf se
     guarda tal cual, en su forma V2. Un dato que ya tiene su campo V1
     (expediente antiguo) no se toca. Se puede llamar cuantas veces se
     quiera: un alias ya puesto no se vuelve a poner.
     ══════════════════════════════════════════════════════════════════ */
  function aliasMeds(lista){
    var T = (typeof SF_ALIAS !== 'undefined') && SF_ALIAS.medicaments;
    if(!T || !Array.isArray(lista)) return lista || [];
    var marca = T.marca_v2 || 'nombre';
    var A = T.alias || {}, L = T.lectura || {};
    function propio(o, k, v){
      Object.defineProperty(o, k, { value:v, writable:true, enumerable:true, configurable:true });
    }
    lista.forEach(function(m){
      if(!m || typeof m !== 'object' || !Object.prototype.hasOwnProperty.call(m, marca)) return;
      Object.keys(A).forEach(function(v1){
        if(Object.prototype.hasOwnProperty.call(m, v1)) return;   /* ya está (alias o propio) */
        var v2 = A[v1];
        Object.defineProperty(m, v1, { enumerable:false, configurable:true,
          get: function(){ return this[v2]; },
          set: function(x){ this[v2] = x; } });
      });
      Object.keys(L).forEach(function(v1){
        if(Object.prototype.hasOwnProperty.call(m, v1)) return;
        var r = L[v1];
        Object.defineProperty(m, v1, { enumerable:false, configurable:true,
          get: function(){
            var x = this[r.campo];
            if(!x) return undefined;
            return r.como === 'procedencia' ? (procedencia(this) || x) : x;
          },
          /* si el módulo escribe, su valor pasa a ser un campo propio */
          set: function(x){ propio(this, v1, x); } });
      });
    });
    return lista;
  }


  /* ══ EL NÚMERO DE UN PDF — una sola regla, un solo sitio (P-H, 05/11/2026) ══
     La tabla pdfs lleva un contador (pdfs.contador, clave nueva).
     ALTA  : el fichero ya está en la tabla → su número ; si no, el primer hueco « PDFnnn":"" » ;
             si no hay hueco, contador + 1. « Pourquoi creuser des trous dans un cimetière
             alors qu'il y a des trous libres ? »
     BAJA  : solo cuando ningún dato del expediente cita ya el número ; entonces « PDFnnn":"" ».
     « PDF ABSENT.pdf » no es un hueco : hay datos, falta el fichero.
     Sin contador (expedientes antiguos) : nace con el número más alto de la tabla.
     La automática, la asistida, la manual y el Comparador llaman aquí ; el registro del
     navegador (mt_sources_pdf) ya no da ningún número. */
  var PDF_RX = /^PDF(\d+)$/;
  function _pdfTabla(d){
    if(!d.pdfs || typeof d.pdfs !== 'object') d.pdfs = { directorio:'', archivos:{} };
    if(!d.pdfs.archivos || typeof d.pdfs.archivos !== 'object') d.pdfs.archivos = {};
    return d.pdfs;
  }
  function pdfContador(p){
    var max = 0;
    Object.keys(p.archivos || {}).forEach(function(k){ var m = PDF_RX.exec(k); if(m && +m[1] > max) max = +m[1]; });
    if(typeof p.contador !== 'number' || !(p.contador >= max)) p.contador = max;
    return p.contador;
  }
  /* el número que toca, sin escribir el nombre : el primer hueco, o contador + 1 (reservado) */
  function pdfNumero(p){
    if(!p.archivos) p.archivos = {};
    pdfContador(p);
    var huecos = Object.keys(p.archivos).filter(function(k){ return PDF_RX.test(k) && p.archivos[k] === ''; })
                   .sort(function(a, b){ return +PDF_RX.exec(a)[1] - +PDF_RX.exec(b)[1]; });
    if(huecos.length) return huecos[0];
    p.contador += 1;
    return 'PDF' + String(p.contador).padStart(3, '0');
  }
  function pdfAlta(d, nombre){
    d = d || datos; if(!d || !nombre) return null;
    var p = _pdfTabla(d), A = p.archivos, ya = null;
    Object.keys(A).forEach(function(k){ if(!ya && A[k] === nombre) ya = k; });
    if(ya){ if(typeof p.contador !== 'number'){ pdfContador(p); tocado(); } return ya; }
    var id = pdfNumero(p);
    A[id] = nombre;
    tocado();
    return id;
  }
  /* cuántas veces el expediente cita el número (valor o clave exactamente igual), fuera de la tabla pdfs */
  function pdfCitas(d, id){
    d = d || datos; var n = 0;
    (function anda(x){
      if(Array.isArray(x)){ x.forEach(anda); return; }
      if(x && typeof x === 'object'){ Object.keys(x).forEach(function(k){ if(k === id) n++; anda(x[k]); }); return; }
      if(x === id) n++;
    })(Object.keys(d || {}).filter(function(k){ return k !== 'pdfs'; }).map(function(k){ return d[k]; }));
    return n;
  }
  function pdfBaja(d, id){
    d = d || datos; if(!d || !PDF_RX.test(id || '')) return { ok:false, citas:0 };
    var p = _pdfTabla(d);
    if(!(id in p.archivos)) return { ok:false, citas:0 };
    var n = pdfCitas(d, id);
    if(n > 0) return { ok:false, citas:n };
    pdfContador(p);
    p.archivos[id] = '';
    tocado();
    return { ok:true, citas:0 };
  }

  /* ¿CRÓNICO? (P-H, 05/11/2026) — una sola pregunta, un solo sitio : « cronico » vale true (la adquisición, el .sf)
     o « duracion » vale -1 (la ventana Editar de Medicamentos : « Crónica », antes « Sin límite »). */
  function esCronico(m){ return !!m && (m.cronico === true || String(m.duracion) === '-1'); }
  /* un medicamento CREADO por un módulo V1 en un expediente V2 nace en forma V2 (nombre, estado, desde…) ;
     solo el nuevo : los datos que ya existen no se tocan. */
  function medNuevo(o, lista){
    var T = (typeof SF_ALIAS !== 'undefined') && SF_ALIAS.medicaments;
    if(!T || !o || !Array.isArray(lista)) return o;
    var marca = T.marca_v2 || 'nombre', A = T.alias || {};
    if(!lista.some(function(m){ return m && Object.prototype.hasOwnProperty.call(m, marca); })) return o;
    var n = {};
    Object.keys(o).forEach(function(k){ var v2 = A[k]; if(v2 && !Object.prototype.hasOwnProperty.call(o, v2) && n[v2] === undefined) n[v2] = o[k]; else if(!v2) n[k] = o[k]; });
    return aliasMeds([n])[0];
  }

  /* la liste des paramètres présents, avec leur nombre de mesures */
  /* ══════════════════════════════════════════════════════════════════
     LAS MEDIDAS CON SU CLAVE ÚNICA (P-H, 04/11/2026)

     « Le .sf garde une seule clé par paramètre ; les synonymes vivent
       dans une table extérieure. »                       — P-H, 28/10
     « Il ne faut pas toucher, sauf erreur, à la structure du sf, mais
       plutôt au niveau des modules. »                    — P-H, 04/11

     El .sf guarda los nombres tal como los imprime cada laboratorio
     (« CREATININA (SANGRE) », « FILTRADO GLOM.ESTIMADO CKD-EPI »…).
     mesuresCanon(d) devuelve las MISMAS tomas, con la MISMA forma
     ({date, vals, unidades, pdf_id…}), pero cada valor bajo su clave
     única, según comun/sinonimos-parametros.js :
       · un nombre que la tabla no conoce se queda como está ;
       · un % bajo una clave absoluta pasa a su gemela, y al revés ;
       · « 151/75 » se reparte en dos claves (tabla « partir ») ;
       · lo que la IA leyó por error (tabla « ignorar ») se aparta ;
       · la misma medida repetida — mismo día, misma clave, mismo valor :
         dos informes que copian el mismo análisis — cuenta UNA vez ;
       · dos valores distintos de una clave en la misma toma (« (2ª) »)
         dan dos tomas el mismo día.
     Cada toma lleva además « impresos » {clave: nombre impreso} : la
     burbuja puede decir de qué fórmula viene un filtrado.
     Sin la tabla o sin el motor (equivalencias.js) : las tomas tal cual.
     Nada se escribe : es una lectura.
     ══════════════════════════════════════════════════════════════════ */
  var _CANON = { datos:null, n:-1, v:null, out:null };
  function _tablaSinonimos(){
    var T = window.SF_SINONIMOS_PARAMETROS, E = window.SF_EQUIV;
    if(!T || !E) return null;
    if(T._registrada !== T.version){
      E.registra('parametros', T.parametros || {}, T.equivalencia || {});
      var norma = (T.equivalencia || {}).normaliza;
      E.registra('parametros_ignorar', { ignorar:{ impresos:T.ignorar || [] } }, { alias:'impresos', normaliza:norma });
      Object.keys(T.segun_grupo || {}).forEach(function(g){
        var S = T.segun_grupo[g], t = {};
        Object.keys(S).forEach(function(n){ (t[S[n]] = t[S[n]] || { impresos:[] }).impresos.push(n); });
        E.registra('parametros@' + g.toLowerCase(), t, { canonico:'_clave', alias:'impresos', normaliza:norma });
      });
      T._registrada = T.version;
    }
    return T;
  }
  function mesuresCanon(d){
    d = d || datos;
    if(!d) return [];
    var M = d.mesures || d.medidas || d.measures || [];
    if(!Array.isArray(M)) return M;
    var T = _tablaSinonimos(); if(!T) return M;
    if(_CANON.datos === d && _CANON.n === M.length && _CANON.v === T.version) return _CANON.out;
    var E = window.SF_EQUIV, P = T.parametros || {}, PA = T.partir || {}, visto = {}, out = [];
    M.forEach(function(m){
      var V = m.vals || m.valores || m.values;
      if(!V || typeof V !== 'object'){ out.push(m); return; }
      var U = m.unidades || {}, g = String(m.grupo || '').toLowerCase(), f = m.date || m.fecha || '';
      var tomas = [];
      function nueva(){ var t = Object.assign({}, m); t.vals = {}; t.unidades = {}; t.impresos = {}; tomas.push(t); return t; }
      function pon(k, v, u, imp){
        var firma = f + '|' + k + '|' + v;
        if(visto[firma]) return;
        visto[firma] = 1;
        var t = tomas.filter(function(x){ return !(k in x.vals); })[0] || nueva();
        t.vals[k] = v; if(u) t.unidades[k] = u; t.impresos[k] = imp;
      }
      nueva();
      Object.keys(V).forEach(function(n){
        var v = V[n], u = U[n] || '';
        if(E.clase('parametros_ignorar', n)) return;
        var k = (g && E.canonico('parametros@' + g, n)) || E.canonico('parametros', n);
        if(!k){ pon(n, v, u, n); return; }
        var e = P[k] || {};
        if(e.si_porcentaje && /%/.test(u)) k = e.si_porcentaje;
        else if(e.si_absoluto && u && !/%/.test(u)) k = e.si_absoluto;
        var pa = PA[k];
        if(pa && typeof v === 'string' && v.indexOf(pa.separador) >= 0){
          v.split(pa.separador).forEach(function(x, i){
            var c = (pa.en || [])[i], num = parseFloat(String(x).replace(',', '.'));
            if(c && !isNaN(num)) pon(c, num, u, n);
          });
          return;
        }
        pon(k, v, u, n);
      });
      tomas.forEach(function(t){ if(Object.keys(t.vals).length) out.push(t); });
    });
    _CANON = { datos:d, n:M.length, v:T.version, out:out };
    return out;
  }
  /* lo que la tabla sabe de una clave : grupo, unidad, curva, etiqueta en la lengua de la casa */
  function parametro(k){
    var T = window.SF_SINONIMOS_PARAMETROS, e = T && (T.parametros || {})[k];
    if(!e) return null;
    var et = e.etiqueta || {};
    return { clave:k, grupo:e.grupo || '', unidad:e.unidad || '', curva:e.curva !== false,
             etiqueta: et[LANG_SF] || et.es || k };
  }
  function parametros(){ var T = window.SF_SINONIMOS_PARAMETROS; return Object.keys((T && T.parametros) || {}); }

  function claves(){
    var c={};
    mesures().forEach(function(m){ c[m.clave]=(c[m.clave]||0)+1; });
    return Object.keys(c).sort(function(a,b){ return c[b]-c[a]; })
      .map(function(k){ return {clave:k, n:c[k]}; });
  }

  /* les événements : { fecha, texto, tipo, fuente } */
  function eventos(){
    if(!datos) return [];
    var E = datos.events || datos.eventos || datos.historial || [];
    if(!Array.isArray(E)) E = Object.keys(E).map(function(k){
      var v=E[k]; return (typeof v==='object')? Object.assign({fecha:k}, v) : {fecha:k, texto:v};
    });
    return E.map(function(e){
      return { fecha: e.date||e.fecha||'', titulo: e.title||e.titulo||'',
               texto: e.text||e.texto||e.descripcion||'',
               tipo: e.type||e.tipo||'', fuente: procedencia(e), pdf: e.pdf_id||'' };
    }).filter(function(e){ return e.fecha; })
      .sort(function(a,b){ return a.fecha < b.fecha ? -1 : 1; });
  }

  /* les médicaments */
  function medicamentos(){
    if(!datos) return [];
    var M = datos.medicaments || datos.medicamentos || datos.meds || [];
    if(!Array.isArray(M)) M = Object.keys(M).map(function(k){
      var v=M[k]; return (typeof v==='object')? Object.assign({nombre:k}, v) : {nombre:k, dosis:v};
    });
    return M.map(function(m){
      return { nombre: m.nom||m.nombre||m.name||'', dosis: m.dose||m.dosis||'',
               frecuencia: m.frequence||m.frecuencia||'',
               estado: m.statut||m.estado||'',
               desde: m.date||m.desde||m.inicio||'', hasta: m.date_fin||m.hasta||m.fin||'',
               fuente: procedencia(m), pdf: m.pdf_id||'' };
    });
  }

  /* ══════════════════════════════════════════════════════════════════
     L'ENREGISTREMENT (P-H, 01/09 : « NO OLVIDAR IMPORTANTE »)

     Un module comme Medicamentos ne fait pas que regarder : il CRÉE et
     il MODIFIE. Il faut donc écrire le .mf — et l'écriture est
     centralisée ici, comme la lecture : un seul endroit qui sait le
     faire, tous les modules l'appellent.

         MF.tocado()   — le module signale qu'il a modifié quelque chose
         MF.guarda()   — écrit le .mf

     Le navigateur ne peut pas écrire dans un fichier sans permission.
     On désigne donc le fichier une fois (showSaveFilePicker), et les
     enregistrements suivants écrivent dedans sans plus rien demander —
     exactement comme le 💾 du panneau du panal. Repli sur le
     téléchargement pour les navigateurs qui ne savent pas.
     ══════════════════════════════════════════════════════════════════ */
  var carpetaH=null, carpetaMat=null, sucio=false, enMarco=false;

  /* ══ LA MÉMOIRE DE TRAVAIL (idée de P-H, 02/09) ══
     Chaque modification s'écrit AUSSITÔT dans le localStorage. Ainsi on
     passe d'un module à l'autre, on ferme l'onglet, on revient demain :
     le travail est là. Rien ne se perd entre deux 💾.
     Le 💾, lui, verse cette mémoire dans le fichier du disque — et ce
     geste-là reste le vôtre, car un navigateur n'écrit jamais sur le
     disque sans qu'on le lui demande. */
  var CLAVE_TRABAJO = 'mf_trabajo';

  function tocado(){
    /* dans le cadre : on rend la main au lanceur, qui tient le fichier */
    if(enMarco){
      try{ parent.postMessage({de:'modulo', tipo:'tocado', datos:datos}, '*'); }catch(e){}
      return;
    }
    sucio=true;
    guardaTrabajo();
    var b=document.getElementById('mf-guardar');
    if(b){ b.style.color='var(--warn,#e8a44a)'; tip(b, palabra('sin_guardar')); b.textContent='💾*'; }
    /* ══ v6 (P-H) — L'ÉCRITURE AUTOMATIQUE ══
       La PREMIÈRE fois, il faut désigner le fichier : c'est le 💾, et le
       navigateur ne permet rien d'autre. Mais une fois qu'on le connaît,
       on écrit tout seul à chaque modification — plus d'astérisque, plus
       d'insulte en sortant, plus rien à quoi penser.
       On laisse passer un instant pour ne pas écrire dix fois pendant
       qu'une fiche se remplit. */
    if(carpetaH){
      clearTimeout(_autoT);
      _autoT = setTimeout(function(){ guarda(null, true); }, 900);
    }
  }
  var _autoT=null;

  function guardaTrabajo(){
    if(!datos) return;
    try{
      localStorage.setItem(CLAVE_TRABAJO, JSON.stringify({
        matricula: matricula,
        fecha: new Date().toISOString(),
        datos: datos
      }));
    }catch(e){ /* mémoire pleine : on continue, le 💾 reste possible */ }
  }

  function hayTrabajo(){
    try{
      var g=JSON.parse(localStorage.getItem(CLAVE_TRABAJO)||'null');
      return (g && g.datos)? g : null;
    }catch(e){ return null; }
  }

  function olvidaTrabajo(){
    try{ localStorage.removeItem(CLAVE_TRABAJO); }catch(e){}
  }
  function limpio(){
    sucio=false;
    var b=document.getElementById('mf-guardar');
    if(b){ b.style.color=''; tip(b, palabra('guardar')); b.textContent='💾'; }
  }
  function hayCambios(){ return sucio; }

  /* ══════════════════════════════════════════════════════════════════
     GUARDAR EN LA CARPETA DEL PACIENTE — UN SOLO .sf, EL RESTO EN historial
     (P-H, 30/09/2026 ; mis à jour le 01/10/2026)

     La regla :
         pacientes/APA0000/APA0000.sf              ← el courant, nom fixe, SANS suffixe
         pacientes/APA0000/historial/APA0000_2026-09-15-18h52m11.sf
                                                    ← les états d'avant, nommés d'après
                                                      la date que porte le .sf lui-même
     Et PAS D'AUTRES FICHIERS dans le dossier du patient.

     Le navigateur ne peut écrire dans un dossier que si on le lui a
     désigné : showDirectoryPicker, UNE fois par patient (le navigateur
     retient le dossier). Pas de serveur. Chrome, Edge et Brave savent ;
     Firefox non — on le dit dès l'ouverture, on ne télécharge plus rien
     dans Descargas.

     Avant d'écraser le courant, on copie l'ancien état dans historial/,
     on VÉRIFIE la copie, et seulement alors on écrit. Rien n'est jamais
     supprimé. Le nom de la copie porte la date de CET ÉTAT, lue dans le
     .sf (historial.creacion / modificacion / actualizacion) ; à défaut,
     la date du disque.

     Tout ce qui peut changer est dans HIST et TXT_HIST, pas dans le code.
     ══════════════════════════════════════════════════════════════════ */
  var HIST = {
    carpeta : 'historial',          /* nom du sous-dossier des sauvegardes (P-H, 01/10 : minuscules) */
    extension : '.sf',              /* ce qu'on ÉCRIT : Salufolio = .sf, le .mf est mort */
    extensiones_lectura : ['.sf', '.mf'],   /* ce qu'on sait LIRE — retirer '.mf' quand le ménage est fait */
    zona : 'Europe/Madrid',         /* fuseau, si le nom doit venir du disque faute de date dans le .sf */
    sep_hora : 'h', sep_min : 'm',  /* en el NOMBRE del fichero : 17h41m25 (el navegador rechaza « : » — P-H, 01/10) */
    conservar_dias : 7, conservar_minimo : 5, carpeta_archivo : 'archivo',   /* las copias viejas, aparte (P-H, 01/10) */
    minutos_entre_copias : 30,      /* l'écriture auto ne sème pas une copie à chaque frappe */
    bd : 'sf_carpetas',             /* IndexedDB : où le navigateur retient le dossier */
    almacen : 'manijas'
  };
  var TXT_HIST = {
    es : { archivadas : ' · {n} copias viejas a {arch}/', archivadas_1 : ' · {n} copia vieja a {arch}/',
           sin_api : 'Este navegador no puede guardar en la carpeta del paciente. Use Chrome, Edge o Brave.',
           guardado : '💾 Guardado en {carpeta}', copia : ' · copia anterior en {hist}/{nombre}',
           sin_permiso : 'Pulse 💾 para confirmar el permiso de escritura en la carpeta del paciente.',
           cancelado : 'Guardado cancelado: no se eligió carpeta.',
           fallo : 'No se pudo guardar: {msg}. Sus cambios siguen en la memoria de trabajo.',
           varios : '⚠ Hay {n} ficheros de expediente en la carpeta del paciente: solo debería haber uno.' },
    fr : { archivadas : ' · {n} copies anciennes vers {arch}/', archivadas_1 : ' · {n} copie ancienne vers {arch}/',
           sin_api : 'Ce navigateur ne sait pas enregistrer dans le dossier du patient. Utilisez Chrome, Edge ou Brave.',
           guardado : '💾 Enregistré dans {carpeta}', copia : ' · copie précédente dans {hist}/{nombre}',
           sin_permiso : 'Cliquez sur 💾 pour confirmer la permission d’écriture dans le dossier du patient.',
           cancelado : 'Enregistrement annulé : aucun dossier choisi.',
           fallo : 'Enregistrement impossible : {msg}. Vos modifications restent dans la mémoire de travail.',
           varios : '⚠ Il y a {n} fichiers d’expediente dans le dossier du patient : il ne devrait y en avoir qu’un.' },
    en : { archivadas : ' · {n} old copies moved to {arch}/', archivadas_1 : ' · {n} old copy moved to {arch}/',
           sin_api : 'This browser cannot save into the patient folder. Use Chrome, Edge or Brave.',
           guardado : '💾 Saved in {carpeta}', copia : ' · previous copy in {hist}/{nombre}',
           sin_permiso : 'Click 💾 to confirm write permission for the patient folder.',
           cancelado : 'Save cancelled: no folder chosen.',
           fallo : 'Could not save: {msg}. Your changes are still in the working memory.',
           varios : '⚠ There are {n} record files in the patient folder: there should be only one.' },
    ca : { archivadas : ' · {n} còpies antigues a {arch}/', archivadas_1 : ' · {n} còpia antiga a {arch}/',
           sin_api : 'Aquest navegador no pot desar a la carpeta del pacient. Useu Chrome, Edge o Brave.',
           guardado : '💾 Desat a {carpeta}', copia : ' · còpia anterior a {hist}/{nombre}',
           sin_permiso : 'Premeu 💾 per confirmar el permís d’escriptura a la carpeta del pacient.',
           cancelado : 'Desat cancel·lat: no s’ha triat cap carpeta.',
           fallo : 'No s’ha pogut desar: {msg}. Els canvis resten a la memòria de treball.',
           varios : '⚠ Hi ha {n} fitxers d’expedient a la carpeta del pacient: només n’hi hauria d’haver un.' }
  };
  function txH(clave, v){
    var t = TXT_HIST[LANG_SF] || TXT_HIST.es;
    clave = clavePlural(TXT_HIST, LANG_SF, clave, v);
    var s = t[clave] || TXT_HIST.es[clave] || clave;
    Object.keys(v||{}).forEach(function(k){ s = s.split('{'+k+'}').join(v[k]); });
    return s;
  }

  /* les extensions qu'on sait lire, depuis la table : « .sf » → « sf » */
  function _extLectura(){
    return HIST.extensiones_lectura.map(function(e){ return e.replace(/^\./,''); });
  }
  function _reExtension(){
    return new RegExp('\\.(' + _extLectura().join('|') + '|json)$', 'i');
  }
  function _tieneExtension(nombre){ return _reExtension().test(nombre||''); }

  /* la matricule que porte un nom de fichier : APA0000, APA0000.sf et
     APA0000_2026-09-15-18:52:11.sf sont du même patient.
     (matricule = capitales du prénom + du nom + 4 derniers chiffres du SIP) */
  function matriculaDe(nombre){
    var m = /^([A-Za-z]{2,4}\d{3,6})(?:_|\.|$)/.exec(nombre||'');
    return m ? m[1] : String(nombre||'').replace(_reExtension(),'');
  }

  /* AAAA-MM-DD-HH:MM:SS — le format des dates DANS le .sf (SF_PLANTILLA.sello) */
  var RE_SELLO = /^\d{4}-\d{2}-\d{2}-\d{2}:\d{2}:\d{2}$/;

  /* faute de date dans le fichier, la date du disque, au même format */
  function selloDisco(ms){
    return new Intl.DateTimeFormat('sv-SE', { timeZone:HIST.zona,
      year:'numeric', month:'2-digit', day:'2-digit',
      hour:'2-digit', minute:'2-digit', second:'2-digit' })
      .format(new Date(ms)).replace(' ', '-');
  }

  /* LA DATE DE CET ÉTAT, lue dans le .sf lui-même (P-H, 01/10) :
     la plus récente de historial.creacion et de toutes les dates de
     historial.modificacion / historial.actualizacion. Sinon, le disque. */
  function fechaDelEstado(txt, msDisco){
    try{
      var d = JSON.parse(txt), h = d && d.historial, c = [];
      if(h){
        if(RE_SELLO.test(h.creacion || '')) c.push(h.creacion);
        ['modificacion','actualizacion'].forEach(function(k){
          (Array.isArray(h[k]) ? h[k] : []).forEach(function(e){
            if(e && RE_SELLO.test(e.fecha || '')) c.push(e.fecha);
          });
        });
      }
      if(c.length){ c.sort(); return c[c.length-1]; }
    }catch(e){}
    return selloDisco(msDisco);
  }

  /* 2026-09-16-17:41:25 → 2026-09-16-17h41m25 : un nom de fichier sans « : » */
  function selloEnNombre(z){
    return String(z).replace(/-(\d{2}):(\d{2}):(\d{2})$/, '-$1' + HIST.sep_hora + '$2' + HIST.sep_min + '$3');
  }

  /* le navigateur retient le dossier de chaque patient */
  function _bdHist(){
    return new Promise(function(ok, ko){
      var q = indexedDB.open(HIST.bd, 1);
      q.onupgradeneeded = function(){ q.result.createObjectStore(HIST.almacen); };
      q.onsuccess = function(){ ok(q.result); };
      q.onerror = function(){ ko(q.error); };
    });
  }
  function _recuerdaCarpeta(mat, h){
    return _bdHist().then(function(d){
      d.transaction(HIST.almacen, 'readwrite').objectStore(HIST.almacen).put(h, mat);
    }).catch(function(){});
  }
  function _recuperaCarpeta(mat){
    return _bdHist().then(function(d){
      return new Promise(function(ok){
        var r = d.transaction(HIST.almacen).objectStore(HIST.almacen).get(mat);
        r.onsuccess = function(){ ok(r.result || null); };
        r.onerror = function(){ ok(null); };
      });
    }).catch(function(){ return null; });
  }

  /* la carpeta del patient : celle qu'on connaît, celle que le navigateur
     retient, ou — seulement si un geste de l'utilisateur l'autorise — on
     la lui demande. Sans permission d'écriture, on rend null. */
  async function _carpetaPaciente(puedePreguntar){
    /* la carpeta retenida es de UN patient : si on a changé de patient, on l'oublie */
    if(carpetaMat !== matricula){ carpetaH = null; _ultimaCopia = null; }
    var h = carpetaH, nueva = false;
    if(!h) h = await _recuperaCarpeta(matricula);
    if(!h && puedePreguntar){
      h = await window.showDirectoryPicker({ mode:'readwrite' });
      nueva = true;
    }
    if(!h) return null;
    if(h.queryPermission){
      var p = await h.queryPermission({ mode:'readwrite' });
      if(p !== 'granted'){
        if(!puedePreguntar) return null;
        p = await h.requestPermission({ mode:'readwrite' });
        if(p !== 'granted') return null;
      }
    }
    carpetaH = h; carpetaMat = matricula;
    if(nueva) _recuerdaCarpeta(matricula, h);
    return h;
  }

  /* ══ ESCRIBIR UN FICHERO EN LA CARPETA DEL PACIENTE (P-H, 13/11/2026 — 1 PDF = 1 JSON, ladrillo 1) ══
     Con LA MISMA permiso que el .sf : sin servidor, en file://. Sirve a la adquisición
     (extracciones/<pdf>.json) y servirá a la asistida y al diario.
       sub      : la subcarpeta (« extracciones »), creada si falta ; '' = la carpeta misma
       opc.preguntar : se puede pedir el permiso (SOLO durante un gesto del usuario)
       opc.historial : si el fichero ya existe y cambia, el antiguo se copia antes —
                       comprobado— en historial/<opc.historial>/<nombre>_<sello>.<ext>
       opc.sello(txt): el sello del antiguo, sacado de su contenido ; si no, la fecha del disco
       opc.selloCampo : lo mismo, por el nombre de un campo del JSON (lo que la Casa sabe hacer)
     DENTRO DE LA CASA, el módulo no tiene el permiso : lo pide a la Casa, que escribe (« escribe-fichero »).
     Devuelve { ok, nombre, copia } o { ok:false, motivo:'sin_api'|'sin_permiso' }. */
  /* dentro de la Casa, un módulo no tiene el permiso de la carpeta : se lo pide a ella (como los PDF) */
  function _dentroDeCasa(){
    if(enMarco) return true;
    try{ return !!(window.parent && window.parent !== window); }catch(e){ return true; }
  }
  var _nPide = 0;
  function _pideACasa(msg, tipoResp, ms){
    return new Promise(function(ok){
      var id = 'p' + (++_nPide) + '_' + Date.now(), hecho = false;
      function oye(ev){
        var d = ev.data || {};
        if(d.de !== 'lanzador' || d.tipo !== tipoResp || d.id !== id) return;
        hecho = true; window.removeEventListener('message', oye); ok(d);
      }
      window.addEventListener('message', oye);
      setTimeout(function(){ if(!hecho){ window.removeEventListener('message', oye); ok({ ok:false, motivo:'sin_respuesta' }); } }, ms);
      msg.de = 'modulo'; msg.id = id;
      try{ parent.postMessage(msg, '*'); }catch(e){ hecho = true; window.removeEventListener('message', oye); ok({ ok:false, motivo:'sin_casa' }); }
    });
  }

  async function guardaEnCarpeta(sub, nombre, texto, opc){
    opc = opc || {};
    if(_dentroDeCasa()) return _pideACasa({ tipo:'escribe-fichero', sub:sub, nombre:nombre, texto:texto,
                                    historial:opc.historial || '', selloCampo:opc.selloCampo || '' }, 'escrito', 60000);
    if(!window.showDirectoryPicker) return { ok:false, motivo:'sin_api' };
    var dir = await _carpetaPaciente(!!opc.preguntar);
    if(!dir) return { ok:false, motivo:'sin_permiso' };
    var d = sub ? await dir.getDirectoryHandle(sub, { create:true }) : dir;
    var fh0 = null, copia = null;
    try{ fh0 = await d.getFileHandle(nombre); }catch(e){ if(e.name !== 'NotFoundError') throw e; }
    if(fh0){
      var f0 = await fh0.getFile(), t0 = await f0.text();
      if(t0 === texto) return { ok:true, nombre:nombre, igual:true, copia:null };
      if(opc.historial){
        var hd = await (await dir.getDirectoryHandle(HIST.carpeta, { create:true }))
                       .getDirectoryHandle(opc.historial, { create:true });
        var sello = null;
        try{ sello = opc.sello ? opc.sello(t0) : null; }catch(e){ sello = null; }
        if(!sello) sello = selloEnNombre(fechaDelEstado('', f0.lastModified));
        var punto = nombre.lastIndexOf('.'), base = punto > 0 ? nombre.slice(0, punto) : nombre,
            ext = punto > 0 ? nombre.slice(punto) : '';
        var ya = []; for await (var e of hd.values()) ya.push(e.name);
        var destino = base + '_' + sello + ext, k = 1;
        while(ya.indexOf(destino) >= 0) destino = base + '_' + sello + '_' + (++k) + ext;
        var wc = await (await hd.getFileHandle(destino, { create:true })).createWritable();
        await wc.write(await f0.arrayBuffer()); await wc.close();
        var chk = await (await hd.getFileHandle(destino)).getFile();
        if(chk.size !== f0.size) throw new Error('la copia de ' + destino + ' no coincide (' + chk.size + ' ≠ ' + f0.size + ')');
        copia = HIST.carpeta + '/' + opc.historial + '/' + destino;
      }
    }
    var w = await (await d.getFileHandle(nombre, { create:true })).createWritable();
    await w.write(texto); await w.close();
    return { ok:true, nombre:nombre, copia:copia };
  }
  /* ¿se puede escribir en la carpeta del paciente ? Pedirlo SOLO durante un gesto del usuario. */
  async function permisoCarpeta(preguntar){
    if(_dentroDeCasa()){ var r = await _pideACasa({ tipo:'permiso-carpeta', preguntar:!!preguntar }, 'permiso-carpeta', 300000); return !!(r && r.ok); }
    if(!window.showDirectoryPicker) return false;
    try{ return !!(await _carpetaPaciente(!!preguntar)); }catch(e){ return false; }
  }

  var _ultimaCopia = null, _avisoVarios = false;

  /* Écrit txt comme courant ; archive l'état précédent si besoin.
     Rend { igual, copia } — copia = nom de la copie faite, s'il y en a une. */
  async function _escribeCarpeta(dir, txt){
    var ext = HIST.extension, actual = matricula + ext, previo = null;
    try{
      var fh0 = await dir.getFileHandle(actual);
      var f0 = await fh0.getFile();
      previo = { file:f0, txt:await f0.text() };
    }catch(e){ if(e.name !== 'NotFoundError') throw e; }

    if(previo && previo.txt === txt) return { igual:true, copia:null };

    var copia = null, movidas = 0;
    if(previo){
      var ahora = Date.now();
      if(_ultimaCopia === null || (ahora - _ultimaCopia) >= HIST.minutos_entre_copias * 60000){
        var hist = await dir.getDirectoryHandle(HIST.carpeta, { create:true });
        var ya = [];
        for await (var e of hist.values()) ya.push(e.name);
        var base = matricula + '_' + selloEnNombre(fechaDelEstado(previo.txt, previo.file.lastModified));
        var destino = base + ext, k = 1;
        while(ya.indexOf(destino) >= 0) destino = base + '_' + (++k) + ext;
        var wh = await hist.getFileHandle(destino, { create:true });
        var ww = await wh.createWritable();
        await ww.write(await previo.file.arrayBuffer()); await ww.close();
        var chk = await (await hist.getFileHandle(destino)).getFile();
        if(chk.size !== previo.file.size)
          throw new Error('la copia de ' + HIST.carpeta + ' no coincide (' + chk.size + ' ≠ ' + previo.file.size + ')');
        _ultimaCopia = ahora; copia = destino;
        movidas = await _archivaViejas(hist);
      }
    }
    var fh = await dir.getFileHandle(actual, { create:true });
    var w = await fh.createWritable();
    await w.write(txt); await w.close();
    return { igual:false, copia:copia, movidas:movidas };
  }


/* ══ LAS COPIAS VIEJAS (P-H, 01/10/2026) ══
   « Et si on laissait une semaine ? » — « Si dans une semaine il y a une
   seule copie, on ne la supprime pas ? »

   Una copia pasa a historial/archivo/ solo si cumple LAS DOS cosas :
   tiene más de HIST.conservar_dias días Y no está entre las HIST.conservar_minimo más recientes.
   Se copia, se comprueba el tamaño, y solo entonces se quita de
   historial/ : nada se borra, se cambia de sitio. Con menos copias que
   el mínimo, no se toca ninguna. */
async function _archivaViejas(hist){
  var re = _reExtension(), lista = [];
  for await (var e of hist.values())
    if(e.kind === 'file' && re.test(e.name)) lista.push({ nombre:e.name, f:await e.getFile() });
  lista.sort(function(a, b){ return b.f.lastModified - a.f.lastModified; });   /* la más reciente primero */
  var limite = Date.now() - HIST.conservar_dias * 86400000, movidas = 0, arch = null;
  for(var i = HIST.conservar_minimo; i < lista.length; i++){
    if(lista[i].f.lastModified >= limite) continue;
    if(!arch) arch = await hist.getDirectoryHandle(HIST.carpeta_archivo, { create:true });
    var ya = []; for await (var x of arch.values()) ya.push(x.name);
    var m = /^(.*?)(\.[^.]+)$/.exec(lista[i].nombre), base = m ? m[1] : lista[i].nombre, ext = m ? m[2] : '';
    var dest = lista[i].nombre, k = 1;
    while(ya.indexOf(dest) >= 0) dest = base + '_' + (++k) + ext;
    var w = await (await arch.getFileHandle(dest, { create:true })).createWritable();
    await w.write(await lista[i].f.arrayBuffer()); await w.close();
    var chk = await (await arch.getFileHandle(dest)).getFile();
    if(chk.size !== lista[i].f.size) throw new Error(HIST.carpeta_archivo + ' (' + chk.size + ' ≠ ' + lista[i].f.size + ')');
    await hist.removeEntry(lista[i].nombre);
    movidas++;
  }
  return movidas;
}

  /* cuántos expedientes hay en la raíz — solo para avisar, jamás se tocan */
  async function _cuentaExpedientes(dir){
    var n = 0, re = _reExtension();
    for await (var e of dir.values())
      if(e.kind === 'file' && re.test(e.name)) n++;
    return n;
  }

  /* MF.guarda() — el 💾 y la escritura automática.
     MF.guarda(ruta, contenido) — la forma de antes, para quien la llame así. */
  function guarda(a, b){
    if(typeof a === 'string') return guardaRuta(a, b);
    return guardaCarpeta(a, b);
  }

  function guardaCarpeta(alTerminar, callado){
    if(!datos){ if(alTerminar) alTerminar(false,'no hay expediente'); return; }
    if(!window.showDirectoryPicker){
      avisoBreve(txH('sin_api'));
      if(alTerminar) alTerminar(false, 'sin showDirectoryPicker');
      return;
    }
    /* v2 (P-H, 15/09) : « modificado » écrasait une seule date à chaque
       fois. L'historial fait mieux — il empile : quand, par quelle voie,
       et pourquoi. On n'écrase pas le passé. */
    /* ══ EL ECO NO SE ESCRIBE (P-H, 17/09/2026) ══
       Se quita de una COPIA: los diecisiete programas siguen leyéndolo
       en memoria mientras la sesión dura. Sólo el disco queda limpio. */
    var paraDisco = quitaEco(JSON.parse(JSON.stringify(datos)));
    if(typeof SF_PLANTILLA !== 'undefined' && SF_PLANTILLA.ordena)
      paraDisco = SF_PLANTILLA.ordena(paraDisco);
    var txt = JSON.stringify(paraDisco, null, 1);

    (async function(){
      try{
        var dir = await _carpetaPaciente(!callado);
        if(!dir){
          /* la escritura automática no puede preguntar: el geste falta */
          if(callado) avisoBreve(txH('sin_permiso')); else avisoBreve(txH('cancelado'));
          if(alTerminar) alTerminar(false, 'sin carpeta');
          return;
        }
        var r = await _escribeCarpeta(dir, txt);
        limpio();
        olvidaTrabajo();                       /* le fichier fait foi désormais */
        try{ sessionStorage.setItem('mf_datos', txt); }catch(e){}
        if(!callado){
          avisoBreve(txH('guardado', { carpeta:dir.name }) +
            (r.copia ? txH('copia', { hist:HIST.carpeta, nombre:r.copia }) : '') +
            (r.movidas ? txH('archivadas', { n:r.movidas, arch:HIST.carpeta_archivo }) : ''));
        } else destello();
        if(!_avisoVarios){
          var n = await _cuentaExpedientes(dir);
          if(n > 1){ _avisoVarios = true; avisoBreve(txH('varios', { n:n })); }
        }
        if(alTerminar) alTerminar(true);
      }catch(e){
        if(e.name === 'AbortError'){ avisoBreve(txH('cancelado')); if(alTerminar) alTerminar(false,'cancelado'); return; }
        avisoBreve(txH('fallo', { msg:(e && e.message) || e }));
        if(alTerminar) alTerminar(false, (e && e.message) || 'fallo');
      }
    })();
  }

  /* ── Firefox y compañía: se dice al abrir, no al perder el trabajo ── */
  function avisaNavegador(){
    if(window.showDirectoryPicker || enMarco) return;
    var pon = function(){
      if(document.getElementById('mf-navegador')) return;
      var d = document.createElement('div'); d.id = 'mf-navegador';
      d.style.cssText = 'position:fixed;left:0;right:0;top:0;z-index:9700;padding:8px 40px 8px 16px;'
        + 'background:var(--surface,#161b27);border-bottom:2px solid var(--warn,#e8a44a);'
        + 'color:var(--text,#e8eaf0);font:13px/1.4 system-ui,sans-serif';
      d.textContent = txH('sin_api');
      var x = document.createElement('span'); x.textContent = '✕';
      x.style.cssText = 'position:absolute;right:14px;top:8px;cursor:pointer;opacity:.7';
      x.onclick = function(){ d.remove(); };
      d.appendChild(x); document.body.appendChild(d);
    };
    if(document.body) pon(); else document.addEventListener('DOMContentLoaded', pon);
  }

  /* un mot bref, sans fenêtre */
  function avisoBreve(msg){
    var d=document.getElementById('mf-aviso');
    if(!d){
      d=document.createElement('div'); d.id='mf-aviso';
      d.style.cssText='position:fixed;left:50%;top:12px;transform:translateX(-50%);z-index:9500;'
        +'background:var(--surface,#161b27);border:1px solid var(--accent,#4a8fe8);border-radius:10px;'
        +'padding:8px 16px;font-size:13px;color:var(--text,#e8eaf0);box-shadow:0 6px 24px rgba(0,0,0,.5)';
      document.body.appendChild(d);
    }
    d.textContent=msg; d.style.display='block';
    clearTimeout(window._mfAvisoT);
    window._mfAvisoT=setTimeout(function(){ d.style.display='none'; }, 3200);
  }


  /* la question avant de partir — trois issues franches */
  function preguntaSalir(salir){
    var v=document.getElementById('mf-salir'); if(v) v.remove();
    v=document.createElement('div'); v.id='mf-salir';
    v.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:9800;'
      +'display:flex;align-items:center;justify-content:center;padding:16px';
    v.innerHTML='<div style="background:var(--surface,#161b27);border:2px solid var(--warn,#e8a44a);'
      +'border-radius:14px;padding:20px 22px;max-width:min(90vw,420px);'
      +'font-family:system-ui,sans-serif;color:var(--text,#e8eaf0);box-shadow:0 10px 40px rgba(0,0,0,.6)">'
      +'<div style="font-family:Georgia,serif;font-size:1.2em;font-weight:700;color:var(--warn,#e8a44a);margin-bottom:8px">'
      +'💾 Hay cambios sin guardar</div>'
      +'<div style="font-size:.95em;line-height:1.6;margin-bottom:16px">'
      +'Ha modificado el expediente y todavía no lo ha guardado. Si sale ahora, esos cambios se pierden.</div>'
      +'<div style="display:flex;gap:8px;flex-wrap:wrap">'
      +'<button id="mf-s1" style="flex:1;min-width:130px;padding:9px;border-radius:9px;border:1px solid var(--ok,#3dbf7f);background:transparent;color:var(--ok,#3dbf7f);font-size:.92em;cursor:pointer">Guardar y salir</button>'
      +'<button id="mf-s2" style="flex:1;min-width:120px;padding:9px;border-radius:9px;border:1px solid #e85a5a;background:transparent;color:#e85a5a;font-size:.92em;cursor:pointer">Salir sin guardar</button>'
      +'<button id="mf-s3" style="flex:1;min-width:100px;padding:9px;border-radius:9px;border:1px solid var(--muted,#7a8499);background:transparent;color:var(--muted,#7a8499);font-size:.92em;cursor:pointer">Cancelar</button>'
      +'</div></div>';
    document.body.appendChild(v);
    document.getElementById('mf-s1').onclick=function(){
      guarda(function(ok){ if(ok){ v.remove(); setTimeout(salir, 400); } else v.remove(); });
    };
    document.getElementById('mf-s2').onclick=function(){ sucio=false; v.remove(); salir(); };
    document.getElementById('mf-s3').onclick=function(){ v.remove(); };
  }


  /* l'écriture automatique se signale d'un bref éclat, sans un mot */
  function destello(){
    var b=document.getElementById('mf-guardar');
    if(!b) return;
    b.style.color='var(--ok,#3dbf7f)'; b.textContent='💾';
    tip(b, palabra('guardado_auto'));
    setTimeout(function(){ if(!sucio) b.style.color=''; }, 700);
  }

  /* le bouton, à côté de l'abeille */
  function botonGuardar(){
    if(enMarco) return;   /* le cadre du lanceur porte déjà ce bouton */
    if(document.getElementById('mf-guardar')) return;
    var b=document.createElement('div');
    b.id='mf-guardar'; b.innerHTML='💾'; tip(b, palabra('guardar'));
    b.style.cssText='position:fixed;top:10px;right:92px;z-index:9000;font-size:22px;'
      +'cursor:pointer;opacity:.75;transition:all .25s;user-select:none';
    b.onmouseover=function(){ b.style.opacity='1'; b.style.transform='scale(1.2)'; };
    b.onmouseout =function(){ b.style.opacity='.75'; b.style.transform='scale(1)'; };
    b.onclick=function(){ guarda(); };
    document.body.appendChild(b);
  }

  /* on ne quitte pas sans prévenir */
  window.addEventListener('beforeunload', function(e){
    if(!sucio) return;
    e.preventDefault(); e.returnValue='';
    return '';
  });


  /* ══════════════════════════════════════════════════════════════════
     LA BARRE DU MODULE (P-H, 03/09)
     Le module déclare ses commandes ; le lanceur les affiche dans le
     bandeau, sous les siennes. Ainsi la barre ne défile jamais.

         MF.barra('Rúbricas', [
           { id:'hema', texto:'HEMATOLOGÍA', activo:true },
           { tipo:'separador' },
           { id:'todo', icono:'✔', texto:'Todo' }
         ], function(id){ … });      ← ce qu'on fait quand on la touche

     Hors du cadre (module ouvert seul), la barre se dessine en haut de
     la page : le module marche pareil, avec ou sans lanceur.
     ══════════════════════════════════════════════════════════════════ */
  var _alBarra=null;

  /* v8 (P-H, 03/09) : LA BARRE RESTE CHEZ LE MODULE.
     Deux étages distincts, jamais superposés :
       · la barre du module — fixe en haut de SON écran, toujours visible,
         car on doit pouvoir changer de rubrique sans rien appeler ;
       · le bandeau du lanceur — dort au-dessus, et ne paraît que si on
         monte jusqu'au fil.
     Même comportement dans le cadre ou hors du cadre. */
  function barra(titulo, mandos, alTocar){
    _alBarra = alTocar;
    dibujaBarraSuelta(titulo, mandos);
  }
  function barraActivos(ids){
    document.querySelectorAll('#mf-barra [data-bm]').forEach(function(e){
      var on = ids.indexOf(e.dataset.bm)>=0;
      e.style.borderColor = on? 'var(--accent,#4a8fe8)' : 'var(--border,#232a3a)';
      e.style.background  = on? 'rgba(74,143,232,.16)' : 'transparent';
      e.style.opacity     = on? '1' : '.8';
    });
  }
  /* la barre quand le module vit seul, sans lanceur */
  function dibujaBarraSuelta(titulo, mandos){
    var z=document.getElementById('mf-barra');
    if(!z){
      z=document.createElement('div'); z.id='mf-barra';
      /* 6 px en haut : la place du fil du lanceur, qu'on doit pouvoir
         frôler pour faire paraître son bandeau par-dessus. */
      z.style.cssText='position:sticky;top:0;z-index:500;background:var(--surface,#161b27);'
        +'border-bottom:1px solid var(--border,#232a3a);padding:14px 16px 8px;display:flex;gap:7px;'
        +'flex-wrap:wrap;align-items:center;font-family:system-ui,sans-serif';
      document.body.insertBefore(z, document.body.firstChild);
    }
    if(!mandos || !mandos.length){ z.remove(); return; }
    z.innerHTML=(titulo? '<span style="font-size:11px;color:var(--muted,#7a8499);text-transform:uppercase;letter-spacing:.6px">'+titulo+'</span>':'')
      + mandos.map(function(m){
          if(m.tipo==='separador') return '<span style="color:var(--border,#232a3a)">│</span>';
          return '<span data-bm="'+m.id+'" style="cursor:pointer;font-size:12.5px;'
            +'border:1px solid '+(m.activo?'var(--accent,#4a8fe8)':'var(--border,#232a3a)')+';border-radius:16px;'
            +'padding:3px 11px;opacity:'+(m.activo?'1':'.8')+';'
            +(m.activo?'background:rgba(74,143,232,.16);':'')+(m.color?'color:'+m.color+';':'')+'">'
            +(m.icono||'')+(m.icono&&m.texto?' ':'')+(m.texto||'')+'</span>';
        }).join('');
    var _reales = mandos.filter(function(m){ return m.tipo !== 'separador'; });   /* v2026.12.16-09:36:15 : su burbuja, la de la casa */
    z.querySelectorAll('[data-bm]').forEach(function(e, i){
      e.onclick=function(){ if(_alBarra) _alBarra(e.dataset.bm); };
      if(_reales[i] && _reales[i].titulo) tip(e, _reales[i].titulo);
    });
  }


  /* le module annonce son état — le bandeau du lanceur l'affiche */
  function estado(txt){
    if(enMarco){
      try{ parent.postMessage({de:'modulo', tipo:'estado', texto:txt}, '*'); }catch(e){}
      return;
    }
    var e=document.getElementById('est');
    if(e) e.textContent=txt;
  }

  /* ══════════════════════════════════════════════════════════════════
     LES COULEURS (P-H, 04/09) — les palettes vivent dans lanzador.json ;
     chaque module garde SA préférence dans son propre <módulo>.json.
     Le module va les lire lui-même : il s'habille tout seul, même ouvert
     sans lanceur. Et le bouton de palette agit sur le module qu'on
     regarde, pas sur le lanceur qui le porte.
     ══════════════════════════════════════════════════════════════════ */
  var PALETAS=[], MI_PALETA=null, MI_NOMBRE=null;

  function cargaPaletas(nombreModulo, alListo){
    MI_NOMBRE = nombreModulo;
    var base = enMarco? '' : '';
    /* v4 : plus de lanzador.json — les couleurs viennent du lanceur par
       message, ou du .js si le programme tourne seul. */
    Promise.reject(0)
      .then(function(r){ return r.json(); })
      .then(function(d){
        PALETAS = d.paletas || [];
        /* la préférence du module, puis celle du lanceur */
        return fetch(base + nombreModulo + '.json')
          .then(function(r){ return r.ok? r.json() : {}; })
          .catch(function(){ return {}; })
          .then(function(m){
            var elegida = m.paleta;
            if(!elegida){ try{ elegida = localStorage.getItem('sf_paleta'); }catch(e){} }
            aplicaPaleta(elegida || d.paleta_defecto || 'oscuro');
            if(alListo) alListo(PALETAS, MI_PALETA);
          });
      })
      .catch(function(){
        /* v2 (P-H, 09/09) : sans serveur, fetch échoue — mais le lanceur
           déclare ses palettes dans lanzador.js, et un <script src> passe
           partout. Le CSS ne porte plus que la structure ; les couleurs
           viennent toutes du .js, comme le veut la doctrine. */
        cargaPaletasPorScript(alListo);
      });
  }


  /* les palettes par <script src> : ça marche sans serveur */
  function cargaPaletasPorScript(alListo){
    if(typeof SF_LANZADOR !== 'undefined'){ _tomaPaletas(SF_LANZADOR, alListo); return; }
    var sc = document.createElement('script');
    sc.src = (config().lanzador || '../casa/casa.js');
    sc.onload = function(){
      if(typeof SF_LANZADOR !== 'undefined') _tomaPaletas(SF_LANZADOR, alListo);
      else if(alListo) alListo([], null);
    };
    sc.onerror = function(){ if(alListo) alListo([], null); };
    document.head.appendChild(sc);
  }
  function _tomaPaletas(d, alListo){
    PALETAS = d.paletas || [];
    /* sin lanzador : los estilos salen de la misma tabla, raiz + entrada del modulo */
    var _m = (d.modulos||[]).filter(function(x){ return x && x.id===MI_NOMBRE; })[0];
    aplicaEstilos(Object.assign({}, d.estilos||{}, (_m && _m.estilos)||{}));
    var elegida = null;
    try{ elegida = localStorage.getItem('sf_paleta_'+(MI_NOMBRE||'mod')); }catch(e){}
    aplicaPaleta(elegida || config().paleta || d.paleta_defecto || 'oscuro');
    if(alListo) alListo(PALETAS, MI_PALETA);
  }

  function aplicaPaleta(id){
    var p=PALETAS.filter(function(x){return x.id===id})[0];
    if(!p) return;
    MI_PALETA=id;
    Object.keys(p.v).forEach(function(k){
      document.documentElement.style.setProperty(k, p.v[k]);
    });
    /* le module garde son choix : la prochaine fois il s'en souvient */
    try{ localStorage.setItem('sf_paleta_'+(MI_NOMBRE||'mod'), id); }catch(e){}
    /* et il le dit au lanceur, qui l'écrira dans son <módulo>.json */
    if(enMarco){
      try{ parent.postMessage({de:'modulo', tipo:'paleta-elegida', modulo:MI_NOMBRE, paleta:id}, '*'); }catch(e){}
    }
  }
  /* ── LA TABLA DE ESTILOS : un rol = una declaracion CSS ──
     aplicaEstilos(roles) escribe  .sf-<rol>{ ... }  en una hoja unica.
     estilo(rol, propiedad) lee el valor YA RESUELTO (los var(--x) pasados
     por la paleta actual) : es lo que necesita un grafico que no habla CSS. */
  var ROLES = {};
  function aplicaEstilos(roles){
    ROLES = roles || {};
    var h = document.getElementById('sf-estilos');
    if(!h){ h = document.createElement('style'); h.id = 'sf-estilos'; document.head.appendChild(h); }
    h.textContent = Object.keys(ROLES).filter(function(k){ return k.charAt(0)!=='_'; }).map(function(k){
      return '.sf-' + k + '{' + ROLES[k] + '}'; }).join('\n');
  }
  function estilo(rol, prop){
    if(!ROLES[rol]) return '';          /* rol que la casa no ha dado : se usa el respaldo del programa */
    var e = document.createElement('span');
    e.className = 'sf-' + rol; e.style.display = 'none';
    document.body.appendChild(e);
    var v = getComputedStyle(e).getPropertyValue(prop || 'color');
    e.remove(); return v;
  }
  function paletas(){ return PALETAS; }
  function paletaActual(){ return MI_PALETA; }


  /* ══════════════════════════════════════════════════════════════════
     LE PROFIL (P-H, 04/09) — celui de QUI REGARDE, pas du patient.
     Il vit dans lanzador.json, commun à tous ; le lanceur le passe dans
     l'adresse (?perfil=medico), ce qui permet aussi d'éprouver un module
     seul, sans monter tout l'échafaudage.

         MF.perfil()            → 'medico', 'paciente', 'cuidador'…
         MF.esPerfil('medico')  → vrai si c'est celui-là
         MF.siPerfil(['medico','investigador'], fn)  → n'exécute que pour eux
     ══════════════════════════════════════════════════════════════════ */
  var LANG_SF='es';     /* la langue courante — elle manquait */
  var PERFIL=null;

  function perfil(){ return PERFIL; }
  function esPerfil(p){ return PERFIL===p; }
  function siPerfil(lista, fn){
    if(!PERFIL) return fn && fn();            /* sans profil : tout est ouvert */
    if((lista||[]).indexOf(PERFIL)>=0 && fn) fn();
  }
  /* cacher ce qui ne concerne pas ce profil : data-perfil="medico investigador" */
  function aplicaPerfil(){
    document.querySelectorAll('[data-perfil]').forEach(function(e){
      var lista=(e.getAttribute('data-perfil')||'').split(/\s+/);
      e.style.display = (!PERFIL || lista.indexOf(PERFIL)>=0)? '' : 'none';
    });
  }


  /* ══════════════════════════════════════════════════════════════════
     LE GLOSSAIRE (P-H, 05/09) — « mieux vaut en faire un module ».
     Les définitions vivent dans glosario.html ; les autres modules les
     demandent ici, sans embarquer les trois cents entrées. Une seule
     source, deux usages : le panneau complet là-bas, la bulle ici.

         MF.glosario('hemoglobina', function(t){ … })   → la définition
         MF.explica(elemento, 'hemoglobina')            → la bulle au clic
         MF.abreGlosario('hemoglobina')                 → ouvre le module
     ══════════════════════════════════════════════════════════════════ */
  var _glos={}, _glosCargado=false, _glosEspera=[];

  function cargaGlosario(alListo){
    /* v3 (P-H, 06/09) : les définitions vivent dans comun/glosario-datos.js,
       chargé comme un script — donc sans serveur aussi. */
    if(_glosCargado){ if(alListo) alListo(_glos); return; }
    if(typeof SF_GLOSARIO!=='undefined'){ _glos=SF_GLOSARIO; _glosCargado=true;
      if(alListo) alListo(_glos); return; }
    _glosEspera.push(alListo);
    if(_glosEspera.length>1) return;
    var s=document.createElement('script');
    s.src='../comun/glosario-datos.js';
    s.onload=function(){
      _glos = (typeof SF_GLOSARIO!=='undefined')? SF_GLOSARIO : {};
      _glosCargado=true; s.remove();
      _glosEspera.forEach(function(f){ if(f) f(_glos); }); _glosEspera=[];
    };
    s.onerror=function(){ _glos={}; _glosCargado=true; s.remove();
      _glosEspera.forEach(function(f){ if(f) f(_glos); }); _glosEspera=[]; };
    document.head.appendChild(s);
  }

  function claveCanon(k){
    return String(k||'').toLowerCase().normalize('NFD')
      .replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/g,'');
  }
  /* le glossaire est rangé par LANGUE puis par CATÉGORIE :
       { es: { categorias: [ { nombre, params: [ {nombre, sigla, que, bajo, alto} ] } ] } }
     On cherche par le nom ou par le sigle, sans accent ni casse. */
  function glosario(clave, alListo, idioma){
    cargaGlosario(function(g){
      var lg = idioma || (typeof LANG_SF!=='undefined'? LANG_SF : 'es');
      var raiz = g[lg] || g.es || {};
      var c = claveCanon(clave), t = null;
      (raiz.categorias||[]).some(function(cat){
        return (cat.params||[]).some(function(p){
          if(claveCanon(p.nombre)===c || claveCanon(p.sigla)===c){
            t = { titulo: p.nombre, sigla: p.sigla, def: p.que,
                  bajo: p.bajo, alto: p.alto, categoria: cat.nombre };
            return true;
          }
        });
      });
      if(alListo) alListo(t);
    });
  }
  /* toutes les catégories, pour qui veut la liste entière */
  function glosarioTodo(alListo, idioma){
    cargaGlosario(function(g){
      var lg = idioma || (typeof LANG_SF!=='undefined'? LANG_SF : 'es');
      if(alListo) alListo((g[lg]||g.es||{}).categorias||[]);
    });
  }

  /* la bulle : on touche un terme, sa définition paraît */
  function explica(el, clave){
    if(!el) return;
    el.style.cursor='pointer';
    el.style.borderBottom='1px dotted var(--muted,#7a8499)';
    el.onclick=function(ev){
      ev.stopPropagation();
      glosario(clave, function(t){
        var d=document.getElementById('mf-glos');
        if(!d){ d=document.createElement('div'); d.id='mf-glos'; document.body.appendChild(d);
          d.onclick=function(){ d.style.display='none'; }; }
        d.style.cssText='position:fixed;z-index:20010;max-width:250px;background:var(--surface,#161b27);'
          +'border:1px solid var(--accent,#4a8fe8);border-radius:10px;padding:11px 15px;'
          +'font-size:13px;line-height:1.6;color:var(--text,#e8eaf0);cursor:pointer;'
          +'box-shadow:0 8px 30px rgba(0,0,0,.6)';
        d.innerHTML = t
          ? '<b style="color:var(--accent,#4a8fe8)">'+(t.titulo||clave)+'</b>'
            + (t.sigla? ' <span style="color:var(--muted,#7a8499)">('+t.sigla+')</span>':'') + '<br>'
            + (t.def||'')
            + (t.bajo? '<div style="margin-top:6px;font-size:12px"><b style="color:#5b9bd5">↓ bajo :</b> '+t.bajo+'</div>':'')
            + (t.alto? '<div style="font-size:12px"><b style="color:#e8a44a">↑ alto :</b> '+t.alto+'</div>':'')
            + '<div style="margin-top:7px;font-size:11px;color:var(--muted,#7a8499)">Toque para cerrar · '
            + '<span onclick="MF.abreGlosario(\''+clave+'\')" style="text-decoration:underline">ver en el glosario</span></div>'
          : '<i style="color:var(--muted,#7a8499)">« '+clave+' » aún no está en el glosario.</i>';
        var r=el.getBoundingClientRect();
        d.style.left=Math.max(8, Math.min(r.left, window.innerWidth-268))+'px';
        d.style.top =(r.bottom+8)+'px';
        d.style.display='block';
      });
    };
  }

  /* ══ Ouvrir le glossaire — SANS APPEL EN DUR (P-H, 05/09) ══
     Le module ne connaît pas 'glosario.html'. Il demande au lanceur, qui
     a la table. Ouvert seul, il lit son propre json : la clé "glosario"
     y dit vers quoi pointer. Un module qui n'en a pas besoin ne la
     déclare pas, et le bouton ne paraît pas. */
  var _rutaGlosario=null;

  function abreGlosario(clave){
    if(enMarco){
      try{ parent.postMessage({de:'modulo', tipo:'abre-modulo', id:'glosario', clave:clave}, '*'); }catch(e){}
      return;
    }
    if(_rutaGlosario){ window.open(_rutaGlosario + (clave? '?termino='+encodeURIComponent(clave):''), '_blank'); return; }
    fetch(nombreDelModulo()+'.json')
      .then(function(r){ return r.ok? r.json() : {}; })
      .then(function(m){
        if(m.glosario) return m.glosario;
        /* sinon on remonte au lanceur, qui connaît tout le monde */
        return fetch(m.lanzador||'lanzador.json').then(function(r){ return r.json(); })
          .then(function(lz){
            var g=(lz.modulos||[]).filter(function(x){ return (x.id||x)==='glosario'; })[0];
            return g? (g.id||g)+'.html' : null;
          });
      })
      .then(function(ruta){
        if(!ruta){ aviso('El glosario no está declarado en las tablas.'); return; }
        _rutaGlosario=ruta;
        window.open(ruta + (clave? '?termino='+encodeURIComponent(clave):''), '_blank');
      })
      .catch(function(){ aviso('No se pudo abrir el glosario.'); });
  }


  /* ══════════════════════════════════════════════════════════════════
     LES TABLES HORS DU CODE (P-H, 05/09) — les rubriques et les langues
     ne sont pas du programme, ce sont des données. Ajouter une rubrique,
     déplacer un paramètre, corriger une traduction : on touche un JSON,
     jamais une ligne de code.

         MF.rubricas(fn)    → { grupos, grupos_defecto }
         MF.idiomas(fn)     → la table des langues
         MF.dice('clave')   → le texte dans la langue courante
     ══════════════════════════════════════════════════════════════════ */
  var _rub=null, _idi=null;

  function _leeTabla(clave, porDefecto, guardaEn, alListo){
    if(guardaEn()){ if(alListo) alListo(guardaEn()); return; }
    fetch(nombreDelModulo()+'.json')
      .then(function(r){ return r.ok? r.json():{}; })
      .then(function(m){
        var ruta = m[clave];
        if(ruta) return fetch(ruta);
        return fetch(m.lanzador||'lanzador.json').then(function(r){ return r.json(); })
          .then(function(lz){
            if(!lz[clave]) throw new Error('la tabla « '+clave+' » no está declarada');
            return fetch(lz[clave]);
          });
      })
      .then(function(r){ return r.ok? r.json():{}; })
      .then(function(d){ porDefecto(d); if(alListo) alListo(d); })
      .catch(function(e){ console.warn(e.message); if(alListo) alListo(null); });
  }

  function rubricas(alListo){
    _leeTabla('rubricas', function(d){ _rub=d; }, function(){ return _rub; }, alListo);
  }
  function idiomas(alListo){
    _leeTabla('idiomas', function(d){ _idi=d; }, function(){ return _idi; }, alListo);
  }
  /* le texte d'une clé dans la langue courante */
  function dice(clave, alListo){
    idiomas(function(d){
      var t = d && d.idiomas || {};
      var lg = (typeof LANG_SF!=='undefined')? LANG_SF : 'es';
      var v = (t[lg]&&t[lg][clave]) || (t.es&&t.es[clave]) || clave;
      if(alListo) alListo(v);
      return v;
    });
  }


  /* fermer ce module et revenir au précédent (le lanceur dépile) */
  function cierra(){
    if(enMarco){ try{ parent.postMessage({de:'modulo', tipo:'cierra-modulo'}, '*'); }catch(e){} }
    else if(window.opener && !window.opener.closed) window.close();
  }

  /* ══════════════════════════════════════════════════════════════════
     LE NUMÉRO DE VERSION (P-H, doctrine depuis MediTrace)
     Il vit ici, dans la pièce commune : mf.js connaît le nom du
     programme et lit son json, qui porte "version". Aucun programme
     n'a rien à faire — il suffit que son titre porte id="titulo" ou
     la classe .mod-tit.

     Format : aaaa.mm.dd-hh:mn:ss — précis à la seconde, jamais deux
     versions confondues. Sans numéro, on ne peut pas dire « c'est
     cette version-là qui cloche ».
     ══════════════════════════════════════════════════════════════════ */
  function ponVersion(){
    var t = document.getElementById('titulo') || document.querySelector('.mod-tit');
    if(!t) return;
    var c = config();
    var v   = c.version || 'sin versión';
    /* v2026.11.03 (P-H) : « supprime le texte Adquisition automatique et
       garde seulement version » — le nom, on le survole déjà. Une ligne
       par numéro, jamais coupée ; et la matrice, qu'aucun écran ne
       montrait : on ne pouvait pas dire laquelle tournait. */
    var lineas = ['versión ' + v];
    if(typeof SF_PLANTILLA !== 'undefined' && SF_PLANTILLA.version)
      lineas.push('matriz  ' + SF_PLANTILLA.version);
    tip(t, lineas.join(String.fromCharCode(10)), { enteras:true });
    var e = document.getElementById('version') || document.getElementById('r-ver');
    if(e) e.textContent = 'v' + v;
  }

  /* l'infobulle maison — si le programme n'a pas celle de Salufolio */

  /* ══════════════════════════════════════════════════════════════════════
     LAS BURBUJAS SE PUEDEN APAGAR (P-H, 16/09/2026)

     « Dans la V1 il y a une option : afficher les tooltips (case à
       cocher). Où va-t-on mettre cette option ? »

     Aquí, con los demás ajustes del usuario — idioma, tema, paleta.
     No es de un programa: es de quien mira. Vale para la casa, para las
     curvas, para el panal, y sobrevive de una sesión a otra.

     Quien descubre las quiere; quien conoce la casa, no. Y hay días en
     que estorban.
     ══════════════════════════════════════════════════════════════════════ */
  var TIPS_CLAVE = 'sf_tips';


  /* ══════════════════════════════════════════════════════════════════════
     EL MODO DEMOSTRACIÓN (P-H, 16/09/2026)

     « Il faut que Salufolio sache qu'il est en mode démo. »

     Lo sabe: el expediente lo dice — data_type: "demo". Falta que los
     programas lo lean, y aquí tienen con qué.

     ── LO QUE CAMBIA ──
       · un letrero, para que nadie se confunda
       · los documentos llevan a comun/demo.pdf, que explica por qué no
         se muestran — en vez de un 404 seco

     ── POR QUÉ NO SE MUESTRAN ──
     Los datos clínicos de la demostración son REALES: las medidas, las
     fechas, los tratamientos. Sólo la persona es inventada. Los PDF, en
     cambio, llevan el membrete, el nombre, los números — y tacharlos no
     basta: un rectángulo negro encima no borra el texto de debajo, se
     recupera con un copiar y pegar. Es el error clásico de las
     administraciones.

     Así que no viajan. Se quedan en el ordenador de quien los tiene.
     ══════════════════════════════════════════════════════════════════════ */

  function esDemo(){
    try{ return !!(datos && datos.data_type === 'demo'); }catch(e){ return false; }
  }

  /* la ruta de un documento — la de verdad, o la de la demostración */
  function rutaPdf(nombre, carpeta){
    if(esDemo()) return _raizComun() + 'demo.pdf';
    var dir = carpeta || (datos && datos.pdfs && datos.pdfs.directorio) || '';
    return dir + (nombre || '');
  }

  function _raizComun(){
    if(location.protocol !== 'file:') return '/comun/';
    var p = location.pathname.split('/').filter(Boolean);
    p.pop();
    var i = p.lastIndexOf('Salufolio');
    var sube = '';
    for(var k = 0; k < ((i>=0) ? (p.length-i-1) : 1); k++) sube += '../';
    return sube + 'comun/';
  }

  /* ── el letrero, puesto una vez al abrir el expediente ── */
  function letreroDemo(){
    var v = document.getElementById('sf-demo');
    if(!esDemo()){ if(v) v.remove(); return; }
    if(v) return;

    var T = {
      es:['Expediente de demostración',
          'Los datos clínicos son reales. La persona, no.'],
      fr:['Dossier de démonstration',
          'Les données cliniques sont réelles. La personne, non.'],
      ca:['Expedient de demostració',
          'Les dades clíniques són reals. La persona, no.'],
      en:['Demonstration record',
          'The clinical data are real. The person is not.']
    };
    var lg = (typeof LANG_SF !== 'undefined' && T[LANG_SF]) ? LANG_SF : 'es';

    var d = document.createElement('div');
    d.id = 'sf-demo';
    d.style.cssText = 'position:fixed;left:0;right:0;bottom:0;z-index:8000;'
      + 'background:var(--warn,#e8a44a);color:#1a1a14;'
      + 'padding:5px 16px;font-size:12px;font-family:var(--sans,system-ui,sans-serif);'
      + 'display:flex;align-items:baseline;gap:10px;justify-content:center;'
      + 'box-shadow:0 -3px 14px rgba(0,0,0,.35)';
    d.innerHTML = '<b>\ud83c\udfac ' + T[lg][0] + '</b>'
      + '<span style="opacity:.78">' + T[lg][1] + '</span>';
    document.body.appendChild(d);
    /* que el letrero no tape la última línea de la página */
    document.body.style.paddingBottom = '34px';
  }

  function tips(v){
    if(v !== undefined){
      try{ localStorage.setItem(TIPS_CLAVE, v ? 'si' : 'no'); }catch(e){}
      /* la que estuviera abierta se va */
      if(!v){ var b = document.getElementById('mf-tip'); if(b) b.style.display='none'; }
      return !!v;
    }
    try{ return localStorage.getItem(TIPS_CLAVE) !== 'no'; }catch(e){ return true; }
  }

  /* opc.enteras : cada línea entera, nunca cortada (números de versión).
     La anchura de la burbuja vive en la variable CSS --tip-ancho
     (P-H, 03/11/2026 : nada en duro) ; 250px si nadie la define. */
  function tip(el, texto, opc){
    if(!el || !texto) return;
    opc = opc || {};
    /* ══ v2 (P-H, 16/09) : LE CURSEUR NE CHANGE PLUS ══
       « Enlève ce curseur flèche avec ! — laisse le curseur normal. »
       « cursor:help » posé en style direct s'imposait à tout, même à un
       bouton qu'on touche. La bulle paraît au survol de toute façon. */
    if(!el.style.cursor) el.style.cursor = '';
    el.onmouseenter=function(){
      if(!tips()) return;              /* apagadas por el usuario */
      var b=document.getElementById('mf-tip');
      if(!b){ b=document.createElement('div'); b.id='mf-tip'; document.body.appendChild(b); }
      b.style.cssText='position:fixed;z-index:var(--z-burbuja,2147483000);background:var(--surface,#161b27);'
        +'border:1px solid var(--warn,#e8a44a);border-radius:8px;padding:5px 11px;'
        +'font-size:12px;color:var(--text,#e8eaf0);box-shadow:0 5px 20px rgba(0,0,0,.5);'
        +'pointer-events:none;'
        +(opc.enteras ? 'white-space:pre;max-width:none;font-family:var(--mono,monospace)'
                      : 'white-space:pre-line;max-width:var(--tip-ancho,250px)');
      b.textContent=texto;
      var r=el.getBoundingClientRect();
      b.style.left=Math.max(6,r.left)+'px'; b.style.top=(r.bottom+7)+'px';
      b.style.display='block';
    };
    el.onmouseleave=function(){ var b=document.getElementById('mf-tip'); if(b) b.style.display='none'; };
  }
  /* la burbuja se esconde cuando lo que la llevaba desaparece (P-H, 05/11/2026 : « un toast Cerrar qui traîne ») :
     el ✕ se va con su ventana bajo el ratón, el ratón no lo « deja » nunca, la burbuja se quedaba. */
  function _ocultaBurbujas(){
    var b = document.getElementById('mf-tip'); if(b) b.style.display = 'none';
    var p = document.getElementById('param-tipbox'); if(p) p.classList.remove('on');
  }
  /* la burbuja de la casa para todo elemento con data-ptip — para las páginas que no tienen la suya */
  var _ptipsPuestas = false;
  function ptips(){
    if(_ptipsPuestas) return; _ptipsPuestas = true;
    document.addEventListener('mouseover', function(e){
      var t = e.target && e.target.closest ? e.target.closest('[data-ptip]') : null;
      if(!t || !t.getAttribute('data-ptip') || !tips()) return;
      var b = document.getElementById('mf-tip');
      if(!b){ b = document.createElement('div'); b.id = 'mf-tip'; document.body.appendChild(b); }
      b.style.cssText = 'position:fixed;z-index:var(--z-burbuja,2147483000);background:var(--surface,#161b27);border:1px solid var(--warn,#e8a44a);border-radius:8px;padding:5px 11px;'
        + 'font-size:12px;color:var(--text,#e8eaf0);box-shadow:0 5px 20px rgba(0,0,0,.5);pointer-events:none;white-space:pre-line;max-width:var(--tip-ancho,250px)';
      b.textContent = t.getAttribute('data-ptip');
      var r = t.getBoundingClientRect(); b.style.display = 'block';
      var ancho = document.documentElement.clientWidth || window.innerWidth;
      b.style.left = Math.max(6, Math.min(r.left, ancho - b.offsetWidth - 6)) + 'px';
      var y = r.bottom + 7; if(y + b.offsetHeight > window.innerHeight - 4) y = Math.max(4, r.top - b.offsetHeight - 7);
      b.style.top = y + 'px';
    });
    document.addEventListener('mouseout', function(e){
      var t = e.target && e.target.closest ? e.target.closest('[data-ptip]') : null;
      if(t && !(e.relatedTarget && t.contains(e.relatedTarget))){ var b = document.getElementById('mf-tip'); if(b) b.style.display = 'none'; }
    });
    document.addEventListener('scroll', _ocultaBurbujas, true);
    document.addEventListener('click', _ocultaBurbujas, true);
  }


  /* ══════════════════════════════════════════════════════════════════
     CHARGER UNE CONFIGURATION (P-H, 05/09) — « plus de JSON ! »

     Un navigateur ne peut pas lire un fichier local avec fetch : la
     règle CORS l'interdit. Ouvrir resumen.html depuis le disque et le
     programme reste muet. Un <script src="..."> , lui, est permis.

     Alors chaque programme a son <nombre>.js, qui déclare SF_CONFIG.
     La configuration reste hors du code, et tout marche sans serveur.
     ══════════════════════════════════════════════════════════════════ */
  function cargaConfig(ruta, nombreConst, alListo){
    var s=document.createElement('script');
    s.src = ruta;
    s.onload = function(){
      var c = window[nombreConst||'SF_CONFIG'];
      if(alListo) alListo(c||null);
      s.remove();
    };
    s.onerror = function(){ if(alListo) alListo(null); s.remove(); };
    document.head.appendChild(s);
  }

  /* la mienne, celle du programme qui tourne */
  function config(){
    return (typeof SF_CONFIG!=='undefined')? SF_CONFIG : {};
  }


  /* ══════════════════════════════════════════════════════════════════
     LES TEXTES DU PROGRAMME (P-H, 06/09) — chaque programme a les siens
     dans SA carpeta : resumen.idiomas.js déclare SF_TEXTOS. Ce qui est
     commun reste dans ../comun/.

     Tout élément portant  data-idioma="clave"  est traduit.
     ══════════════════════════════════════════════════════════════════ */
  function aplicaIdioma(lg){
    LANG_SF = lg || LANG_SF || 'es';
    var T = (typeof SF_TEXTOS!=='undefined' && SF_TEXTOS.textos) || {};
    var t = T[LANG_SF] || T.es || {};
    document.querySelectorAll('[data-idioma]').forEach(function(e){
      var k=e.getAttribute('data-idioma');
      if(t[k]) e.textContent = t[k];
    });
  }
  function idioma(){ return LANG_SF; }

  /* ══ EL PLURAL (P-H, 16/11/2026) : « 1 documento », « 2 documentos », nunca « documento(s) » ══
     La regla es de la LENGUA : en francés 0 y 1 van en singular, en español sólo el 1.
     El navegador la sabe (Intl.PluralRules) : nada escrito en duro.
     En la tabla de un módulo, un texto con {n} lleva sus dos formas : « clave » (plural) y
     « clave_1 » (singular). Cada t() de los módulos llama a clavePlural y toma la buena. */
  function formaPlural(n){
    var x = Number(n); if(isNaN(x)) return 'other';
    try{ return new Intl.PluralRules(LANG_SF || 'es').select(x) === 'one' ? 'one' : 'other'; }
    catch(e){ return x === 1 ? 'one' : 'other'; }
  }
  function clavePlural(T, lg, clave, vars){
    if(!T || !vars || vars.n === undefined || formaPlural(vars.n) !== 'one') return clave;
    var c1 = clave + '_1';
    if(T[lg] && T[lg][clave]) return T[lg][c1] ? c1 : clave;   /* la lengua tiene el texto : su singular, o nada */
    return (T.es && T.es[c1]) ? c1 : clave;                     /* si no, el español entero */
  }


  /* ══════════════════════════════════════════════════════════════════
     LE CLIC SUR UN PARAMÈTRE (P-H, 06/09)
     paramSpan de la V1 appelle glosarioMostrarToast — on la fournit ici,
     branchée sur le glossaire commun. Tous les programmes en profitent.
     ══════════════════════════════════════════════════════════════════ */
  function muestraGlosario(clave, ev){
    if(ev && ev.stopPropagation) ev.stopPropagation();
    /* v2 (P-H) : le tooltip du survol reste devant tant qu on ne quitte
       pas le champ — on le fait disparaitre au lieu de lutter en z-index. */
    ['param-tipbox','mf-tip','mi-tip'].forEach(function(id){
      var b=document.getElementById(id);
      if(b){ b.style.opacity='0'; setTimeout(function(){ b.style.opacity=''; }, 400); }
    });
    glosario(clave, function(t){
      var d=document.getElementById('mf-glos');
      if(!d){ d=document.createElement('div'); d.id='mf-glos'; document.body.appendChild(d);
              d.onclick=function(){ d.style.display='none'; }; }
      d.style.cssText='position:fixed;z-index:20010;max-width:250px;background:var(--surface,#161b27);'
        +'border:1px solid var(--accent,#4a8fe8);border-radius:10px;padding:11px 14px;'
        +'font-size:13px;line-height:1.6;color:var(--text,#e8eaf0);cursor:pointer;'
        +'box-shadow:0 8px 30px rgba(0,0,0,.6)';
      d.innerHTML = t
        ? '<b style="color:var(--accent,#4a8fe8)">'+(t.titulo||clave)+'</b>'
          + (t.sigla? ' <span style="opacity:.6">('+t.sigla+')</span>':'') + '<br>'
          + (t.def||'')
          + (t.bajo? '<div style="margin-top:6px;font-size:12px"><b style="color:#5b9bd5">↓ bajo :</b> '+t.bajo+'</div>':'')
          + (t.alto? '<div style="font-size:12px"><b style="color:#e8a44a">↑ alto :</b> '+t.alto+'</div>':'')
          + '<div style="margin-top:7px;font-size:11px;color:var(--muted,#7a8499)">Toque para cerrar</div>'
        : '<i style="color:var(--muted,#7a8499)">« '+clave+' » aún no está en el glosario.</i>';
      var x=(ev&&ev.clientX)||120, y=(ev&&ev.clientY)||120;
      d.style.left=Math.max(8, Math.min(x-40, window.innerWidth-268))+'px';
      d.style.top =Math.min(y+14, window.innerHeight-160)+'px';
      d.style.display='block';
    });
  }
  /* le nom que paramSpan de la V1 appelle */
  window.glosarioMostrarToast = muestraGlosario;


  /* ══════════════════════════════════════════════════════════════════
     LA COURBE EN GRAND (P-H, 06/09) — clic droit sur le nom d'un
     paramètre : sa courbe s'ouvre dans une fenêtre, la moitié de
     l'écran en hauteur. On voit l'évolution d'un regard, sans quitter
     ce qu'on regardait.

     Elle vit ici : Resumen, Tabla, Curvas et les autres l'ont sans
     rien faire — il suffit que paramSpan pose data-param sur le nom.
     ══════════════════════════════════════════════════════════════════ */
  var _graf=null;

  function curvaEnGrande(clave, ev){
    if(ev){ if(ev.preventDefault) ev.preventDefault(); if(ev.stopPropagation) ev.stopPropagation(); }
    if(typeof Chart==='undefined'){ aviso('Chart.js no está cargado'); return; }

    var serie = (typeof getSeriesForParam==='function')
      ? getSeriesForParam(loadDatosPropios(), clave) : [];
    if(!serie.length){ aviso('Sin valores para ' + clave); return; }

    var P = (typeof PARAMS!=='undefined' && PARAMS[clave]) || {};
    var titulo = P.label || clave;
    var unidad = P.unit || '';

    var v=document.getElementById('mf-curva');
    if(v) v.remove();
    v=document.createElement('div');
    v.id='mf-curva';
    v.style.cssText='position:fixed;inset:0;z-index:20020;background:rgba(0,0,0,.55);'
      +'display:flex;align-items:center;justify-content:center;padding:16px';
    v.innerHTML='<div id="mf-curva-caja" style="background:var(--surface,#161b27);'
      +'border:1px solid var(--accent,#4a8fe8);border-radius:12px;padding:14px 18px 10px;'
      +'width:min(94vw,900px);height:50vh;display:flex;flex-direction:column;'
      +'box-shadow:0 12px 44px rgba(0,0,0,.6)">'
      +'<div style="display:flex;align-items:baseline;gap:10px;margin-bottom:8px">'
      +'<b style="font-family:var(--serif,Georgia,serif);font-size:16px;color:var(--accent,#4a8fe8)">'+titulo+'</b>'
      +(unidad? '<span style="font-size:12px;color:var(--muted,#7a8499)">'+unidad+'</span>':'')
      +'<span style="font-size:11.5px;color:var(--muted,#7a8499)">'+serie.length+' valores · '
      + serie[0].x + ' → ' + serie[serie.length-1].x + '</span>'
      +'<span style="flex:1"></span>'
      +'<span id="mf-curva-x" style="cursor:pointer;font-size:17px;opacity:.7">✕</span>'
      +'</div>'
      +'<div style="flex:1;min-height:0"><canvas id="mf-curva-c"></canvas></div>'
      +'</div>';
    document.body.appendChild(v);

    v.onclick=function(e){ if(e.target===v) cierraCurva(); };
    document.getElementById('mf-curva-x').onclick=cierraCurva;
    document.addEventListener('keydown', _escCurva);

    var css=getComputedStyle(document.documentElement);
    var col = P.color || css.getPropertyValue('--accent').trim() || '#4a8fe8';
    var gris= css.getPropertyValue('--muted').trim() || '#7a8499';
    var bord= css.getPropertyValue('--border').trim() || '#2a3348';

    _graf = new Chart(document.getElementById('mf-curva-c'), {
      type:'line',
      data:{ labels: serie.map(function(p){return p.x;}),
             datasets:[{ data: serie.map(function(p){return p.y;}),
               borderColor: col, backgroundColor: col+'22',
               borderWidth:2, pointRadius:3, pointHoverRadius:6, tension:.25, fill:true }] },
      options:{ responsive:true, maintainAspectRatio:false,
        plugins:{ legend:{display:false},
          tooltip:{ callbacks:{ label:function(c){ return c.parsed.y + ' ' + unidad; } } } },
        scales:{ x:{ ticks:{color:gris, maxRotation:0, autoSkipPadding:20}, grid:{color:bord} },
                 y:{ ticks:{color:gris}, grid:{color:bord} } } }
    });
  }
  function _escCurva(e){ if(e.key==='Escape') cierraCurva(); }
  function cierraCurva(){
    if(_graf){ try{ _graf.destroy(); }catch(e){} _graf=null; }
    var v=document.getElementById('mf-curva'); if(v) v.remove();
    document.removeEventListener('keydown', _escCurva);
  }
  /* les données du programme, quel que soit le nom qu'il leur donne */
  function loadDatosPropios(){
    if(typeof loadData==='function') return loadData();
    return (datos && datos.mesures) || [];
  }
  window.curvaEnGrande = curvaEnGrande;


  /* ══════════════════════════════════════════════════════════════════
     DÉDOUBLONNAGE DES MÉDICAMENTS (P-H, 06/09)

     Le même traitement paraissait jusqu'à sept fois : chaque extraction
     de PDF écrit le nom à sa façon — majuscules, accent, conditionnement.
         RIVAROXABAN 20 MG / 28 COMPRIMIDOS RECUBIERTOS CON PELICULA
         Rivaroxabán 20mg
         RIVAROXABAN 20mg
     …sont un seul médicament.

     On normalise : sans accent, sans casse, sans conditionnement. À nom
     égal, on garde LA PLUS RÉCENTE, et à date égale la plus complète.
     Le nom affiché est le plus court des équivalents — plus lisible.

     LE DOSSIER N'EST PAS TOUCHÉ : le nettoyage se fait à la lecture.
     Les lignes restent toutes dans le .mf.

     Plus tard : une table principio-activo pour rapprocher les
     génériques de leur marque (Aricept → donepezilo).
     ══════════════════════════════════════════════════════════════════ */
  function normMed(nombre){
    return String(nombre||'')
      .toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g,'')
      /* le conditionnement ne fait pas le médicament */
      .replace(/\s*\/.*$/,'')
      .replace(/\b\d+\s*(comprimidos?|capsulas?|sobres?|envases?)\b.*$/,'')
      .replace(/\b(recubiertos?|con pelicula|liberacion|prolongada|efg|anat)\b/g,'')
      /* « - » et « N/A » en fin de nom ne veulent rien dire */
      .replace(/\bn\s*\/\s*a\b/g,'')
      .replace(/[\s\-]+$/,'')
      /* le dosage compte : 20mg et 10mg sont deux traitements */
      .replace(/(\d+)\s*(mg|mcg|ml|ui|g)\b/g,'$1$2')
      .replace(/[^a-z0-9]+/g,' ')
      /* ce qui reste du « N/A » et du « - » après nettoyage */
      .replace(/\s+(n|na|a)$/,'')
      .trim();
  }

  function _dosisDe(m){
    var t=(m.nombre||'')+' '+(m.dosis||'');
    var d=t.match(/(\d+[.,]?\d*)\s*(mg|mcg|ml|ui|g)\b/i);
    return d? d[0].replace(/\s+/g,'').toLowerCase() : '';
  }
  function _riqueza(m){
    return ((m.dosis||m.dose)?2:0) + ((m.frecuencia||m.frequence)?2:0) + ((m.desde||m.date)?1:0) + ((m.estado||m.statut)?1:0);
  }

  /* ══════════════════════════════════════════════════════════════════
     LE DÉDOUBLONNAGE — l'algorithme de P-H (07/09/2026)

        trier par date DÉCROISSANTE
        pile = vide
        pour chaque médicament :
            clé = son principe actif (ou son nom normalisé)
            si la clé n'est pas dans la pile :
                le garder, empiler la clé

     Comme on va du plus récent au plus ancien, le premier vu est le plus
     récent — c'est celui qu'on garde. Simple, et juste.

     La table des principes actifs vit dans /Salufolio/Medicamentos/ :
     elle sert à tous les patients et survit aux versions du programme.
     ══════════════════════════════════════════════════════════════════ */
  var _principios=null, _idxPrin=null;

  function cargaPrincipios(alListo){
    if(_idxPrin){ if(alListo) alListo(_idxPrin); return; }
    if(typeof SF_PRINCIPIOS!=='undefined'){ _armaIndice(SF_PRINCIPIOS); if(alListo) alListo(_idxPrin); return; }
    var s=document.createElement('script');
    s.src = (config().principios || '../medicamentos/principios.js');
    s.onload=function(){
      _armaIndice(typeof SF_PRINCIPIOS!=='undefined'? SF_PRINCIPIOS : {});
      s.remove(); if(alListo) alListo(_idxPrin);
    };
    s.onerror=function(){ _idxPrin={}; s.remove(); if(alListo) alListo(_idxPrin); };
    document.head.appendChild(s);
  }
  function _armaIndice(P){
    _principios=P; _idxPrin={};
    Object.keys(P.principios||{}).forEach(function(k){
      _idxPrin[k]=k;
      (P.principios[k].comerciales||[]).forEach(function(c){ _idxPrin[normMed(c)]=k; });
    });
    Object.keys(P.productos||{}).forEach(function(k){
      _idxPrin[k]='@'+k;
      /* v2026.11.04 : un produit a aussi ses noms (« incopack », « pañal »…) */
      (P.productos[k].comerciales||[]).forEach(function(c){ _idxPrin[normMed(c)]='@'+k; });
    });
  }

  /* le principe actif d'un nom, s'il est connu */
  function principioDe(nombre){
    if(!_idxPrin) return null;
    var n = normMed(nombre);
    if(_idxPrin[n]) return _idxPrin[n];
    /* le nom long commence souvent par le nom connu */
    var hallado=null;
    Object.keys(_idxPrin).forEach(function(k){
      if(k && (n===k || n.indexOf(k+' ')===0)){
        if(!hallado || k.length>hallado.length) hallado=k;
      }
    });
    return hallado? _idxPrin[hallado] : null;
  }
  /* la catégorie d'un traitement : medicamento · parafarmacia · material */
  function categoriaDe(clave){
    if(!_principios || !clave) return 'medicamento';
    if(clave.charAt(0)==='@'){
      var p=(_principios.productos||{})[clave.substring(1)];
      return (p && p.categoria) || 'parafarmacia';
    }
    var q=(_principios.principios||{})[clave];
    return (q && q.categoria) || 'medicamento';
  }
  function nombreCategoria(cat, lg){
    var C=(_principios && _principios._categorias) || {};
    var t=C[cat]; if(!t) return cat;
    return t[lg||LANG_SF] || t.es || cat;
  }

  function nombrePrincipio(clave){
    if(!_principios) return clave;
    if(clave && clave.charAt(0)==='@'){
      var p=(_principios.productos||{})[clave.substring(1)];
      return p? p.nombre : clave.substring(1);
    }
    var q=(_principios.principios||{})[clave];
    return q? q.nombre : clave;
  }

  function medicamentosUnicos(lista){
    var L = (lista || medicamentos()).slice();

    /* par date DÉCROISSANTE : le plus récent d'abord */
    L.sort(function(a,b){
      var fa=(a.desde||a.fecha||a.date||''), fb=(b.desde||b.fecha||b.date||'');
      if(fa!==fb) return fb<fa? -1 : 1;
      return _riqueza(b) - _riqueza(a);
    });

    var pila = {}, salida = [];
    L.forEach(function(m){
      var _n = m.nombre || m.nom || "";
      var prin = principioDe(_n);
      var clave = prin || (normMed(_n)+'|'+_viaDe(_n));
      if(!clave || clave==='|') return;
      if(pila[clave]){                       /* déjà vu : on note la variante */
        var g=pila[clave];
        if(g._variantes.indexOf(_n)<0) g._variantes.push(_n);
        g._veces++;
        return;
      }
      var g = Object.assign({}, m);
      g._clave = clave;
      g._principio = prin? nombrePrincipio(prin) : null;
      g._categoria = categoriaDe(clave);
      g._variantes = [_n];
      g._veces = 1;
      pila[clave] = g;
      salida.push(g);
    });

    /* le nom affiché : le principe actif s'il est connu, sinon le plus court */
    salida.forEach(function(g){
      if(g._principio){ g.nombre = g._principio; }
      else { g.nombre = g._variantes.slice().sort(function(a,b){ return a.length-b.length; })[0]; }
      g.nom = g.nombre;
      /* le dossier parle espagnol, les ponts de la V1 français :
         on rend les deux, pour que chacun s'y retrouve. */
      g.estado = g.estado || g.statut;
      g.statut = g.statut || g.estado;
      /* les noms commerciaux vus, pour les montrer à côté */
      /* les noms commerciaux, raccourcis : XARELTO plutôt que
         « XARELTO 20MG 28 COMPRIMIDOS RECUBIERTOS... (BAYER) » */
      g._comerciales = g._variantes.filter(function(v){
        return normMed(v) !== normMed(g.nombre);
      }).map(function(v){
        return v.replace(/\s*\/.*$/,'')
                .replace(/\s+\d+\s*(mg|mcg|ml|g|ui)\b.*$/i,'')
                .replace(/\s*\([^)]*\)\s*$/,'')
                .trim();
      }).filter(function(v){
        if(v.length<=2) return false;
        /* inutile de répéter ce que le nom court dit déjà */
        return normMed(v).indexOf(normMed(g.nombre)) !== 0;
      });
      g._comerciales = g._comerciales.filter(function(v,i,a){ return a.indexOf(v)===i; });
    });
    return salida;
  }

  /* les noms que la table ne connaît pas — à compléter à l'usage */
  function principiosDesconocidos(lista){
    var vistos={};
    (lista||medicamentos()).forEach(function(m){
      if(!principioDe(m.nombre)) vistos[normMed(m.nombre)] = m.nombre;
    });
    return Object.keys(vistos).map(function(k){ return vistos[k]; }).sort();
  }

  function _viaDe(nombre){
    return /nebuliza/i.test(String(nombre||''))? 'neb' : '';
  }



  /* ══════════════════════════════════════════════════════════════════
     QUEL DOSSIER REGARDE-T-ON ? (P-H, 08/09)

     Avec des .mf, des .sf, des _REAL et des (copia) dans le même
     répertoire, on ne sait plus lequel on a ouvert — et deux dossiers
     ne portent pas forcément la même chose.

     L'infobulle du chip dit le nom du fichier, son dossier, et ce
     qu'il contient. Tous les programmes en profitent.
     ══════════════════════════════════════════════════════════════════ */
  function ponFuente(){
    if(!datos) return;

    /* ══ v2 (P-H, 17/09/2026) ══
       « nombre » n'existe pas ici : ce n'est qu'une variable locale
       ailleurs dans le fichier. L'erreur cassait MF.arranca chez tout
       programme, et rien ne se faisait après — ni les popups, ni le
       reste. Elle ne se voyait que dans la console.

       Le nom du fichier vit dans « ruta » ; à défaut, la matricule. */
    var n = (typeof ruta !== 'undefined' && ruta)
          ? String(ruta).replace(/^.*\//, '')
          : (matricula || '(sin nombre)');
    var c = (p_carpeta || '') ;
    var txt = n
      + (c? String.fromCharCode(10) + c : '')
      + String.fromCharCode(10)
      + (datos.events||[]).length + ' eventos · '
      + (datos.mesures||[]).length + ' extracciones · '
      + (datos.medicaments||[]).length + ' medicamentos'
      + (datos.exported? String.fromCharCode(10) + 'exportado ' + String(datos.exported).substring(0,10) : '');
    /* le lanceur l'affiche aussi dans sa bande */
    if(enMarco){
      try{ parent.postMessage({de:'modulo', tipo:'fuente', texto:txt, fichero:n}, '*'); }catch(e){}
    }
  }
  var p_carpeta = '';

  /* ══════════════════════════════════════════════════════════════════
     LE REGISTRE DES PROGRAMMES (P-H, 08/09/2026)

     Doctrine de P-H, éprouvée jadis dans son application domotique :
     un programme s'installe EN S'OUVRANT UNE FOIS. Il regarde s'il est
     déclaré ; sinon il se déclare — « Ohé, je suis là et je m'appelle
     Toto ». Si le lanceur tourne, sa carte paraît aussitôt ; sinon elle
     l'attendra au prochain démarrage.

         programa.html                → s'installe s'il est absent
         programa.html?instal=1       → force · actualise
         programa.html?instal=0       → retire (si la version correspond)
         programa.html?instal=pausa   → « en actualización »
         programa.html?instal=proximamente → « próximamente »

     QUATRE ÉTATS, et chacun dit une chose différente à qui regarde :
       vivo          la carte s'ouvre
       proximamente  il n'existe pas encore — on l'annonce
       pausa         il a existé, il reviendra
       retirado      il a existé, il ne reviendra pas ; la carte s'efface
                     après le délai de deuil (30 jours)

     « Un usager s'en servait et du jour au lendemain il disparaît :
      pas sympathique. » — P-H
     ══════════════════════════════════════════════════════════════════ */
  var REG_CLAVE = 'sf_registro';
  var DUELO_DIAS = 30;

  function registro(){
    try{ return JSON.parse(localStorage.getItem(REG_CLAVE) || '{}'); }
    catch(e){ return {}; }
  }
  function _guardaRegistro(r){
    try{ localStorage.setItem(REG_CLAVE, JSON.stringify(r)); }catch(e){}
  }

  /* le deuil : on efface ce qui est retiré depuis assez longtemps */
  function _pasaElDuelo(r){
    var hoy = Date.now();
    Object.keys(r).forEach(function(k){
      var e = r[k];
      if(e.estado==='retirado' && e.desde){
        var dias = (hoy - new Date(e.desde).getTime()) / 86400000;
        if(dias > DUELO_DIAS) delete r[k];
      }
    });
    return r;
  }

  /* « Ohé, je suis là » — le module se déclare */
  function declara(estado){
    var c = config();
    if(!c.id) return null;
    var r = _pasaElDuelo(registro());
    var ya = r[c.id];
    var nuevo = {
      id: c.id,
      version: c.version || '',
      programa: c.programa || (c.id + '.html'),
      carpeta: '../' + c.id + '/',
      icono: c.icono || '📄',
      nombre: c.nombre || c.id,
      descripcion: c.descripcion || '',
      familia: c.familia || 'ver',
      acceso: c.acceso || ['todos'],
      paleta: c.paleta || '',
      ayuda: c.ayuda || '',
      escribe: !!c.escribe,
      estado: estado || (ya && ya.estado!=='retirado' ? ya.estado : 'vivo'),
      desde: (ya && ya.estado===(estado||'vivo')) ? ya.desde : new Date().toISOString()
    };
    /* une version plus récente met à jour ; la même ne change rien */
    var cambia = !ya || ya.version !== nuevo.version || ya.estado !== nuevo.estado;
    if(cambia){
      r[c.id] = nuevo;
      _guardaRegistro(r);
      /* si le lanceur tourne, sa carte paraît tout de suite */
      if(enMarco){
        try{ parent.postMessage({de:'modulo', tipo:'declaro', ficha:nuevo}, '*'); }catch(e){}
      }
    }
    return { ficha:nuevo, cambio:cambia, antes:ya||null };
  }

  /* le retrait : seulement si les versions correspondent */
  function retira(forzar){
    var c = config();
    var r = _pasaElDuelo(registro());
    var ya = r[c.id];
    if(!ya) return { hecho:false, porque:'no estaba declarado' };
    if(!forzar && ya.version !== (c.version||'')){
      return { hecho:false, porque:'las versiones no coinciden ('+ya.version+' ≠ '+(c.version||'?')+')' };
    }
    ya.estado = 'retirado';
    ya.desde  = new Date().toISOString();
    r[c.id] = ya;
    _guardaRegistro(r);
    if(enMarco){
      try{ parent.postMessage({de:'modulo', tipo:'retiro', id:c.id, ficha:ya}, '*'); }catch(e){}
    }
    return { hecho:true, ficha:ya };
  }

  /* ce que dit chaque état, dans la langue courante */
  var AVISOS = {
    proximamente:{ es:'Próximamente', fr:'Prochainement', ca:'Properament', en:'Coming soon' },
    pausa:       { es:'En actualización — vuelva más tarde', fr:'En mise à jour — revenez plus tard',
                   ca:'En actualització — torni més tard', en:'Being updated — come back later' },
    retirado:    { es:'Este programa ya no está disponible', fr:"Ce programme n'est plus disponible",
                   ca:'Aquest programa ja no està disponible', en:'This program is no longer available' }
  };
  function avisoDe(estado, lg){
    var a = AVISOS[estado]; if(!a) return '';
    return a[lg||LANG_SF] || a.es;
  }

  /* l'installation se fait toute seule au démarrage */
  function _atiendeInstal(p){
    var q = p.instal;
    if(q === undefined || q === null || q === '') { declara(); return null; }
    if(q === '0' || q === 'no')  return { accion:'retiro',  r:retira() };
    if(q === '1' || q === 'si')  return { accion:'forzado', r:declara('vivo') };
    if(q === 'pausa' || q === 'proximamente') return { accion:q, r:declara(q) };
    declara(); return null;
  }


  /* ══════════════════════════════════════════════════════════════════
     LE POPUP MAISON pour éditer un texte long (P-H, 09/09)
     « c'est un outil disponible pour tous » — sorti d'editCell, où il
     était enfermé dans un seul programme.
       MF.popupTexto('el título', valor, function(nuevo){ ... })
     ══════════════════════════════════════════════════════════════════ */
  function popupTexto(titulo, valor, alGuardar){
    var fondo = document.createElement('div');
    fondo.style.cssText='position:fixed;inset:0;z-index:10000;background:rgba(0,0,0,.6);'
      +'display:flex;justify-content:center;align-items:center;padding:20px';
    var caja = document.createElement('div');
    caja.style.cssText='background:var(--surface);border:2px solid var(--accent);border-radius:12px;'
      +'padding:20px;width:100%;max-width:520px;box-shadow:0 14px 44px rgba(0,0,0,.5)';
    caja.innerHTML='<div style="font-family:var(--mono);font-size:12px;color:var(--accent);'
      +'text-transform:uppercase;letter-spacing:2px;margin-bottom:10px">Editar: '+titulo+'</div>';
    var ta = document.createElement('textarea');
    ta.value = valor || '';
    ta.style.cssText='width:100%;height:120px;font-family:var(--mono);font-size:13px;'
      +'background:var(--bg);color:var(--text);border:1px solid var(--border);border-radius:6px;'
      +'padding:10px;resize:vertical;line-height:1.6;box-sizing:border-box';
    caja.appendChild(ta);
    var fila = document.createElement('div');
    fila.style.cssText='display:flex;gap:8px;margin-top:12px;justify-content:flex-end';
    var bCan = document.createElement('button');
    bCan.textContent='Cancelar';
    bCan.style.cssText='padding:6px 14px;border-radius:7px;border:1px solid var(--border);'
      +'background:transparent;color:var(--muted);cursor:pointer;font-size:12.5px';
    bCan.onclick=function(){ cierra(); };
    var bOk = document.createElement('button');
    bOk.textContent='Guardar';
    bOk.style.cssText='padding:6px 16px;border-radius:7px;border:1px solid var(--accent);'
      +'background:rgba(74,143,232,.15);color:var(--text);cursor:pointer;font-size:12.5px';
    bOk.onclick=function(){ var v=ta.value.trim(); cierra(); if(alGuardar) alGuardar(v); };
    fila.appendChild(bCan); fila.appendChild(bOk); caja.appendChild(fila);
    fondo.appendChild(caja); document.body.appendChild(fondo);
    function cierra(){ if(fondo.parentNode) document.body.removeChild(fondo); }
    fondo.onclick=function(e){ if(e.target===fondo) cierra(); };
    ta.onkeydown=function(e){ if(e.key==='Escape') cierra(); };
    ta.focus(); ta.select();
    return { cierra: cierra };
  }


  /* ══════════════════════════════════════════════════════════════════
     GUARDAR — con el servidor de taller, o sin él (P-H, 10/09/2026)

     « cette affaire de navigateur qui ne peut pas écrire sur le disque
       me fastidia ! »

     Y con razón. Un navegador no puede tocar su disco: es una regla de
     seguridad, no un defecto. Sin ella cualquier página podría escribir
     en sus ficheros.

     La salida es un servidor de taller —el programa « salufolio »— que
     corre en su máquina y sí acepta escribir. Cuando está en marcha,
     todo se guarda solo. Cuando no, se descarga y usted lo coloca, como
     hasta ahora.

     MF.guarda(ruta, contenido) devuelve una promesa:
        { ok:true, como:'servidor', ruta:'pacientes/…' }
        { ok:true, como:'descarga', nombre:'…' }
     ══════════════════════════════════════════════════════════════════ */
  var _HAY_SERVIDOR = null;      /* null = todavía no lo sabemos */

  function hayServidor(){
    if(_HAY_SERVIDOR !== null) return Promise.resolve(_HAY_SERVIDOR);
    if(location.protocol === 'file:'){ _HAY_SERVIDOR = false; return Promise.resolve(false); }
    return fetch('/_soy_salufolio')
      .then(function(r){ return r.ok ? r.json() : null; })
      .then(function(d){ _HAY_SERVIDOR = !!(d && d.escribe); return _HAY_SERVIDOR; })
      .catch(function(){ _HAY_SERVIDOR = false; return false; });
  }

  function _descarga(nombre, contenido){
    var b = new Blob([contenido], {type:'application/json'});
    var a = document.createElement('a');
    a.href = URL.createObjectURL(b);
    a.download = nombre;
    a.click();
    setTimeout(function(){ URL.revokeObjectURL(a.href); }, 1000);
    return { ok:true, como:'descarga', nombre:nombre };
  }

  function guardaRuta(ruta, contenido){
    if(typeof contenido !== 'string') contenido = JSON.stringify(contenido, null, 1);
    var nombre = String(ruta).replace(/^.*\//, '');
    return hayServidor().then(function(hay){
      if(!hay) return _descarga(nombre, contenido);
      return fetch('/_guardar/' + ruta, { method:'POST', body: contenido })
        .then(function(r){ return r.json(); })
        .then(function(d){
          if(d && d.ok) return { ok:true, como:'servidor', ruta:d.ruta, octetos:d.octetos };
          return _descarga(nombre, contenido);
        })
        .catch(function(){ return _descarga(nombre, contenido); });
    });
  }

  /* lister un dossier — le serveur seul sait le faire */
  function lista(carpeta){
    return hayServidor().then(function(hay){
      if(!hay) return null;
      return fetch('/_listar/' + carpeta)
        .then(function(r){ return r.ok ? r.json() : null; })
        .then(function(d){ return (d && d.ok) ? d.contenido : null; })
        .catch(function(){ return null; });
    });
  }

  /* ══════════════════════════════════════════════════════════════════
     LO QUE SE APRENDE Y LUEGO SE CALLA (doctrina de P-H)

     « au bout de 10 fois il saura et on ne lui rappellera plus » — y
     un botón « ya lo sé » para quien no quiera esperar diez veces.
     ══════════════════════════════════════════════════════════════════ */
  function aviso(clave, texto, veces){
    veces = veces || 5;
    var k = 'sf_aviso_' + clave, n = 0;
    try{ n = parseInt(localStorage.getItem(k) || '0', 10); }catch(e){}
    if(n < 0 || n >= veces) return null;      /* ya lo sabe */
    try{ localStorage.setItem(k, String(n+1)); }catch(e){}

    var d = document.createElement('div');
    d.style.cssText = 'background:var(--surface);border:1px solid var(--warn);'
      + 'border-left:3px solid var(--warn);border-radius:0 9px 9px 0;'
      + 'padding:12px 15px;margin:10px 0;font-size:12.5px;line-height:1.65;color:var(--muted)';
    d.innerHTML = texto
      + '<div style="display:flex;justify-content:space-between;align-items:center;margin-top:9px">'
      + '<span style="font-size:10.5px;opacity:.7">' + (veces-n-1) + ' vez'
      + ((veces-n-1)===1?'':'es') + ' más y dejaré de decirlo</span>'
      + '<button style="padding:3px 11px;border-radius:6px;border:1px solid var(--border);'
      + 'background:transparent;color:var(--text);cursor:pointer;font-size:11.5px">Ya lo sé</button>'
      + '</div>';
    d.querySelector('button').onclick = function(){
      try{ localStorage.setItem(k, '-1'); }catch(e){}
      if(d.parentNode) d.parentNode.removeChild(d);
    };
    return d;
  }


  /* ══════════════════════════════════════════════════════════════════
     UNE FENÊTRE MAISON, QU'ON DÉPLACE (P-H, 11/09/2026)

     On la tire par son en-tête. Elle ne se souvient pas d'où on l'a
     mise — « c'est du luxe », dit P-H — et elle ne se redimensionne
     pas : ici ça n'a aucun intérêt.

     L'en-tête et le pied restent en place, seul le contenu défile :
     le bouton de fermeture est toujours à portée, sans descendre.

        MF.ventana('📄 el título', '<p>contenido</p>')
        MF.ventana(titulo, html, { ancho:'520px', alPie:'<button…>' })

     Rend { cierra:fn, caja:elemento } pour agir dessus ensuite.
     ══════════════════════════════════════════════════════════════════ */
  function ventana(titulo, contenido, op){
    op = op || {};
    var fondo = document.createElement('div');
    fondo.className = 'sf-ventana-fondo';
    var caja  = document.createElement('div');
    caja.className = 'sf-ventana';
    if(op.ancho) caja.style.maxWidth = op.ancho;

    caja.innerHTML =
        '<div class="sf-ventana-cab"><span class="sf-ventana-tit">' + (titulo||'') + '</span>'
      /* op.imprimir (P-H, 17/11/2026) : un 🖨 a la derecha, junto a la ✕ */
      + (op.imprimir ? '<span class="sf-ventana-acc"><span class="sf-ventana-imp">🖨</span><span class="sf-ventana-x">✕</span></span></div>'
                     : '<span class="sf-ventana-x">✕</span></div>')
      + '<div class="sf-ventana-cuerpo">' + (contenido||'') + '</div>'
      /* v2 (P-H, 11/09) : le ✕ ferme déjà — un bouton « Cerrar » en plus
         serait deux fois le même geste. Le pied ne paraît que s'il porte
         autre chose. */
      + (op.alPie ? '<div class="sf-ventana-pie">' + op.alPie + '</div>' : '');

    fondo.appendChild(caja);
    document.body.appendChild(fondo);

    function cierra(){
      document.removeEventListener('keydown', porTecla);
      if(fondo.parentNode) document.body.removeChild(fondo);
      _ocultaBurbujas();   /* la del ✕ se iba a quedar (P-H, 05/11/2026) */
      if(op.alCerrar) op.alCerrar();
    }
    function porTecla(e){ if(e.key === 'Escape') cierra(); }
    document.addEventListener('keydown', porTecla);

    fondo.onclick = function(e){ if(e.target === fondo) cierra(); };
    caja.querySelector('.sf-ventana-x').onclick = cierra;
    tip(caja.querySelector('.sf-ventana-x'), palabra('cerrar'));
    var bi = caja.querySelector('.sf-ventana-imp');
    if(bi){ tip(bi, palabra('imprimir')); bi.onclick = function(){ _ocultaBurbujas();
      imprimeHoja(caja.querySelector('.sf-ventana-cuerpo'), { titulo:caja.querySelector('.sf-ventana-tit').textContent }); }; }   /* la infobulle de la casa, no la del navegador (P-H, 05/11/2026) */
    var b = caja.querySelector('.sf-ventana-btn');
    if(b) b.onclick = cierra;

    /* ── on la tire par son en-tête ── */
    var cab = caja.querySelector('.sf-ventana-cab');
    var arrastrando = false, x0 = 0, y0 = 0, dx = 0, dy = 0;
    cab.addEventListener('mousedown', function(e){
      if(e.target.classList.contains('sf-ventana-x') || e.target.classList.contains('sf-ventana-imp')) return;
      arrastrando = true;
      x0 = e.clientX - dx; y0 = e.clientY - dy;
      cab.style.cursor = 'grabbing';
      e.preventDefault();
    });
    document.addEventListener('mousemove', function(e){
      if(!arrastrando) return;
      dx = e.clientX - x0; dy = e.clientY - y0;
      caja.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
    });
    document.addEventListener('mouseup', function(){
      arrastrando = false; cab.style.cursor = 'grab';
    });

    return { cierra: cierra, caja: caja };
  }

  /* ── le retour au panal : l'abeille, et la fermeture d'onglet ── */
  function abeja(destino){
    if(enMarco) return;   /* le cadre du lanceur porte déjà ce bouton */
    var d = destino || params().panal || '../panal/index.html';
    var b=document.createElement('div');
    b.id='mf-abeja';
    b.innerHTML='🐝';
    tip(b, palabra('volver_panal'));
    b.style.cssText='position:fixed;top:10px;right:14px;z-index:9000;font-size:26px;'
      +'cursor:pointer;opacity:.75;transition:all .25s;user-select:none';
    b.onmouseover=function(){ b.style.opacity='1'; b.style.transform='scale(1.25)'; };
    b.onmouseout =function(){ b.style.opacity='.75'; b.style.transform='scale(1)'; };
    b.onclick=function(){
      /* v3 (P-H) : beforeunload couvre la fermeture d'onglet et le
         changement de page — mais PAS l'abeille, qui part par le code.
         Ici le bouton est à nous : on pose donc une vraie question,
         avec le texte qu'on veut, ce que le navigateur interdit. */
      function salir(){
        if(window.opener && !window.opener.closed){ window.close(); }
        else { window.location.href = d; }
      }
      if(!sucio){ salir(); return; }
      preguntaSalir(salir);
    };
    document.body.appendChild(b);
  }

  /* ── ouvrir un fichier du disque (P-H : « j'ai des .sf sous la main ») ──
     Le module ne peut pas fouiller votre disque : c'est le navigateur qui
     l'interdit, et c'est heureux. Alors on lui tend le fichier. */
  var btopen;          /* le bouton 📂, gardé au moment où on le crée (P-H) */
  function abrirFichero(alCargar, alFallar){
    var i=document.createElement('input');
    i.type='file'; i.accept=HIST.extensiones_lectura.concat(['.json']).join(',');
    i.onchange=function(){
      var f=i.files[0]; if(!f) return;
      var r=new FileReader();
      r.onload=function(){
        try{
          /* l'infobulle du 📂 dit désormais QUEL dossier est chargé (P-H, 08/09) */
          if(btopen) tip(btopen, f.name);
          datos=JSON.parse(r.result);
          matricula=matriculaDe(f.name); fichero=f.name; firmaCasa=null;
          ruta=f.name; carpetaH=null; limpio();
          reanuda();
          if(alCargar) alCargar(datos);
        }catch(e){ if(alFallar) alFallar('No es un JSON válido: '+e.message); }
      };
      r.readAsText(f);
    };
    i.click();
  }

  /* le bouton, posé à côté de l'abeille */
  function botonAbrir(alCargar, alFallar){
    if(enMarco) return;   /* le cadre du lanceur porte déjà ce bouton */
    var b=document.createElement('div');
    btopen=b;
    b.id='mf-abrir';
    b.innerHTML='📂';
    tip(b, palabra('abrir_exp').split('{ext}').join(HIST.extensiones_lectura.join(' / ')));
    b.style.cssText='position:fixed;top:10px;right:52px;z-index:9000;font-size:22px;'
      +'cursor:pointer;opacity:.7;transition:all .25s;user-select:none';
    b.onmouseover=function(){ b.style.opacity='1'; b.style.transform='scale(1.2)'; };
    b.onmouseout =function(){ b.style.opacity='.7'; b.style.transform='scale(1)'; };
    b.onclick=function(){ abrirFichero(alCargar, alFallar); };
    document.body.appendChild(b);
  }

  /* ── le démarrage type d'un module ── */
  /* ══ la forme courte : ?paciente=APA0000_….mf  (P-H, 11/09) ══
     Le nom du fichier porte la matricule, donc le dossier s'en déduit.
     Un seul paramètre au lieu de deux, et ils ne peuvent plus se
     contredire. L'ancienne forme ?mf=…&carpeta=… marche toujours, et
     le 📂 reste là pour un fichier posé ailleurs. */
  function _delParametroCorto(p){
    if(p.mf || !p.paciente) return p;
    var n = p.paciente;
    var m = /^([A-Za-z]{2,4}\d{3,6})_/.exec(n);
    if(!m) return p;
    p.mf = n;
    p.carpeta = '../pacientes/' + m[1] + '/';
    return p;
  }

  /* ══ OBSOLETO (P-H, 10/11/2026 : « on marque obsolète dans le médicament, pas de poubelle et pas
     d'affichage » ; 12/11/2026 : una sola regla, aquí) ══
     La línea sigue en el .sf, pero los módulos que solo LEEN (« escribe »: false en su .js) reciben
     el expediente sin ella : ninguno tiene que saberlo. Los que ESCRIBEN lo reciben entero — si
     no, al guardar, las líneas obsoletas desaparecerían del .sf. */
  function esObsoleto(m){
    var s = String((m && (m.statut || m.estado)) || '').toLowerCase();
    return s === 'obsoleto' || s === 'obsolete' || s === 'obsolète';
  }
  function soloLee(){ try{ return typeof SF_CONFIG !== 'undefined' && !!SF_CONFIG && SF_CONFIG.escribe === false; }catch(e){ return false; } }
  var _VISTA = { de:null, n:-1, v:null };
  function vista(d){
    if(!d || !soloLee() || !Array.isArray(d.medicaments) || !d.medicaments.some(esObsoleto)) return d;
    if(_VISTA.de === d && _VISTA.n === d.medicaments.length) return _VISTA.v;
    var v = Object.assign({}, d);
    v.medicaments = d.medicaments.filter(function(m){ return !esObsoleto(m); });
    _VISTA = { de:d, n:d.medicaments.length, v:v };
    return v;
  }

  function arranca(opciones){
    /* el expediente que recibe el módulo : sin los obsoletos si solo lee */
    if(opciones && typeof opciones.alCargar === 'function' && !opciones._vista){
      var _alc = opciones.alCargar;
      opciones.alCargar = function(d, p){ return _alc(vista(d), p); };
      opciones._vista = true;
    }
    var p=params();
    avisaNavegador();
    /* la forme courte : ?paciente=APA0000_….mf — le dossier se déduit */
    if(!p.mf && p.paciente){
      p.mf = p.paciente;
      var _m = /^([A-Za-z]{2,4}\d{3,6})_/.exec(p.paciente);
      if(_m && !p.carpeta) p.carpeta = _raizPacientes() + _m[1] + '/';
    }
    /* ══ v7 (P-H) — DANS LE CADRE DU LANCEUR ══
       Quand le module vit dans l'iframe du lanceur (?enMarco=1), il ne
       s'occupe plus de rien : ni du fichier, ni du cadre, ni de l'abeille.
       Le lanceur lui envoie le dossier par postMessage ; le module lui
       renvoie ses modifications, et c'est le lanceur qui enregistre.
       Un seul .mf, un seul 💾, un seul cadre. */
    PERFIL = p.perfil || null;
    p_carpeta = p.carpeta || '';
    if(p.idioma) LANG_SF = p.idioma;
    cargaPrincipios();
    var _inst = _atiendeInstal(p);
    if(_inst && opciones && opciones.alInstalar) opciones.alInstalar(_inst);
    setTimeout(function(){ ponVersion(); aplicaIdioma(LANG_SF); ponFuente(); }, 120);
    if(p.enMarco){
      enMarco = true;
      cargaPaletas(nombreDelModulo());
      /* v9 (P-H) : dans le cadre, l'en-tête du module fait doublon avec le
         bandeau du lanceur — on le cache. Il reste quand le module est
         ouvert seul, où il est le seul repère. */
      var h=document.querySelector('[data-cabecera], header.mod, header');
      if(h) h.style.display='none';
      /* v7c (P-H) : la matricule vient dans l'adresse — le module va
         chercher le fichier lui-même, comme quand il vit seul. Le canal
         par message ne sert plus que pour un fichier ouvert au 📂. */
      /* v11 (P-H : « la palette n'est pas prise en compte par les
         modules ») — l'écouteur n'était posé qu'en SECOURS, quand le
         chargement par matricule échouait. Dans le cas normal, le module
         n'entendait donc jamais le lanceur : ni la palette, ni la barre.
         On l'écoute toujours. */
      escuchaAlLanzador(opciones, p);

      /*
      modif Pierre Giraud 23/11/2026 12:27
      --------------------------------------
      if(p.mf){
        return carga(p.mf, p.carpeta||'')
          .then(function(d){ if(opciones&&opciones.alCargar) opciones.alCargar(d, p); return d; })
          .catch(function(){ return null; });
      }
      return Promise.resolve(null);
      /*------------------------------------*/
      // En mode Casa (enMarco), on n’essaie plus de fetch le .sf.
      // Le lanceur envoie les données par postMessage.
      if(p.mf){
        matricula = matriculaDe(p.mf);
      }
      return Promise.resolve(null);
      //--------------------------------
    }
    return arrancaSuelto(opciones, p);
  }

  function escuchaAlLanzador(opciones, p){
      window.addEventListener('message', function(ev){
        var d=ev.data||{};
        if(d.de!=='lanzador') return;
        if(d.tipo==='barra-clic'){ if(_alBarra) _alBarra(d.id); return; }
        /* v10 (P-H : « le clair/obscur n'est pas pris en compte par les
           modules ») — chacun vit dans son iframe, il ne saurait pas seul
           quel thème on a choisi. Le lanceur le lui envoie. */
        if(d.tipo==='paleta'){
          if(d.v){ Object.keys(d.v).forEach(function(k){
            document.documentElement.style.setProperty(k, d.v[k]); });
            if(d.id) MI_PALETA=d.id;
            if(opciones&&opciones.alPaleta) opciones.alPaleta(MI_PALETA); return; }
          if(d.id){ aplicaPaleta(d.id); return; }
          Object.keys(d.v||{}).forEach(function(k){
            document.documentElement.style.setProperty(k, d.v[k]);
          });
          return;
        }
        /* le lanceur demande quelles palettes on connaît, et laquelle on porte */
        /* TABLA DE ESTILOS (P-H, 06/10/2026) : la casa envia los roles ya
           fusionados ; aqui se vuelven una hoja de estilo. */
        if(d.tipo==='estilos'){ aplicaEstilos(d.roles||{});
          if(opciones&&opciones.alEstilos) opciones.alEstilos(ROLES); return; }
        if(d.tipo==='idioma'){
          aplicaIdioma(d.idioma||'es');
          if(opciones&&opciones.alIdioma) opciones.alIdioma(LANG_SF); return; }
        if(d.tipo==='perfil'){ PERFIL=d.perfil||null; aplicaPerfil();
          if(opciones&&opciones.alPerfil) opciones.alPerfil(PERFIL); return; }
        if(d.tipo==='dime-paleta'){
          try{ parent.postMessage({de:'modulo', tipo:'mis-paletas',
                paletas:PALETAS, actual:MI_PALETA, modulo:MI_NOMBRE}, '*'); }catch(e){}
          return;
        }
        if(d.tipo==='sin-expediente'){
          if(opciones&&opciones.alFallar) opciones.alFallar('Abra un expediente con 📂 en la banda de arriba');
          return;
        }
        if(d.tipo==='expediente'){ setTimeout(ponFuente, 60);
          datos = d.datos; matricula = d.nombre || 'expediente'; fichero = d.fichero || null; firmaCasa = d.firma || null;   /* el estado de la firma, juzgado por la Casa al abrir */
          if(opciones&&opciones.alCargar) opciones.alCargar(datos, p);
        }
      });
      /* v7b (P-H : « le module n'affiche rien ») — le lanceur envoyait le
         dossier avant que l'écouteur soit posé : le message tombait dans
         le vide. Le module le RÉCLAME donc, et le redemande une fois si
         rien n'est venu — le lanceur peut n'être pas prêt lui non plus. */
      var pedido = function(){
        try{ parent.postMessage({de:'modulo', tipo:'listo'}, '*'); }catch(e){}
      };
      if(!p.mf){
        pedido();
        setTimeout(function(){ if(!datos) pedido(); }, 150);
        setTimeout(function(){ if(!datos) pedido(); }, 600);
      } else {
        /* on a la matricule : on ne réclame que la palette */
        try{ parent.postMessage({de:'modulo', tipo:'listo'}, '*'); }catch(e){}
      }
  }

  /* le nom du module se déduit de l'adresse : curvas.html → curvas */
  function nombreDelModulo(){
    var n=location.pathname.split('/').pop().replace(/\.html$/i,'');
    return n || 'modulo';
  }

  function arrancaSuelto(opciones, p){
    PERFIL = p.perfil || null;
    cargaPaletas(nombreDelModulo());

    /* v5 (P-H) : le dossier peut avoir été ouvert sur la page d'accueil.
       Le module le reprend sans rien redemander — une seule ouverture
       pour toute la session. */
    if(p.sesion){
      try{
        var g=sessionStorage.getItem('mf_datos');
        if(g){
          datos=JSON.parse(g);
          matricula=sessionStorage.getItem('mf_nombre')||'expediente';
          abeja(p.panal); botonGuardar();
          botonAbrir(function(d){ if(opciones&&opciones.alCargar) opciones.alCargar(d,p); },
                     function(m){ if(opciones&&opciones.alFallar) opciones.alFallar(m); });
          reanuda();
          if(opciones&&opciones.alCargar) opciones.alCargar(datos, p);
          return Promise.resolve(datos);
        }
      }catch(e){}
    }
    var mat=p.mf || p.paciente || (opciones&&opciones.porDefecto);
    abeja(p.panal);
    botonGuardar();
    botonAbrir(
      function(d){ if(opciones&&opciones.alCargar) opciones.alCargar(d, p); },
      function(m){ if(opciones&&opciones.alFallar) opciones.alFallar(m); }
    );
    if(!mat){
      /* sans matricule, le module attend qu'on lui tende un fichier */
      if(opciones&&opciones.alFallar) opciones.alFallar('Toque 📂 arriba a la derecha para abrir un expediente (.sf), o llame al módulo con …?mf=MATRICULA');
      return Promise.resolve(null);
    }
    return carga(mat, (opciones&&opciones.carpeta)||'')
      .then(function(d){ reanuda(); if(opciones&&opciones.alCargar) opciones.alCargar(datos, p); return datos; })
      .catch(function(e){ if(opciones&&opciones.alFallar) opciones.alFallar(e.message); throw e; });
  }

  /* ══ PDF DEL PACIENTE (P-H, 06/10/2026) ══
     MF.pdfRespuesta(nombre) devuelve una Response (como fetch) con el PDF de  pacientes/<mat>/sources/ .
     Dentro de la Casa : se lo pide por mensaje (« pide-pdf »). Si la Casa no puede, o no hay Casa : el servidor
     localhost:7777 de antes, sólo como socorro. Nunca lanza : sin PDF devuelve una Response 404 que lleva
     el MOTIVO en la cabecera X-Sf-Motivo (MF.motivoPdf lo dice con palabras). */
  var MOTIVOS_PDF = {
    'carpeta-no-autorizada': { es:'la Casa aún no tiene acceso a la carpeta de pacientes en este sitio',
      fr:'la Casa n’a pas encore accès au dossier des patients sur ce site', ca:'la Casa encara no té accés a la carpeta de pacients en aquest lloc',
      en:'the Casa has no access to the patients folder on this site yet' },
    'sin-sources': { es:'el paciente no tiene carpeta sources/', fr:'le patient n’a pas de dossier sources/', ca:'el pacient no té carpeta sources/', en:'the patient has no sources/ folder' },
    'no-esta': { es:'archivo no encontrado en sources/', fr:'fichier introuvable dans sources/', ca:'arxiu no trobat a sources/', en:'file not found in sources/' },
    'sin-respuesta': { es:'la Casa no ha respondido', fr:'la Casa n’a pas répondu', ca:'la Casa no ha respost', en:'the Casa did not answer' },
    'sin-casa': { es:'el programa no está dentro de la Casa', fr:'le programme n’est pas dans la Casa', ca:'el programa no és dins la Casa', en:'the program is not inside the Casa' }
  };
  /* LAS PALABRAS COMUNES (P-H, 05/11/2026) : las que todos los programas dicen igual — en las cuatro lenguas, una sola vez */
  var PALABRAS = { cerrar: { es:'Cerrar', fr:'Fermer', ca:'Tancar', en:'Close' },
                   plegar_cerrar: { es:'Clic para cerrar', fr:'Clic pour fermer', ca:'Clic per a tancar', en:'Click to close' },
                   plegar_abrir:  { es:'Clic para abrir',  fr:'Clic pour ouvrir', ca:'Clic per a obrir',  en:'Click to open' },
                   imprimir:      { es:'Imprimir', fr:'Imprimer', ca:'Imprimir', en:'Print' },
                   /* v2026.12.16-09:36:15 (P-H, 16/12/2026) : las burbujas de los botones de mf.js, antes en duro y en español */
                   guardar:       { es:'Guardar el expediente', fr:'Enregistrer le dossier', ca:'Desar l’expedient', en:'Save the record' },
                   sin_guardar:   { es:'Hay cambios sin guardar en el fichero', fr:'Des changements ne sont pas encore enregistrés dans le fichier', ca:'Hi ha canvis sense desar al fitxer', en:'There are unsaved changes in the file' },
                   guardado_auto: { es:'Guardado automáticamente', fr:'Enregistré automatiquement', ca:'Desat automàticament', en:'Saved automatically' },
                   volver_panal:  { es:'Volver al panal', fr:'Revenir au panal', ca:'Tornar al panal', en:'Back to the panal' },
                   abrir_exp:     { es:'Abrir un expediente del disco ({ext})', fr:'Ouvrir un dossier depuis le disque ({ext})', ca:'Obrir un expedient del disc ({ext})', en:'Open a record from disk ({ext})' } };
  /* ══ LA HOJA IMPRESA (P-H, 17/11/2026) ══
     MF.imprimeHoja(nodo, { titulo, centro }) : imprime SOLO ese nodo, en su hoja,
     con el pie de Salufolio y la paleta de papel. El código vive en
     comun/imprime-hoja.js (uno para todos, la Casa incluida) ; aquí, los textos. */
  var TXT_IMP = {
    es : { marca:'Salufolio © 2026 Pierre-Henri Giraud · salufolio.com', pagina:'Página {n} / {t}' },
    fr : { marca:'Salufolio © 2026 Pierre-Henri Giraud · salufolio.com', pagina:'Page {n} / {t}' },
    ca : { marca:'Salufolio © 2026 Pierre-Henri Giraud · salufolio.com', pagina:'Pàgina {n} / {t}' },
    en : { marca:'Salufolio © 2026 Pierre-Henri Giraud · salufolio.com', pagina:'Page {n} / {t}' }
  };
  function _conScript(cond, src, fn){
    if(cond()) return fn();
    var sc = document.createElement('script'); sc.src = src;
    sc.onload = function(){ fn(); }; sc.onerror = function(){ fn(); };
    document.head.appendChild(sc);
  }
  function imprimeHoja(nodo, op){
    op = op || {};
    if(typeof nodo === 'string') nodo = document.querySelector(nodo);
    if(!nodo){ window.print(); return; }
    var T = TXT_IMP[LANG_SF] || TXT_IMP.es, centro = op.centro;
    if(centro == null){ try{ var pa = paciente() || {}; centro = pa.etiqueta || pa.matricula || ''; }catch(e){ centro = ''; } }
    _conScript(function(){ return typeof SF_LANZADOR !== 'undefined'; }, (config().lanzador || '../casa/casa.js'), function(){
      var L = (typeof SF_LANZADOR !== 'undefined') ? SF_LANZADOR : {};
      var id = L.paleta_impresion || 'papel';
      var pal = (PALETAS || []).concat(L.paletas || []).filter(function(x){ return x && x.id === id; })[0];
      _conScript(function(){ return !!window.SF_IMPRIME; }, '../comun/imprime-hoja.js', function(){
        if(!window.SF_IMPRIME){ window.print(); return; }
        window.SF_IMPRIME(nodo, { titulo:op.titulo, centro:centro, marca:T.marca, pagina:T.pagina, vars:pal ? pal.v : {}, lang:LANG_SF });
      });
    });
  }
  function palabra(k){ var t = PALABRAS[k]; return t ? (t[LANG_SF] || t.es) : k; }
  /* la burbuja del título de un cuadro plegable sigue su estado (P-H, 05/11/2026) */
  /* el texto se elige AL PASAR el ratón : así vale la lengua de ese momento, no la del arranque */
  function plegableTip(cab, abierto){
    cab._sfAbierto = !!abierto; tip(cab, ' '); var en = cab.onmouseenter;
    cab.onmouseenter = function(){ en.call(cab); var b = document.getElementById('mf-tip');
      if (b && tips()) b.textContent = palabra(cab._sfAbierto ? 'plegar_cerrar' : 'plegar_abrir'); };
  }
  function motivoPdf(mo){ var t = MOTIVOS_PDF[mo] || MOTIVOS_PDF['no-esta']; return t[LANG_SF] || t.es; }
  /* ══ EL NOMBRE REAL DE UN DOCUMENTO (P-H, 04/11/2026) ══
     « prend PDF034 et non le fichier réel » : las tomas guardan el
     identificador (PDF034) ; el nombre del fichier vive UNA vez en la tabla
     del expediente — "pdfs": {"archivos": {"PDF034": "PRL_17072026071302.pdf"}}.
     Nadie la leía : se buscaba un « PDF034.pdf » que no existe, y el último
     recurso iba a buscarlo… a otro paciente. Aquí se traduce. Sin entrada
     en la tabla, el nombre sigue siendo el identificador, como antes. */
  function _nombrePdf(nombre){
    var stem = String(nombre||'').replace(/\.pdf$/i, '');
    var A = (datos && datos.pdfs && datos.pdfs.archivos) || {};
    var v = A[stem] || A[stem.toUpperCase()];
    if(v && typeof v === 'object') v = v.file || v.archivo || v.nombre || '';
    return v ? String(v).split('/').pop().replace(/\.pdf$/i, '') : stem;
  }
  /* EL TÍTULO DE UN DOCUMENTO (P-H, 04/11/2026) : « PDF009:DSF2026/RPE_17072026065605.pdf » —
     la matrícula del documento, el expediente del paciente, el nombre del fichero en el disco.
     Sin entrada en la tabla archivos : « PDF009:DSF2026/? », no se inventa un nombre. */
  function tituloPdf(nombre){
    if(!datos) return String(nombre||'');   /* expediente aún no cargado : el nombre tal cual, como antes */
    var id = String(nombre||'').replace(/\.pdf$/i, ''), real = _nombrePdf(id);
    var exp = matricula || (datos && (datos.matricula || datos.paciente)) || '';
    if(typeof exp !== 'string') exp = '';
    return id + ':' + (exp ? exp + '/' : '') + (real !== id ? real + '.pdf' : '?');
  }
  function pdfRespuesta(nombre){
    var stem = _nombrePdf(nombre), motivo = 'sin-respuesta';
    /* B (P-H, 04/11/2026) : el último recurso ya NO es el servidor 7777, que buscaba en TODO
       ~/Salufolio y devolvió el PDF034 de otro paciente. Solo la carpeta del paciente abierto
       (la de la dirección, ?carpeta=…) — « un PDF vive en pacientes/<matrícula>/sources/ y en
       ningún otro sitio » (P-H, 06/10/2026). Mejor un documento ausente que un documento falso. */
    var socorro = function(){
      var no = function(){ return new Response(null, {status:404}); };
      if(!p_carpeta) return Promise.resolve(no());
      return fetch(String(p_carpeta).replace(/\/?$/, '/') + 'sources/' + encodeURIComponent(stem) + '.pdf')
        .then(function(x){ return x.ok ? x.blob() : null; })
        .then(function(b){
          if(!b) return no();
          return b.slice(0, 5).arrayBuffer().then(function(a){
            var c = String.fromCharCode.apply(null, new Uint8Array(a));
            return c.indexOf('%PDF') === 0 ? new Response(b, {status:200, headers:{'Content-Type':'application/pdf'}}) : no();
          });
        })
        .catch(no);
    };
    var fin404 = function(r){ if(r) return r;
      return socorro().then(function(x){ return x.ok ? x : new Response(null, {status:404, headers:{'X-Sf-Motivo': motivo}}); }); };
    var enCasa = false; try{ enCasa = window.parent && window.parent !== window; }catch(e){}
    if(!enCasa){ motivo = 'sin-casa'; return fin404(null); }
    return new Promise(function(resuelve){
      var id = 'pdf' + Date.now() + '_' + Math.floor(Math.random()*1e6), listo = false;
      function fin(r){ if(listo) return; listo = true; window.removeEventListener('message', oye); resuelve(r); }
      function oye(ev){ var d = ev.data || {};
        if(d.de !== 'lanzador' || d.tipo !== 'pdf' || d.id !== id) return;
        if(d.ok && d.archivo) fin(new Response(d.archivo, {status:200, headers:{'Content-Type':'application/pdf'}}));
        else { motivo = d.motivo || 'no-esta'; fin(null); } }
      window.addEventListener('message', oye);
      setTimeout(function(){ fin(null); }, 60000);   /* la Casa puede estar esperando que se elija la carpeta */
      try{ parent.postMessage({de:'modulo', tipo:'pide-pdf', id:id, nombre:stem}, '*'); }catch(e){ fin(null); }
    }).then(fin404);
  }
  /* ══════════════════════════════════════════════════════════════════
     LA CLAVE DE LA IA — UNA SOLA, PARA TODOS (P-H, 04/11/2026)

     « Dans Tabla, il me demande de configurer ma clé API dans Datos
       alors qu'elle est configurée dans l'acquisition automatique. »

     La misma clave vivía bajo TRES nombres : sf_api_key (adquisición
     automática), sf_apikey (informes), mt_apikey (tabla, curvas, la V1).
     Cada programa buscaba el suyo. Ahora hay UNO, sf_api_key — el de la
     adquisición, con sus hermanos sf_api_modelo y sf_api_tokens — y una
     sola manera de leerlo, de guardarlo y de pedirlo.
     claveIA()      : la clave ; si solo existe con un nombre antiguo, se
                      copia una vez bajo el bueno (los antiguos se quedan,
                      la V1 los sigue leyendo).
     guardaClaveIA(k): la guarda ; vacía, la borra con todos sus nombres.
     pideClave(alGuardar) : la ventana de la casa (la de los informes, que
                      P-H validó), para cualquier programa.
     ══════════════════════════════════════════════════════════════════ */
  var CLAVE_NOMBRE = 'sf_api_key', CLAVE_ANTIGUOS = ['sf_apikey', 'mt_apikey'];
  function claveIA(){
    try{
      var k = localStorage.getItem(CLAVE_NOMBRE) || '';
      if(!k) for(var i = 0; i < CLAVE_ANTIGUOS.length && !k; i++){
        k = localStorage.getItem(CLAVE_ANTIGUOS[i]) || '';
        if(k) localStorage.setItem(CLAVE_NOMBRE, k);
      }
      return String(k).trim();
    }catch(e){ return ''; }
  }
  function guardaClaveIA(k){
    k = String(k || '').trim();
    try{
      if(k) localStorage.setItem(CLAVE_NOMBRE, k);
      else [CLAVE_NOMBRE].concat(CLAVE_ANTIGUOS).forEach(function(n){ localStorage.removeItem(n); });
    }catch(e){}
    return k;
  }
  var CLAVE_TX = {
    titulo:  { es:'La clave de la API', fr:'La clé de l’API', ca:'La clau de l’API', en:'The API key' },
    que:     { es:'Para pedir un comentario a la IA hace falta una clave de la API de Anthropic. Se guarda en este navegador y no sale de él.',
               fr:'Pour demander un commentaire à l’IA, il faut une clé de l’API d’Anthropic. Elle se garde dans ce navigateur et n’en sort pas.',
               ca:'Per demanar un comentari a la IA cal una clau de l’API d’Anthropic. Es guarda en aquest navegador i no n’ix.',
               en:'To ask the AI for a comment you need an Anthropic API key. It is kept in this browser and never leaves it.' },
    donde:   { es:'Se pone una sola vez : vale para todos los programas de Salufolio.', fr:'On la pose une seule fois : elle vaut pour tous les programmes de Salufolio.',
               ca:'Es posa una sola vegada : val per a tots els programes de Salufolio.', en:'Set it once: it works for every Salufolio program.' },
    corta:   { es:'Eso no parece una clave. Empieza por sk-ant-', fr:'Ça ne ressemble pas à une clé. Elle commence par sk-ant-',
               ca:'Això no sembla una clau. Comença per sk-ant-', en:'That doesn’t look like a key. It starts with sk-ant-' },
    ok:      { es:'Guardar', fr:'Garder', ca:'Guardar', en:'Save' },
    no:      { es:'Cancelar', fr:'Annuler', ca:'Cancel·lar', en:'Cancel' },
    obtener: { es:'Cómo conseguir una clave', fr:'Comment obtenir une clé', ca:'Com aconseguir una clau', en:'How to get a key' },
    como:    { es:'Para conseguir una clave :\n\n1 · Abra console.anthropic.com y cree una cuenta si no la tiene.\n2 · Vaya a Settings → API keys.\n3 · Toque « Create Key » y copie lo que sale.\n4 · Péguelo en el campo de Salufolio.\n\nLa clave se guarda en este navegador y no sale de él. Cada llamada cuesta unos céntimos.',
               fr:'Pour obtenir une clé :\n\n1 · Ouvrez console.anthropic.com et créez un compte si vous n’en avez pas.\n2 · Allez dans Settings → API keys.\n3 · Touchez « Create Key » et copiez ce qui sort.\n4 · Collez-le dans le champ de Salufolio.\n\nLa clé se garde dans ce navigateur et n’en sort pas. Chaque appel coûte quelques centimes.',
               ca:'Per aconseguir una clau :\n\n1 · Obriu console.anthropic.com.\n2 · Aneu a Settings → API keys.\n3 · Toqueu « Create Key » i copieu el que ix.\n4 · Apegueu-ho al camp de Salufolio.\n\nLa clau es guarda en aquest navegador. Cada crida costa uns cèntims.',
               en:'To get a key:\n\n1 · Open console.anthropic.com and create an account if you have none.\n2 · Go to Settings → API keys.\n3 · Tap “Create Key” and copy what comes out.\n4 · Paste it into Salufolio’s field.\n\nThe key stays in this browser. Each call costs a few cents.' },
    invita:  { es:'Puede pedir un comentario a la IA :', fr:'On peut demander un commentaire à l’IA :', ca:'Podeu demanar un comentari a la IA :', en:'You can ask the AI for a comment:' },
    poner:   { es:'poner la clave', fr:'poser la clé', ca:'posar la clau', en:'set the key' }
  };
  function textoClave(k){ var t = CLAVE_TX[k] || {}; return t[LANG_SF] || t.es || k; }
  function pideClave(alGuardar){
    var e = function(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;'); };
    var html = '<p style="margin:0 0 10px">' + e(textoClave('que')) + '</p>'
      + '<input type="password" class="sf-clave-campo" autocomplete="off" spellcheck="false" placeholder="sk-ant-api03-…" '
      + 'style="width:100%;box-sizing:border-box;padding:7px 9px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);color:var(--text);font-family:var(--mono)">'
      + '<div class="sf-clave-aviso" style="color:var(--warn);min-height:1.4em;margin-top:4px"></div>'
      + '<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:6px">'
      + '<button class="btn sf-clave-ok" disabled style="border-color:var(--accent);font-weight:700">' + e(textoClave('ok')) + '</button>'
      + '<button class="btn sf-clave-no">' + e(textoClave('no')) + '</button>'
      + '<button class="btn sf-clave-como">' + e(textoClave('obtener')) + '</button></div>'
      + '<p style="margin:10px 0 0;color:var(--muted)">' + e(textoClave('donde')) + '</p>';
    var v = ventana('🔑 ' + e(textoClave('titulo')), html, { ancho:'480px' });
    var caja = v.caja, campo = caja.querySelector('.sf-clave-campo'), bOk = caja.querySelector('.sf-clave-ok');
    campo.value = claveIA();
    bOk.disabled = campo.value.length < 20;
    setTimeout(function(){ try{ campo.focus(); }catch(x){} }, 30);
    campo.addEventListener('input', function(){ bOk.disabled = campo.value.trim().length < 20; caja.querySelector('.sf-clave-aviso').textContent = ''; });
    campo.addEventListener('keydown', function(ev){ if(ev.key === 'Enter' && !bOk.disabled) bOk.click(); });
    bOk.onclick = function(){
      var k = campo.value.trim();
      if(k.length < 20){ caja.querySelector('.sf-clave-aviso').textContent = textoClave('corta'); return; }
      guardaClaveIA(k); v.cierra();
      if(alGuardar) alGuardar(k);
    };
    caja.querySelector('.sf-clave-no').onclick = function(){ v.cierra(); };
    caja.querySelector('.sf-clave-como').onclick = function(){
      popupTexto(textoClave('obtener'), textoClave('como'), function(){});
      setTimeout(function(){ try{ window.open('https://console.anthropic.com/settings/keys', '_blank', 'noopener'); }catch(x){} }, 200);
    };
    return v;
  }

  return { arranca:arranca, carga:carga, pdfRespuesta:pdfRespuesta, palabra:palabra, plegableTip:plegableTip, eventosRegistros:eventosRegistros, tituloPdf:tituloPdf, nombrePdf:function(x){ return _nombrePdf(x); }, motivoPdf:motivoPdf, params:params, abeja:abeja, abrirFichero:abrirFichero,
           guarda:guarda, guardaEnCarpeta:guardaEnCarpeta, permisoCarpeta:permisoCarpeta, tocado:tocado, limpio:limpio, hayCambios:hayCambios, aviso:aviso,
           guardaTrabajo:guardaTrabajo, hayTrabajo:hayTrabajo, olvidaTrabajo:olvidaTrabajo,
           enMarco:function(){return enMarco;}, barra:barra, barraActivos:barraActivos, estado:estado,
           paletas:paletas, paletaActual:paletaActual, aplicaPaleta:aplicaPaleta, aplicaEstilos:aplicaEstilos, estilo:estilo,
           perfil:perfil, esPerfil:esPerfil, siPerfil:siPerfil, aplicaPerfil:aplicaPerfil,
           glosario:glosario, glosarioTodo:glosarioTodo, explica:explica, abreGlosario:abreGlosario,
           muestraGlosario:muestraGlosario, curvaEnGrande:curvaEnGrande,
           rubricas:rubricas, idiomas:idiomas, dice:dice, cierra:cierra,
           ponVersion:ponVersion, tip:tip, tips:tips, ptips:ptips,
           esDemo:esDemo, rutaPdf:rutaPdf, letreroDemo:letreroDemo, popupTexto:popupTexto, config:config, cargaConfig:cargaConfig,
           guarda:guarda, guardaRuta:guardaRuta, lista:lista, hayServidor:hayServidor, aviso:aviso,
           ventana:ventana, imprimeHoja:imprimeHoja, claveIA:claveIA, guardaClaveIA:guardaClaveIA, pideClave:pideClave, textoClave:textoClave,
           registro:registro, declara:declara, retira:retira, avisoDe:avisoDe,
           ponFuente:ponFuente,
           aplicaIdioma:aplicaIdioma, idioma:idioma, formaPlural:formaPlural, clavePlural:clavePlural,
           datos:function(){return vista(datos);}, esObsoleto:esObsoleto,
           pdfAlta:pdfAlta, pdfBaja:pdfBaja, pdfCitas:pdfCitas, pdfNumero:pdfNumero, pdfContador:function(p){ return pdfContador(p || _pdfTabla(datos)); }, matricula:function(){return matricula;}, fichero:function(){return fichero;}, firma:function(){return firmaCasa;},
           paciente:paciente, ponPaciente:ponPaciente, mesures:mesures, claves:claves,
           mesuresCanon:mesuresCanon, parametro:parametro, parametros:parametros,
           procedencia:procedencia, procedenciaMedida:procedenciaMedida, profesional:profesional, aliasMeds:aliasMeds, esCronico:esCronico, medNuevo:medNuevo,
           eventos:eventos, medicamentos:medicamentos,
           medicamentosUnicos:medicamentosUnicos, normMed:normMed,
           principioDe:principioDe, principiosDesconocidos:principiosDesconocidos,
           categoriaDe:categoriaDe, nombreCategoria:nombreCategoria,
           cargaPrincipios:cargaPrincipios };
})();
