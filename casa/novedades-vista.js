/* ══════════════════════════════════════════════════════════════════════
   LAS NOVEDADES — CÓMO SE ENSEÑAN — casa/novedades-vista.js
   Versión 2026.12.17-17:36:58

   « On met un gros pavé au début : NOVEDADES avec la date ; un click affiche
     les nouveautés. »  « Il faut distinguer Nuevo de Modificado (Corregido),
     donc bien séparer. »  « Pourquoi parler du mois antérieur ? ce n'est pas
     une nouveauté. »                                   — P-H, 16/12/2026

   UNA SOLA MANERA DE ENSEÑARLAS, para todos los sitios que las enseñen : hoy
   la ayuda de la Casa ; mañana, la ventana del arranque. Las frases vienen de
   casa/novedades.js (lo escribe herramientas/journal/novedades.py) ; aquí solo
   se ordenan : en tres partes — lo nuevo, lo que ha cambiado, lo que ya no
   existe —, agrupadas por programa. TODO LLEGA PLEGADO (P-H, 16/12/2026 : « ainsi
   on a une vision globale ») : se ven las tres partes con su número ; un clic abre
   una parte y enseña sus programas, con su icono ; otro clic abre un programa.

   SOLO LAS RECIENTES : opc.dias = cuántos días hacia atrás, contados desde la
   novedad más reciente. El número no está aquí : lo da quien llama (la ayuda
   lo lee en casa/casa.js, « novedades_dias »). Sin número, se enseñan todas.

   LAS INSIGNIAS (P-H, 16/12/2026 : « dessiné maison, inspiré du panal ») : una celda
   del panal con un signo dentro, sin palabra que traducir — el más para lo nuevo, dos
   flechas para lo que ha cambiado, un menos grande para lo que ya no existe. Sus colores
   son los de la paleta (clases .nov-ins). El cuadro NOVEDADES y el título llevan LA ABEJA
   DE LA BANDA de Salufolio, sola, sin celda (P-H : « tout nu »).

   LOS NÚMEROS (P-H, 16/12/2026 : « faciliter la communication d'un problème pas bien
   résolu ») : cada programa lleva un número, y cada frase el suyo detrás — « 1.3 » es
   la tercera frase del programa 1. Un programa tiene EL MISMO número en las tres partes,
   y sus frases siguen contando de una parte a la otra : « 1.5 » designa una sola frase
   en toda la página. Son números de posición : una novedad nueva puede desplazarlos.

   AL ARRANCAR (P-H, 16/12/2026) : la Casa enseña las novedades a quien ya ha venido y no
   las ha visto. opc.tras = la marca de lo ya visto : solo se enseñan las posteriores.
   La marca es la « version » de la novedad más reciente (marca()) — más fina que la
   fecha : dos novedades del mismo día se distinguen. LOS NÚMEROS NO CAMBIAN : se cuentan
   sobre todas las recientes, se enseñe la frase o no, para que « 1.5 » sea la misma
   frase en la ayuda y en la ventana del arranque.

   Todo lo que se lee en pantalla está en la tabla TXT, en las cuatro lenguas.
   ══════════════════════════════════════════════════════════════════════ */
