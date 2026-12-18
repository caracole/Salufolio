/* ══════════════════════════════════════════════════════════════════════
   EL COMENTARIO DE LA IA — /Salufolio/comun/comentario-ia.js
   Versión 2026.12.16-11:38:30
   (16/12/2026 : LOS COMENTARIOS VIVEN JUNTO AL .sf — pacientes/<matrícula>/comentarios-ia.js — y ya no solo en el navegador.
    Un registro por pregunta : fecha · módulo · dónde · IA · prompt · pregunta · respuesta. Mismo módulo, mismo sitio, misma IA :
    la respuesta nueva sustituye ; otra IA : las dos se quedan. lee() y guarda() se llaman como antes ; todos(), listo() y
    dondeSeGuarda() son nuevos. SF_COMENTARIO_IA.fichero === true lo anuncia. Ver « LA MEMORIA ».)
   (13/12/2026 : preguntaImpresion(alAceptar, op) acepta op.casillas — casillas de más que el programa que llama pide (el anexo de la hoja de especialidad) ;
    vuelven en f.casillas. Sin op.casillas, la ventana es la de siempre. SF_COMENTARIO_IA.casillas === true lo anuncia.)
   (05/11/2026 : imprime() acepta o.cuerpo y o.css — una hoja ya compuesta.)
   (05/11/2026 : el pie de cada página impresa ; el modelo viene de comun/modelos-ia.js.)
   (05/11/2026 : pide(d, series, op) — otro prompt y sus huecos, para el constat de un año.)
   (04/11/2026, tarde : la ventana en tres pisos — SF_COMENTARIO_IA.ventana().)
   (04/11/2026, tarde : la hoja impresa — SF_COMENTARIO_IA.imprime() ; resumen() de lo enviado.)
   (04/11/2026, tarde : la curva en su propio piso de altura fija — se acabó el vaivén.)

   « Curvas — le commentaire clinique ne fonctionne pas — muet. »
                                                        — P-H, 04/11/2026
   « Le sexe et l'âge, et aussi les diagnostics du dossier, bien que cela
     pourrait faire l'objet d'une option au moment de la sollicitation. »

   Courbes había heredado de la V1 la ventana del comentario, pero no la
   maquinaria. Aquí está, UNA vez, para Courbes y — más adelante — para la
   Tabla. Lo que cambia respecto de la V1 :
     · el prompt vive fuera del código (comun/prompt-comentario-curva.js) ;
     · el contexto del paciente sale de SU expediente — sexo, edad y, si se
       marca la casilla, sus diagnósticos y antecedentes activos — y no de
       una frase escrita para una sola paciente ;
     · nada que identifique a la persona sale nunca : ni nombre, ni SIP,
       ni historia ; solo el contexto y las series de valores ;
     · la respuesta viene en la lengua de la casa ;
     · la clave es la única de Salufolio (MF.claveIA) ;
     · los textos, en las cuatro lenguas, sin la palabra « Claude ».
   Los comentarios se guardan en la carpeta del paciente, junto a su .sf
   (comentarios-ia.js) ; sin carpeta, en este navegador. El expediente no se toca.
   ══════════════════════════════════════════════════════════════════════ */