(function(){
  var TXT = {
    es: { titulo:'Novedades', pave:'NOVEDADES', ultima:'Última : {fecha}', volver:'Volver a la ayuda',
          nuevo:'Lo nuevo', modificado:'Lo que ha cambiado', retirado:'Ya no existe', nada:'Todavía no hay novedades.' },
    fr: { titulo:'Nouveautés', pave:'NOUVEAUTÉS', ultima:'Dernière : {fecha}', volver:'Revenir à l\'aide',
          nuevo:'Ce qui est nouveau', modificado:'Ce qui a changé', retirado:'Ce qui n\'existe plus', nada:'Pas encore de nouveautés.' },
    ca: { titulo:'Novetats', pave:'NOVETATS', ultima:'Última : {fecha}', volver:'Tornar a l\'ajuda',
          nuevo:'El que és nou', modificado:'El que ha canviat', retirado:'Ja no existeix', nada:'Encara no hi ha novetats.' },
    en: { titulo:'What\'s new', pave:'WHAT\'S NEW', ultima:'Latest: {fecha}', volver:'Back to help',
          nuevo:'New', modificado:'Changed', retirado:'No longer there', nada:'Nothing new yet.' }
  };
  var CLASES = [ { id:'nuevo' }, { id:'modificado' }, { id:'retirado' } ];
  /* el signo de cada insignia, dibujado en una celda de 100 × 100 */
  var SIGNOS = {
    nuevo: '<line class="sg-g" x1="29" y1="50" x2="71" y2="50"/><line class="sg-g" x1="50" y1="29" x2="50" y2="71"/>',
    modificado: '<path class="sg-l" d="M30 44 A21 21 0 0 1 68 38"/><polyline class="sg-l" points="58,28 69,38 58,46"/>'
              + '<path class="sg-l" d="M70 56 A21 21 0 0 1 32 62"/><polyline class="sg-l" points="42,72 31,62 42,54"/>',
    retirado: '<line class="sg-g" x1="27" y1="50" x2="73" y2="50"/>'
  };
  var ABEJA = '🐝';                 /* la de la banda de la Casa */
  /* una insignia. tipo : abeja (la de la banda, sola), o nuevo, modificado, retirado (celda del panal y su signo) ; px : su altura */
  function insignia(tipo, px){
    if(tipo === 'abeja') return '<span class="nov-abeja" style="font-size:' + px + 'px" aria-hidden="true">' + ABEJA + '</span>';
    return '<svg class="nov-ins nov-ins-' + tipo + '" viewBox="0 0 100 100" width="' + px + '" height="' + px + '" aria-hidden="true">'
         + '<polygon class="hx" points="50,4 90,27 90,73 50,96 10,73 10,27"/>' + (SIGNOS[tipo] || '') + '</svg>';
  }
  var LOCAL  = { es:'es-ES', fr:'fr-FR', ca:'ca-ES', en:'en-GB' };
  var ABIERTA = {};                 /* lo que el usuario ha abierto (parte, o parte|programa) : sigue abierto al cambiar de lengua */

  function tx(l, k){ return (TXT[l] || TXT.es)[k] || TXT.es[k] || k; }
  function esc(x){ return String(x == null ? '' : x).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
  function lista(){ return (window.SF_NOVEDADES && window.SF_NOVEDADES.novedades) || []; }

  /* la fecha de la novedad más reciente (aaaa-mm-dd), o '' */
  function ultima(){
    var u = '';
    lista().forEach(function(x){ var f = String(x.fecha || ''); if(/^\d{4}-\d{2}-\d{2}/.test(f) && f > u) u = f.slice(0, 10); });
    return u;
  }
  function fechaLarga(f, l){
    var d = new Date(String(f).slice(0, 10) + 'T12:00:00');
    return isNaN(d) ? String(f || '') : d.toLocaleDateString(LOCAL[l] || l, { day:'numeric', month:'long', year:'numeric' });
  }
  /* el primer día que cuenta : « dias » días antes de la más reciente ; '' = todas */
  function primerDia(dias){
    var n = parseInt(dias, 10), u = ultima();
    if(!(n > 0) || !u) return '';
    var d = new Date(u + 'T12:00:00'); d.setDate(d.getDate() - n);
    return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
  }
  /* las que se enseñan. opc.dias : solo las recientes ; opc.desde = 'aaaa-mm-dd' : solo las posteriores (para el arranque). */
  function recientes(opc){
    opc = opc || {};
    var p = primerDia(opc.dias);
    return lista().filter(function(x){
      var f = String(x.fecha || '').slice(0, 10);
      return (!p || f >= p) && (!opc.desde || f > opc.desde);
    });
  }

  /* la marca de la novedad más reciente : su « version » (aaaa.mm.dd-hh:mm:ss), o su fecha */
  function marca(){
    var m = '';
    lista().forEach(function(x){ var v = String(x.version || ''); if(v > m) m = v; });
    return m || ultima();
  }
  /* ¿ posterior a lo ya visto ? opc.tras = una marca ; sin ella, todas */
  function esNueva(x, opc){ return !(opc && opc.tras) || String(x.version || x.fecha || '') > opc.tras; }

  function html(l, opc){
    var N = recientes(opc);
    if(!N.filter(function(x){ return esNueva(x, opc); }).length) N = [];
    if(!N.length) return '<p class="nov-nada">' + esc(tx(l, 'nada')) + '</p>';
    var h = '<div class="nov">', cuenta = {}, numero = {}, programas = 0;   /* numero : el de cada programa ; cuenta : su última frase */
    CLASES.forEach(function(c){
      var L = N.filter(function(x){ return x.clase === c.id; });
      if(!L.length) return;
      var por = {}, orden = [], aqui = 0;
      L.forEach(function(x){
        var k = (x.donde && x.donde.es) || '';                       /* la clave no depende de la lengua */
        if(!numero[k]) numero[k] = ++programas;
        cuenta[k] = (cuenta[k] || 0) + 1;                            /* se cuenta siempre : el número no depende de lo que se enseña */
        if(!esNueva(x, opc)) return;
        if(!por[k]){ por[k] = { nombre:(x.donde && (x.donde[l] || x.donde.es)) || '', icono:x.icono || '', frases:[] }; orden.push(k); }
        por[k].frases.push({ n: numero[k] + '.' + cuenta[k], t: x[l] || x.es }); aqui++;
      });
      if(!aqui) return;
      h += '<details class="nov-clase nov-' + c.id + '" data-k="' + c.id + '"' + (ABIERTA[c.id] ? ' open' : '') + '>'
         + '<summary class="nov-donde"><span class="nov-signo">' + insignia(c.id, 26) + '</span> ' + esc(tx(l, c.id))
         + ' <span class="nov-cuantas">' + aqui + '</span></summary>';
      orden.forEach(function(k){
        var p = por[k], kk = c.id + '|' + k;
        h += '<details class="nov-prog" data-k="' + esc(kk) + '"' + (ABIERTA[kk] ? ' open' : '') + '>'
           + '<summary class="nov-lugar"><span class="nov-flecha">▸</span><span class="nov-nprog">' + numero[k] + '</span>'
           + (p.icono ? '<span class="nov-icono">' + esc(p.icono) + '</span> ' : '') + esc(p.nombre)
           + ' <span class="nov-cuantas">' + p.frases.length + '</span></summary><ol>'
           + p.frases.map(function(f){ return '<li><span class="nov-num">' + f.n + ' -</span><span>' + esc(f.t) + '</span></li>'; }).join('') + '</ol></details>';
      });
      h += '</details>';
    });
    return h + '</div>';
  }
  /* después de poner el html en la página : recordar lo que el usuario abre o cierra */
  function engancha(raiz){
    (raiz || document).querySelectorAll('.nov details').forEach(function(d){
      d.addEventListener('toggle', function(){ ABIERTA[d.getAttribute('data-k')] = d.open; });
    });
  }

  window.SF_NOVEDADES_VISTA = { tx:tx, ultima:ultima, fechaLarga:fechaLarga, html:html, engancha:engancha, insignia:insignia,
                                marca:marca,
                                cuantas:function(opc){ return recientes(opc).filter(function(x){ return esNueva(x, opc); }).length; } };
})();