var SF_COMENTARIO_IA = window.SF_COMENTARIO_IA = (function(){

  var TX = {
    envia:      { es:'Se envía a la IA :', fr:'Envoyé à l’IA :', ca:'S’envia a la IA :', en:'Sent to the AI:' },
    mujer:      { es:'mujer', fr:'femme', ca:'dona', en:'woman' },
    hombre:     { es:'hombre', fr:'homme', ca:'home', en:'man' },
    sin_sexo:   { es:'sexo no indicado', fr:'sexe non indiqué', ca:'sexe no indicat', en:'sex not stated' },
    anos:       { es:'{n} años', fr:'{n} ans', ca:'{n} anys', en:'{n} years old' },
    anos_aprox: { es:'unos {n} años', fr:'environ {n} ans', ca:'uns {n} anys', en:'about {n} years old' },
    sin_edad:   { es:'edad no indicada', fr:'âge non indiqué', ca:'edat no indicada', en:'age not stated' },
    con_dx:     { es:'con los diagnósticos y antecedentes del expediente ({n})', fr:'avec les diagnostics et antécédents du dossier ({n})',
                  ca:'amb els diagnòstics i antecedents de l’expedient ({n})', en:'with the record’s diagnoses and history ({n})' },
    sin_dx:     { es:'ningún diagnóstico en el expediente', fr:'aucun diagnostic dans le dossier', ca:'cap diagnòstic a l’expedient', en:'no diagnosis in the record' },
    nada_mas:   { es:'Nada más : ni el nombre, ni el SIP, ni la historia.', fr:'Rien d’autre : ni le nom, ni le SIP, ni le numéro d’historia.',
                  ca:'Res més : ni el nom, ni el SIP, ni la història.', en:'Nothing else: no name, no SIP, no record number.' },
    consultando:{ es:'Consultando…', fr:'Consultation…', ca:'Consultant…', en:'Asking…' },
    error:      { es:'No se pudo obtener el comentario ({msg}). Reintente o revise su clave.', fr:'Le commentaire n’a pas pu être obtenu ({msg}). Réessayez ou vérifiez votre clé.',
                  ca:'No s’ha pogut obtenir el comentari ({msg}). Torneu-ho a provar o reviseu la clau.', en:'The comment could not be obtained ({msg}). Try again or check your key.' },
    se_guarda:  { es:'se guarda en este navegador', fr:'il est conservé dans ce navigateur', ca:'es guarda en aquest navegador', en:'kept in this browser' },
    se_guarda_carpeta:{ es:'se guarda en la carpeta del paciente', fr:'il est conservé dans le dossier du patient', ca:'es guarda a la carpeta del pacient', en:'kept in the patient’s folder' },
    no_carpeta: { es:'El comentario no se ha podido guardar en la carpeta del paciente ({msg}) : queda en este navegador.', fr:'Le commentaire n’a pas pu être enregistré dans le dossier du patient ({msg}) : il reste dans ce navigateur.',
                  ca:'El comentari no s’ha pogut guardar a la carpeta del pacient ({msg}) : queda en aquest navegador.', en:'The comment could not be saved in the patient’s folder ({msg}): it stays in this browser.' },
    marcador:   { es:'Preguntas sugeridas para el médico:', fr:'Questions suggérées pour le médecin :', ca:'Preguntes suggerides per al metge:', en:'Suggested questions for the doctor:' },
    lengua:     { es:'español', fr:'francés', ca:'valenciano', en:'inglés' },
    imp_paciente:{ es:'Paciente', fr:'Patient', ca:'Pacient', en:'Patient' },
    imp_impreso: { es:'Impreso el {f}', fr:'Imprimé le {f}', ca:'Imprés el {f}', en:'Printed on {f}' },
    imp_tit:     { es:'Imprimir', fr:'Imprimer', ca:'Imprimir', en:'Print' },
    imp_nombre:  { es:'Añadir el nombre del paciente', fr:'Ajouter le nom du patient', ca:'Afegir el nom del pacient', en:'Add the patient’s name' },
    imp_sip:     { es:'Añadir el SIP', fr:'Ajouter le SIP', ca:'Afegir el SIP', en:'Add the SIP number' },
    imp_sin:     { es:'Sin estas casillas la hoja no dice de quién es : se puede enseñar.', fr:'Sans ces cases, la feuille ne dit pas de qui il s’agit : on peut la montrer.',
                   ca:'Sense aquestes caselles la fulla no diu de qui és : es pot ensenyar.', en:'Without these boxes the sheet does not say who it is about: it can be shown.' },
    imp_no:      { es:'Cancelar', fr:'Annuler', ca:'Cancel·lar', en:'Cancel' },
    imp_pagina:  { es:'Página {n} / {t}', fr:'Page {n} / {t}', ca:'Pàgina {n} / {t}', en:'Page {n} / {t}' },
    imp_marca:   { es:'Salufolio © 2026 Pierre-Henri Giraud · salufolio.com', fr:'Salufolio © 2026 Pierre-Henri Giraud · salufolio.com', ca:'Salufolio © 2026 Pierre-Henri Giraud · salufolio.com', en:'Salufolio © 2026 Pierre-Henri Giraud · salufolio.com' }
  };
  var CLAVE_DX = 'sf_ia_con_dx';
  var VERSION = '2026.12.16-11:30:17';
  /* LA TABLA DE LA MEMORIA (16/12/2026) : dónde y cómo se guardan los comentarios — nada de esto va en duro más abajo */
  var ALMACEN = {
    fichero : 'comentarios-ia.js',                 /* en la carpeta del paciente, junto a su .sf ; la Casa lo autoriza en casa.js (ficheros_raiz) */
    variable : 'SF_COMENTARIOS_IA_DATOS',          /* lo que el fichero declara al cargarse */
    formato : 'SFC1',
    carpeta_pacientes : 'pacientes',               /* hermana de comun/ */
    zona : 'Europe/Madrid',
    parametro_sub : 'esp',                         /* el parámetro de la dirección que precisa el programa : especialidad/neumologia */
    clave_antigua : 'sf_comentarios_ia',           /* el navegador, antes : un comentario por paciente y por clave */
    clave_pendientes : 'sf_comentarios_ia_pendientes',   /* el navegador, ahora : solo lo que aún no ha podido ir al fichero */
    motivos_callados : ['sin_permiso', 'sin_api', 'sin_casa', 'sin_respuesta', 'sin_mf'],   /* sin carpeta : es lo normal en el sitio, no se avisa */
    largo_minimo : 20,                             /* para reconocer en un memo un trozo de la respuesta de la IA */
    pedidos_recordados : 12,
    ia_url : 'https://api.anthropic.com/v1/messages', ia_version : '2023-06-01'
  };
  var AQUI = ''; try{ AQUI = (document.currentScript && document.currentScript.src) || ''; }catch(e){}

  function lg(){ try{ return (window.MF && MF.idioma && MF.idioma()) || 'es'; }catch(e){ return 'es'; } }
  function tx(k, v){
    if(k === 'se_guarda' && dondeSeGuarda() === 'carpeta') k = 'se_guarda_carpeta';   /* se dice dónde se guarda de verdad */
    var t = TX[k] || {}, s = t[lg()] || t.es || k;
    Object.keys(v || {}).forEach(function(x){ s = s.replace('{' + x + '}', v[x]); });
    return s;
  }
  function esc(s){ return String(s == null ? '' : s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

  /* ── EL CONTEXTO : lo que el expediente dice de la persona, sin identificarla ── */
  function edad(nac){
    var m = /^(\d{4})(?:-(\d{2})-(\d{2}))?/.exec(String(nac || '').trim());
    if(!m) return null;
    var hoy = new Date(), a = hoy.getFullYear() - (+m[1]);
    if(m[2]){ var mm = hoy.getMonth() + 1, dd = hoy.getDate();
              if(mm < +m[2] || (mm === +m[2] && dd < +m[3])) a--; return { n:a, aprox:false }; }
    return { n:a, aprox:true };
  }
  function diagnosticos(d){
    var L = [].concat(d && Array.isArray(d.diagnosticos) ? d.diagnosticos : [],
                      d && Array.isArray(d.antecedentes) ? d.antecedentes : []);
    var visto = {}, out = [];
    L.forEach(function(x){
      if(!x) return;
      var est = String(x.estado || '').toLowerCase();
      if(/resuel|inactiv|descart|erroneo|erróneo/.test(est)) return;
      var t = (typeof x === 'string') ? x : (x.descripcion || x.texto || x.nombre || x.diagnostico || '');
      t = String(t).trim(); if(!t) return;
      var k = t.toUpperCase(); if(visto[k]) return; visto[k] = 1;
      out.push(t + (x.codigo ? ' (' + x.codigo + ')' : ''));
    });
    return out;
  }
  function contexto(d){
    var p = (d && d.paciente) || {};
    var sx = String((d && d.sexo) || p.sexo || '').toLowerCase();
    var sexo = /^(m(ujer)?|f(emenino)?|femme|woman|dona)$/.test(sx) ? 'mujer'
             : /^(h(ombre)?|v(ar[oó]n)?|masculino|homme|man|home)$/.test(sx) ? 'hombre' : '';
    var e = edad((d && d.nacimiento) || p.nacimiento || (d && d.fecha_nacimiento));
    return { sexo:sexo, edad:e, dx:diagnosticos(d) };
  }
  function conDx(){ try{ return localStorage.getItem(CLAVE_DX) !== 'no'; }catch(e){ return true; } }
  function ponConDx(si){ try{ localStorage.setItem(CLAVE_DX, si ? 'si' : 'no'); }catch(e){} }

  /* la línea que el usuario ve ANTES de pedir : qué sale de su ordenador */
  function lineaContexto(d){
    var c = contexto(d);
    var quien = (c.sexo ? tx(c.sexo) : tx('sin_sexo')) + ', ' +
                (c.edad ? tx(c.edad.aprox ? 'anos_aprox' : 'anos', { n:c.edad.n }) : tx('sin_edad'));
    var casilla = c.dx.length
      ? '<label style="white-space:nowrap;cursor:pointer"><input type="checkbox" id="sf-ia-dx"' + (conDx() ? ' checked' : '') +
        ' onchange="SF_COMENTARIO_IA.ponConDx(this.checked)"> ' + esc(tx('con_dx', { n:c.dx.length })) + '</label>'
      : '<span>' + esc(tx('sin_dx')) + '</span>';
    return '<div class="sf-ia-ctx" style="display:flex;flex-wrap:wrap;gap:4px 10px;align-items:center">' +
      '<span>' + esc(tx('envia')) + ' <b style="color:var(--text)">' + esc(quien) + '</b></span> · ' + casilla +
      '<span style="opacity:.8">' + esc(tx('nada_mas')) + '</span></div>';
  }

  /* el contexto tal como va en el prompt (en la lengua del prompt) */
  function contextoPrompt(d){
    var c = contexto(d), P = window.SF_PROMPT_COMENTARIO_CURVA || {}, E = P.etiquetas || {};
    var s = (c.sexo ? (E[c.sexo] || c.sexo) : (E.sin_sexo || '')) + ', ' +
            (c.edad ? (E[c.edad.aprox ? 'anos_aprox' : 'anos'] || '{n}').replace('{n}', c.edad.n) : (E.sin_edad || ''));
    if(c.dx.length && conDx()) s += '. ' + (E.diagnosticos || '') + ' ' + c.dx.join(' ; ');
    return s;
  }

  /* ── LA PETICIÓN ──
     series : [{ etiqueta, unidad, ref:[lo,hi]|null, desc, puntos:[{x,y}] }] */
  function pide(d, series, op){
    /* op (P-H, 05/11/2026) : { prompt: otro fichero de demanda, huecos: { anio: …, prev: … } } — sin op, el de las curvas, como antes */
    op = op || {};
    var P = op.prompt || window.SF_PROMPT_COMENTARIO_CURVA;
    if(!P || !P.plantilla) return Promise.reject(new Error('prompt'));
    var clave = (window.MF && MF.claveIA) ? MF.claveIA() : '';
    if(!clave) return Promise.reject(new Error('sin-clave'));
    var modelo = '', tokens = 0;
    try{ modelo = localStorage.getItem('sf_api_modelo') || localStorage.getItem('mt_api_model') || ''; }catch(e){}
    modelo = modelo || ((window.SF_MODELOS_IA || {}).defecto) || P.modelo_defecto;   /* la tabla de los modelos (P-H, 05/11/2026) */
    tokens = P.max_tokens || 2000;
    var combo = series.length > 1;
    var bloques = series.map(function(s){
      return (P.bloque || '').replace('{etiqueta}', s.etiqueta).replace('{unidad}', s.unidad || '')
        .replace('{referencia}', s.ref ? (P.referencia || '').replace('{ref}', s.ref.filter(function(v){ return v !== null; }).join('–')) : '')
        .replace('{descripcion}', s.desc ? (P.descripcion || '').replace('{desc}', s.desc) : '')
        .replace('{serie}', s.puntos.map(function(p){ return p.x + '=' + p.y; }).join(' ; '));
    }).join('\n\n');
    var prompt = P.plantilla
      .replace('{combo}', combo ? (P.combo || '') : '')
      .replace('{lengua}', tx('lengua'))
      .replace('{marcador}', tx('marcador'))
      .replace('{lineas}', combo ? (P.lineas_varias || 10) : (P.lineas_una || 6))
      .replace('{contexto}', contextoPrompt(d))
      .replace('{series}', bloques);
    Object.keys(op.huecos || {}).forEach(function(k){ prompt = prompt.split('{' + k + '}').join(op.huecos[k]); });
    /* la pregunta, tal como sale : se guardará con su respuesta (16/12/2026) */
    var pedido = { ficha:'o' + (++_nPedido) + '_' + Date.now(), fecha:sello(), pregunta:prompt, proveedor:proveedor(), modelo:modelo,
                   prompt:{ nombre:nombrePrompt(P), version:String(P.version || '') }, texto:'' };
    return fetch(ALMACEN.ia_url, {
      method:'POST',
      headers:{ 'Content-Type':'application/json', 'x-api-key':clave, 'anthropic-version':ALMACEN.ia_version,
                'anthropic-dangerous-direct-browser-access':'true' },
      body: JSON.stringify({ model:modelo, max_tokens:tokens, messages:[{ role:'user', content:prompt }] })
    }).then(function(r){
      if(!r.ok) return r.text().then(function(t){ var m = ''; try{ m = JSON.parse(t).error.message; }catch(e){} throw new Error('HTTP ' + r.status + (m ? ' · ' + m : '')); });
      return r.json();
    }).then(function(j){
      pedido.texto = (j.content || []).map(function(c){ return c.text || ''; }).join('');
      PEDIDOS.push(pedido); while(PEDIDOS.length > ALMACEN.pedidos_recordados) PEDIDOS.shift();
      return { texto:pedido.texto, modelo:modelo, origen:pedido.ficha,
               fecha:new Date().toLocaleString(lg() === 'en' ? 'en-GB' : lg() + '-ES', { timeZone:'Europe/Madrid' }) };
    });
  }

  /* ══ LA MEMORIA : UN FICHERO JUNTO AL .sf, Y YA NO EL NAVEGADOR (16/12/2026) ══
     pacientes/<matrícula>/comentarios-ia.js — un .js y no un .json : en file:// una página carga un
     script sin pedir nada, y no puede leer un .json. Dentro, UN REGISTRO POR PREGUNTA :
         fecha     el momento del envío (hora de España)
         modulo    el programa que preguntó (curvas, informe, especialidad/neumologia…)
         donde     dónde en el programa : la clave que el programa da al guardar (una curva, un bloque…)
         ia        la IA preguntada : proveedor y modelo (el nombre técnico se queda aquí, nunca en pantalla)
         prompt    el fichero de demanda : su nombre y su versión
         pregunta  el texto entero que salió hacia la IA
         respuesta el comentario
         memo      lo demás que el programa guarda para sí (lo enviado en una línea, la huella de los datos…)
     Mismo módulo, mismo sitio, misma IA : la respuesta nueva sustituye a la anterior. Otra IA : las dos
     se quedan ; lee() da la más reciente, todos() las da todas.
     LEER : el fichero se carga una vez por paciente (al llegar el expediente) y se tiene en memoria ;
            lee() sigue respondiendo al instante, como antes.
     ESCRIBIR : MF.guardaEnCarpeta — dentro de la Casa, es ella quien escribe (tiene el permiso).
     SIN CARPETA (el sitio, o el permiso no dado) : el navegador sigue sirviendo, y lo pendiente pasa
            al fichero la primera vez que se pueda escribir. Lo que el navegador guardaba de antes para
            el paciente se vierte igual en el fichero, y solo entonces se quita del navegador. */
  var EST = {}, PEDIDOS = [], ULTIMO_MAT = '', _nPedido = 0, _colaLectura = Promise.resolve();

  function sello(ms){
    try{
      return new Intl.DateTimeFormat('sv-SE', { timeZone:ALMACEN.zona, year:'numeric', month:'2-digit', day:'2-digit',
        hour:'2-digit', minute:'2-digit', second:'2-digit' }).format(new Date(ms || Date.now())).replace(' ', '-');
    }catch(e){ return new Date(ms || Date.now()).toISOString().slice(0, 19).replace('T', '-'); }
  }
  function proveedor(){
    try{ var h = new URL(ALMACEN.ia_url).hostname.split('.'); return h[h.length - 2] || h[0]; }catch(e){ return ''; }
  }
  /* el programa que pregunta : curvas.html → curvas ; especialidad.html?esp=neumologia → especialidad/neumologia */
  function moduloActual(){
    var n = '';
    try{
      n = location.pathname.split('/').pop().replace(/\.html?$/i, '');
      var esp = new URLSearchParams(location.search).get(ALMACEN.parametro_sub);
      if(esp) n += '/' + esp;
    }catch(e){}
    return n;
  }
  function nombrePrompt(P){
    if(!P) return '';
    if(P.fichero || P.nombre || P.id) return String(P.fichero || P.nombre || P.id);
    try{ var ks = Object.keys(window); for(var i = 0; i < ks.length; i++) if(/^SF_PROMPT/.test(ks[i]) && window[ks[i]] === P) return ks[i]; }catch(e){}
    return '';
  }
  function copia(o){ try{ return JSON.parse(JSON.stringify(o)); }catch(e){ return o; } }
  function memoriaNav(clave){ try{ return JSON.parse(localStorage.getItem(clave) || '{}') || {}; }catch(e){ return {}; } }
  function ponMemoriaNav(clave, M){ try{ localStorage.setItem(clave, JSON.stringify(M)); return true; }catch(e){ return false; } }

  function mismaIA(a, b){ return ((a && a.proveedor) || '') === ((b && b.proveedor) || '') && ((a && a.modelo) || '') === ((b && b.modelo) || ''); }
  /* pone r en la lista : sustituye al registro del mismo módulo, mismo sitio y misma IA si r no es más viejo ;
     un registro vertido del navegador de antes (sin módulo) cede su sitio a la primera respuesta nueva del mismo sitio */
  function pon(lista, r){
    for(var i = 0; i < lista.length; i++){
      var x = lista[i];
      if(x.donde !== r.donde) continue;
      var mismo = (x.modulo === r.modulo && mismaIA(x.ia, r.ia)) ||
                  (x.migrado && !r.migrado && (!x.ia.modelo || mismaIA(x.ia, r.ia))) ||
                  (r.migrado && x.respuesta === r.respuesta);
      if(!mismo) continue;
      if(r.migrado || String(r.fecha || '') < String(x.fecha || '')) return false;
      lista[i] = r; return true;
    }
    lista.push(r); return true;
  }
  /* un memo de antes (el navegador, un comentario por clave) → un registro */
  function deAntes(clave, memo){
    memo = copia(memo) || {};
    var campo = typeof memo.texto === 'string' ? 'texto' : '', largo = 0;
    if(!campo) Object.keys(memo).forEach(function(k){ if(typeof memo[k] === 'string' && memo[k].length > largo){ campo = k; largo = memo[k].length; } });
    var r = { fecha:'', modulo:'', donde:clave, ia:{ proveedor:'', modelo:(typeof memo.modelo === 'string' ? memo.modelo : '') },
              prompt:{ nombre:'', version:'2026.12.16-11:38:30' }, pregunta:null, respuesta:(campo ? memo[campo] : ''), migrado:true };
    if(campo){ r.campo_respuesta = campo; delete memo[campo]; }
    r.memo = memo;
    return r;
  }
  function est(mat){
    mat = String(mat || '');
    if(EST[mat]) return EST[mat];
    var E = EST[mat] = { registros:[], sin_escribir:[], promesa:null, listo:false, modo:'navegador', motivo:'', cola:Promise.resolve() };
    /* lo que el navegador tiene ya para este paciente : lo pendiente, y lo de antes */
    ((memoriaNav(ALMACEN.clave_pendientes)[mat]) || []).forEach(function(r){ if(pon(E.registros, r)) E.sin_escribir.push(r); });
    var A = memoriaNav(ALMACEN.clave_antigua)[mat] || {};
    Object.keys(A).forEach(function(k){ if(A[k]){ var r = deAntes(k, A[k]); if(pon(E.registros, r)) E.sin_escribir.push(r); } });
    return E;
  }
  /* el fichero del paciente, cargado como un script */
  function leeFichero(mat){
    _colaLectura = _colaLectura.then(function(){
      return new Promise(function(ok){
        if(!AQUI || !mat){ ok(null); return; }
        var u;
        try{ u = new URL('../' + ALMACEN.carpeta_pacientes + '/' + encodeURIComponent(mat) + '/' + ALMACEN.fichero, AQUI).href; }catch(e){ ok(null); return; }
        var s = document.createElement('script');
        window[ALMACEN.variable] = undefined;
        s.src = u + '?' + Date.now();
        s.onload = function(){ var d = window[ALMACEN.variable]; window[ALMACEN.variable] = undefined; s.remove();
          ok(d && d.matricula === mat && Array.isArray(d.comentarios) ? d : null); };
        s.onerror = function(){ s.remove(); ok(null); };
        document.head.appendChild(s);
      });
    });
    return _colaLectura;
  }
  function textoFichero(mat, E){
    var d = { formato:ALMACEN.formato, matricula:mat, actualizado:sello(), escrito_por:'comun/comentario-ia.js v' + VERSION, comentarios:E.registros };
    return '/* Salufolio — los comentarios de la IA de este expediente. Un registro por pregunta :\n' +
           '   fecha · modulo · donde · ia · prompt · pregunta · respuesta. Lo escribe Salufolio : no editar a mano. */\n' +
           'window.' + ALMACEN.variable + ' = ' + JSON.stringify(d, null, 1) + ';\n';
  }
  function escribe(mat){
    var E = est(mat);
    E.cola = E.cola.then(function(){
      var lote = E.sin_escribir.slice();
      var p = (window.MF && MF.guardaEnCarpeta)
        ? Promise.resolve().then(function(){ return MF.guardaEnCarpeta('', ALMACEN.fichero, textoFichero(mat, E)); })
        : Promise.resolve({ ok:false, motivo:'sin_mf' });
      return p.catch(function(e){ return { ok:false, motivo:(e && e.message) || String(e) }; }).then(function(r){
        if(r && r.ok){
          E.modo = 'carpeta'; E.motivo = '';
          E.sin_escribir = E.sin_escribir.filter(function(x){ return lote.indexOf(x) < 0; });
          var A = memoriaNav(ALMACEN.clave_antigua); if(A[mat]){ delete A[mat]; ponMemoriaNav(ALMACEN.clave_antigua, A); }
        } else {
          E.modo = 'navegador'; E.motivo = (r && r.motivo) || '';
          if(E.motivo && ALMACEN.motivos_callados.indexOf(E.motivo) < 0){
            try{ console.warn('[Salufolio] ' + ALMACEN.fichero, E.motivo); }catch(e){}
            try{ if(window.MF && MF.estado) MF.estado(tx('no_carpeta', { msg:E.motivo })); }catch(e){}
          }
        }
        /* lo que aún no está en el fichero se queda en el navegador ; lo escrito sale de él */
        var P = memoriaNav(ALMACEN.clave_pendientes);
        if(E.sin_escribir.length) P[mat] = E.sin_escribir; else delete P[mat];
        if(ponMemoriaNav(ALMACEN.clave_pendientes, P) && E.sin_escribir.length){
          var A2 = memoriaNav(ALMACEN.clave_antigua); if(A2[mat]){ delete A2[mat]; ponMemoriaNav(ALMACEN.clave_antigua, A2); }
        }
        return E.modo;
      });
    });
    return E.cola;
  }
  /* se carga una vez por paciente ; devuelve una promesa que se cumple cuando la memoria está al día */
  function listo(mat){
    mat = String(mat || ''); if(!mat) return Promise.resolve(null);
    ULTIMO_MAT = mat;
    var E = est(mat);
    if(E.promesa) return E.promesa;
    E.promesa = leeFichero(mat).then(function(d){
      var mios = E.registros, lista = (d && d.comentarios) || [];
      E.registros = lista.slice();
      mios.forEach(function(r){ if(!pon(E.registros, r)) E.sin_escribir = E.sin_escribir.filter(function(x){ return x !== r; }); });
      E.listo = true;
      if(E.sin_escribir.length) return escribe(mat);
      /* nada que escribir : solo se pregunta si se podría (para decir dónde se guarda) */
      if(window.MF && MF.permisoCarpeta)
        return Promise.resolve().then(function(){ return MF.permisoCarpeta(false); })
          .then(function(si){ E.modo = si ? 'carpeta' : 'navegador'; }, function(){ E.modo = 'navegador'; });
    }).then(function(){ return E; }, function(){ E.listo = true; return E; });
    return E.promesa;
  }
  function deDonde(mat, clave){
    var E = est(mat), yo = moduloActual();
    return E.registros.filter(function(r){ return r.donde === clave; }).sort(function(a, b){
      var pa = a.modulo === yo ? 1 : 0, pb = b.modulo === yo ? 1 : 0;
      if(pa !== pb) return pb - pa;
      return String(b.fecha || '') < String(a.fecha || '') ? -1 : String(b.fecha || '') > String(a.fecha || '') ? 1 : 0;
    });
  }
  function memoDe(r){
    var m = copia(r.memo) || {};
    if(r.campo_respuesta) m[r.campo_respuesta] = r.respuesta;
    return m;
  }
  function lee(mat, clave){
    if(!mat) return null;
    listo(mat);
    var L = deDonde(String(mat), clave);
    return L.length ? memoDe(L[0]) : null;
  }
  /* todos los comentarios de un sitio, el del programa y el más reciente primero — cada uno con su registro */
  function todos(mat, clave){
    if(!mat) return [];
    listo(mat);
    return deDonde(String(mat), clave).map(function(r){ var x = copia(r); x.memo = memoDe(r); return x; });
  }
  /* la pregunta que dio este memo : por su ficha (pide la pone en « origen »), o por su texto */
  function pedidoDe(memo){
    var i, k, ks = Object.keys(memo || {});
    if(memo && typeof memo.origen === 'string')
      for(i = PEDIDOS.length - 1; i >= 0; i--) if(PEDIDOS[i].ficha === memo.origen) return PEDIDOS[i];
    for(i = PEDIDOS.length - 1; i >= 0; i--){
      var t = PEDIDOS[i].texto || '';
      for(k = 0; k < ks.length; k++){
        var v = memo[ks[k]];
        if(typeof v !== 'string') continue;
        v = v.trim();
        if(v.length >= ALMACEN.largo_minimo && t.indexOf(v) >= 0) return PEDIDOS[i];
      }
    }
    return null;
  }
  function guarda(mat, clave, memo){
    if(!mat) return Promise.resolve('navegador');
    mat = String(mat);
    var E = est(mat), P = pedidoDe(memo), m = copia(memo) || {}, campo = '';
    if(P && m.origen === P.ficha) delete m.origen;
    var respuesta = P ? P.texto : '';
    Object.keys(m).forEach(function(k){ if(!campo && typeof m[k] === 'string' && P && m[k] === P.texto) campo = k; });
    if(!P){ var v = deAntes(clave, m); campo = v.campo_respuesta || ''; respuesta = v.respuesta; m = v.memo; }
    else if(campo) delete m[campo];
    var r = { fecha:(P ? P.fecha : sello()), modulo:moduloActual(), donde:clave,
              ia:{ proveedor:(P ? P.proveedor : ''), modelo:(P ? P.modelo : (typeof memo.modelo === 'string' ? memo.modelo : '')) },
              prompt:(P ? P.prompt : { nombre:'', version:'' }), pregunta:(P ? P.pregunta : null), respuesta:respuesta };
    if(campo) r.campo_respuesta = campo;
    r.memo = m;
    if(pon(E.registros, r)) E.sin_escribir.push(r);      /* lee() lo ve en seguida */
    return listo(mat).then(function(){
      if(E.registros.indexOf(r) < 0 && pon(E.registros, r) && E.sin_escribir.indexOf(r) < 0) E.sin_escribir.push(r);
      return escribe(mat);
    });
  }
  function dondeSeGuarda(mat){ mat = String(mat || ULTIMO_MAT || ''); return mat ? est(mat).modo : 'navegador'; }
  /* en cuanto la Casa entrega el expediente, se carga el fichero de sus comentarios */
  try{
    window.addEventListener('message', function(ev){
      var d = ev.data || {};
      if(d.de === 'lanzador' && d.tipo === 'expediente' && d.nombre) listo(d.nombre);
    });
  }catch(e){}

  /* ── LA FORMA : el texto, y las preguntas para el médico al lado (o debajo si falta sitio) ── */
  function formatea(texto){
    var e = esc(texto);
    var negritas = function(t){ return t.split('\n').map(function(l){
        var lt = l.trim(), m = /^\*\*(.+?):?\*\*\s*:?\s*$/.exec(lt), h = /^#{1,3}\s+(.+)$/.exec(lt);
        if(m || h) return '<div class="sf-ia-tit">' + (m ? m[1] : h[1]) + '</div>';
        return l.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
      }).join('<br>').replace(/<\/div><br>/g, '</div>'); };
    var REP = esc(tx('marcador')), i = e.indexOf(REP);
    if(i < 0) return '<div>' + negritas(e) + '</div>';
    var izq = e.slice(0, i).replace(/\*\*\s*$/, '').trim(), der = e.slice(i + REP.length).replace(/^\s*\*\*/, '').trim();
    return '<div class="sf-ia-dos"><div>' + negritas(izq) + '</div>' +
           '<div><div class="sf-ia-tit">' + REP.replace(/\s*:$/, '') + '</div>' + negritas(der) + '</div></div>';
  }

  /* ══ LA VENTANA (P-H, 04/11/2026 : « il y a un problème de conception de la fenêtre ») ══
     La de la V1 eran cajones encajados que debían « ocupar todo el sitio que queda » dentro de una
     ventana sin altura : nadie decidía la altura, el comentario recibía casi nada y se desbordaba
     sobre la nota. Ahora, TRES PISOS que se siguen y nunca se montan :
       cabecera (título, última medida, ✕ — se arrastra por ella)
       curva    (si la hay : su piso, ALTURA FIJA — dentro del cuerpo bailaba con la barra de desplazamiento :
                 la barra aparecía, la curva se estrechaba y bajaba, la barra desaparecía… P-H, 04/11/2026)
       cuerpo   (el comentario ; el ÚNICO piso que se desplaza si el texto es largo)
       pie      (la nota, el aviso, lo que sale hacia la IA, el botón — siempre visible)
     La ventana toma la altura de su contenido, hasta el 80 % de la pantalla. Se puede agrandar a mano.
     Si ya había una abierta con la misma clase, la nueva se pone en el mismo sitio.
     Va DEBAJO de las ventanas de la casa (9600) : la de imprimir o la de la clave salen encima, no detrás. */
  function css(){
    if(document.getElementById('sf-ia-css')) return;
    var s = document.createElement('style'); s.id = 'sf-ia-css';
    s.textContent =
      '.sf-ia-ven{position:fixed;z-index:var(--sf-ia-z,9500);left:50%;top:60px;transform:translateX(-50%);width:min(860px,96vw);max-height:var(--sf-ia-alto,80vh);' +
        'display:flex;flex-direction:column;background:var(--surface);color:var(--text);border:1px solid var(--border);border-radius:10px;' +
        'box-shadow:0 12px 40px rgba(0,0,0,.5);resize:both;overflow:hidden;min-width:280px;min-height:120px}' +
      '.sf-ia-cab{flex:0 0 auto;display:flex;justify-content:space-between;align-items:center;gap:10px;padding:8px 12px;border-bottom:1px solid var(--border);cursor:move;user-select:none}' +
      '.sf-ia-cab b{font-size:14px}.sf-ia-x{cursor:pointer;color:var(--muted);font-size:16px}' +
      '.sf-ia-stats{flex:0 0 auto;font-size:11px;color:var(--muted);padding:5px 12px}' +
      '.sf-ia-cuerpo{flex:1 1 auto;min-height:0;overflow-y:auto;scrollbar-gutter:stable;padding:8px 12px;font-size:12.5px;line-height:1.55}' +
      '.sf-ia-curva{flex:0 0 auto;position:relative;height:var(--sf-ia-curva-alto,200px);padding:4px 12px 6px}' +
      '.sf-ia-curva canvas{width:100%!important;height:100%!important}' +
      '.sf-ia-cuerpo:empty{display:none}' +
      '.sf-ia-pie{flex:0 0 auto;border-top:1px solid var(--border);padding:8px 12px;display:flex;flex-direction:column;gap:6px;font-size:11px;color:var(--muted)}' +
      '.sf-ia-pie:empty{display:none}' +
      '.sf-ia-nota{font-style:italic}.sf-ia-aviso{color:var(--warn)}' +
      '.sf-ia-dos{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px}' +
      '.sf-ia-dos>div{border:1px solid var(--border);border-radius:6px;padding:8px 10px}' +
      '.sf-ia-tit{margin:4px 0 2px;font-weight:700;color:var(--accent);font-size:12.5px}';
    document.head.appendChild(s);
  }
  function ventana(o){
    css();
    var clase = o.clase || 'sf-ia-ven-x', antes = document.querySelector('.' + clase), pos = null;
    if(antes){ var r = antes.getBoundingClientRect(); pos = { l:r.left, t:r.top, w:antes.style.width, h:antes.style.height }; antes.remove(); }
    var v = document.createElement('div'); v.className = 'sf-ia-ven ' + clase;
    v.innerHTML = '<div class="sf-ia-cab"><b>' + (o.titulo || '') + '</b><span style="display:inline-flex;align-items:center;gap:8px">' +
      (o.extra || '') + '<span class="sf-ia-x">✕</span></span></div>' +
      (o.stats ? '<div class="sf-ia-stats">' + o.stats + '</div>' : '') +
      (o.curva ? '<div class="sf-ia-curva">' + o.curva + '</div>' : '') +   /* su propio piso, de altura fija : no baila con la barra de desplazamiento */
      '<div class="sf-ia-cuerpo">' + (o.cuerpo || '') + '</div>' +
      '<div class="sf-ia-pie">' + (o.pie || '') + '</div>';
    if(o.altoCurva) v.style.setProperty('--sf-ia-curva-alto', o.altoCurva + 'px');
    document.body.appendChild(v);
    if(pos){ v.style.transform = 'none'; v.style.left = pos.l + 'px'; v.style.top = pos.t + 'px'; if(pos.w) v.style.width = pos.w; if(pos.h) v.style.height = pos.h; }
    v.querySelector('.sf-ia-x').onclick = function(){ v.remove(); };
    var cab = v.querySelector('.sf-ia-cab'), x0 = 0, y0 = 0, l0 = 0, t0 = 0, va = false;
    cab.addEventListener('mousedown', function(e){
      if(e.target.closest('button') || e.target.classList.contains('sf-ia-x')) return;
      var r = v.getBoundingClientRect(); v.style.transform = 'none'; v.style.left = r.left + 'px'; v.style.top = r.top + 'px';
      va = true; x0 = e.clientX; y0 = e.clientY; l0 = r.left; t0 = r.top; e.preventDefault();
    });
    document.addEventListener('mousemove', function(e){ if(!va) return;
      v.style.left = Math.max(0, Math.min(window.innerWidth - 60, l0 + e.clientX - x0)) + 'px';
      v.style.top  = Math.max(0, Math.min(window.innerHeight - 40, t0 + e.clientY - y0)) + 'px'; });
    document.addEventListener('mouseup', function(){ va = false; });
    return v;
  }


  /* lo que se envió, en una línea de texto — se guarda con el comentario y sale en la hoja impresa */
  function resumen(d){
    var c = contexto(d);
    return (c.sexo ? tx(c.sexo) : tx('sin_sexo')) + ', ' +
           (c.edad ? tx(c.edad.aprox ? 'anos_aprox' : 'anos', { n:c.edad.n }) : tx('sin_edad')) +
           (c.dx.length ? (conDx() ? ' · ' + tx('con_dx', { n:c.dx.length }) : '') : ' · ' + tx('sin_dx'));
  }

  /* ══ LA HOJA IMPRESA (P-H, 04/11/2026 : « un bouton imprimer ») ══
     Una hoja limpia, nunca la página entera, SIEMPRE en blanco : cabecera (paciente — « quand le
     médecin est devant l'écran il sait qui est le patient » : el nombre solo va en el papel —,
     fecha de impresión, curva), la imagen de la curva, el comentario, lo que se envió a la IA, la nota.
     o : { titulo, paciente, imagen (dataURL), comentario (texto de la IA), enviado, nota, colores:{papel,tinta,linea,acento} } */
  /* la pequeña ventana antes de imprimir : ¿con los datos del paciente ? Se acuerda de la elección. */
  function preguntaImpresion(alAceptar, op){
    op = op || {};
    var lee = function(k, d){ try{ var v = localStorage.getItem(k); return v === null ? d : v === 'si'; }catch(e){ return d; } };
    var pon = function(k, v){ try{ localStorage.setItem(k, v ? 'si' : 'no'); }catch(e){} };
    var html = '<label style="display:block;margin:4px 0;cursor:pointer"><input type="checkbox" class="sf-imp-nom"' + (lee('sf_ia_imp_nombre', true) ? ' checked' : '') + '> ' + esc(tx('imp_nombre')) + '</label>' +
      (op.haySip ? '<label style="display:block;margin:4px 0;cursor:pointer"><input type="checkbox" class="sf-imp-sip"' + (lee('sf_ia_imp_sip', false) ? ' checked' : '') + '> ' + esc(tx('imp_sip')) + '</label>' : '') +
      '<p style="margin:8px 0;color:var(--muted);font-size:12px">' + esc(tx('imp_sin')) + '</p>' +
      /* las casillas que pide el programa que llama (P-H, 13/12/2026 : el anexo) : { id, texto, defecto, clave } — el texto lo trae él, en su lengua */
      (op.casillas || []).map(function(k, i){ return '<label style="display:block;margin:4px 0;cursor:pointer"><input type="checkbox" class="sf-imp-x" data-i="' + i + '"' +
        ((k.clave ? lee(k.clave, !!k.defecto) : !!k.defecto) ? ' checked' : '') + '> ' + esc(k.texto || '') + '</label>'; }).join('') +
      '<div style="display:flex;gap:8px;margin-top:6px"><button class="btn sf-imp-ok" style="border-color:var(--accent);font-weight:700">🖨 ' + esc(tx('imp_tit')) + '</button>' +
      '<button class="btn sf-imp-no">' + esc(tx('imp_no')) + '</button></div>';
    var v = MF.ventana('🖨 ' + esc(tx('imp_tit')), html, { ancho:'380px' }), c = v.caja;
    c.querySelector('.sf-imp-no').onclick = function(){ v.cierra(); };
    c.querySelector('.sf-imp-ok').onclick = function(){
      var n = c.querySelector('.sf-imp-nom').checked, sp = !!(c.querySelector('.sf-imp-sip') && c.querySelector('.sf-imp-sip').checked);
      pon('sf_ia_imp_nombre', n); if(op.haySip) pon('sf_ia_imp_sip', sp);
      var cas = {}; Array.prototype.forEach.call(c.querySelectorAll('.sf-imp-x'), function(x){ var k = (op.casillas || [])[+x.getAttribute('data-i')]; if(!k) return; cas[k.id] = x.checked; if(k.clave) pon(k.clave, x.checked); });
      v.cierra(); alAceptar({ nombre:n, sip:sp, casillas:cas });
    };
    return v;
  }

  function imprime(o){
    var C = o.colores || {};
    var f = new Date().toLocaleString(lg() === 'en' ? 'en-GB' : lg() + '-ES', { timeZone:'Europe/Madrid' });
    /* EL PIE DE CADA PÁGINA (P-H, 05/11/2026) : el documento · la fecha y la hora · « Página n / t », bajo un filete ;
       los márgenes de la hoja los lleva @page, para que el pie tenga su sitio en TODAS las páginas */
    var cssS = function(s){ return '"' + String(s || '').replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/[\r\n]+/g, ' ') + '"'; };
    var pg = tx('imp_pagina').split('{n}'), pg2 = (pg[1] || '').split('{t}');
    var pagina = cssS(pg[0]) + ' counter(page) ' + cssS(pg2[0]) + ' counter(pages) ' + cssS(pg2[1] || '');
    var caja = 'font-family:system-ui,sans-serif;font-size:8pt;color:' + C.suave + ';border-top:.5pt solid ' + C.linea + ';padding-top:3pt;vertical-align:top;';
    /* 17/11/2026 (P-H) : à gauche Salufolio et son auteur, sans répéter le titre (« Cardiología »…) ;
       au milieu le patient, s'il est choisi, et la date ; à droite la page */
    var doc = [o.paciente, f].filter(Boolean).join(' · ');
    var pie = '@page{size:A4;margin:16mm 16mm 18mm 16mm;@bottom-left{content:' + cssS(tx('imp_marca')) + ';text-align:left;' + caja + '}'
      + '@bottom-center{content:' + cssS(doc) + ';text-align:center;' + caja + '}@bottom-right{content:' + pagina + ';text-align:right;' + caja + '}}'
      + 'img,p,li,.pie,h1{break-inside:avoid}h1{break-after:avoid}';
    var html = '<!DOCTYPE html><html lang="' + lg() + '"><head><meta charset="utf-8"><title>' + esc(o.titulo) + '</title><style>' +
      'body{margin:0;background:' + C.papel + ';color:' + C.tinta + ';font-family:var(--sans,system-ui,sans-serif);font-size:11pt;line-height:1.5}' +
      'h1{font-size:15pt;margin:0 0 2pt}.sub{color:' + C.suave + ';font-size:9.5pt;margin-bottom:10pt;display:flex;justify-content:space-between;gap:12pt;flex-wrap:wrap}' +
      'img{width:100%;border:1px solid ' + C.linea + ';border-radius:4pt;margin:4pt 0 10pt}' +
      '.sf-ia-dos{display:grid;grid-template-columns:1fr 1fr;gap:10pt}.sf-ia-dos>div{border:1px solid ' + C.linea + ';border-radius:4pt;padding:6pt 8pt}' +
      '.sf-ia-tit{font-weight:700;color:' + C.acento + ';margin:2pt 0}' +
      '.pie{margin-top:10pt;font-size:9pt;color:' + C.suave + ';border-top:1px solid ' + C.linea + ';padding-top:6pt}' +
      pie + (o.css || '') + '</style></head><body>' +   /* o.css, o.cuerpo : una hoja ya compuesta (las especialidades, P-H 05/11/2026) */
      '<h1>' + esc(o.titulo) + '</h1>' +
      '<div class="sub"><span>' + ((o.paciente || o.sip) ? esc(tx('imp_paciente')) + ' : <b>' + [o.paciente, o.sip ? 'SIP ' + o.sip : ''].filter(Boolean).map(esc).join(' · ') + '</b>' : '') + '</span><span>' + esc(tx('imp_impreso', { f:f })) + '</span></div>' +
      (o.imagen ? '<img src="' + o.imagen + '">' : '') +
      (o.cuerpo || formatea(o.comentario || '')) +
      '<div class="pie">' + (o.enviado ? esc(tx('envia')) + ' ' + esc(o.enviado) + '<br>' : '') + esc(o.nota || '') + '</div>' +
      '</body></html>';
    var fr = document.createElement('iframe');
    fr.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden';
    document.body.appendChild(fr);
    var w = fr.contentWindow;
    w.document.open(); w.document.write(html); w.document.close();
    var quita = function(){ setTimeout(function(){ if(fr.parentNode) fr.parentNode.removeChild(fr); }, 500); };
    w.addEventListener('afterprint', quita);
    setTimeout(function(){ try{ w.focus(); w.print(); }catch(e){} setTimeout(quita, 60000); }, 300);
  }

  return { tx:tx, contexto:contexto, lineaContexto:lineaContexto, conDx:conDx, ponConDx:ponConDx,
           pide:pide, lee:lee, guarda:guarda, formatea:formatea, ventana:ventana, resumen:resumen, imprime:imprime, preguntaImpresion:preguntaImpresion, casillas:true,
           todos:todos, listo:listo, dondeSeGuarda:dondeSeGuarda, fichero:true };
})();
