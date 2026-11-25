/* ══════════════════════════════════════════════════════════════════════
   Versión 2026.11.24-23:26:39
   LA LÍNEA DE TÍTULO — un solo código para toda la casa (P-H, 24/11/2026)

   « Fais une fonction dans Comun qui fabrique un titre dans ce style et tout
     le monde en profitera. » El estilo es el de la banda del Resumen :
         DEMO SALU FOLIO   88 años   2016–2026   92 antecedentes   último 16/07/2026
   El paciente y su edad en fuerte ; luego los datos del programa, en suave.
   La línea vive DENTRO de la página : en la Casa el <header> del programa
   queda escondido, y esta línea es lo que se ve.
   Los textos los da quien llama (su tabla de lenguas) : aquí no hay ni una
   palabra ni un color — solo variables de la paleta.

       SF_TITULO({ paciente, edad, datos:[…], final })   → el HTML de la línea
       SF_TITULO.pon(nodo, { … })                        → la escribe en un nodo
       SF_TITULO.paciente()        → el nombre (o la matrícula) del expediente abierto
       SF_TITULO.anios(datos)      → la edad en años, o null si no se sabe
       SF_TITULO.periodo(a, b)     → « 2016–2026 », « 2016 » o « »

     · paciente, edad : textos ; se escriben en fuerte ; el que falta no sale
     · datos : textos, en suave ; los vacíos no salen
     · final : HTML ya hecho (un botón 🖨, por ejemplo), empujado a la derecha
   ══════════════════════════════════════════════════════════════════════ */
(function(){
  function esc(s){ return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function lleno(s){ return String(s == null ? '' : s).trim() !== ''; }

  /* el aspecto, una vez por página : el de la banda del Resumen */
  function estilo(){
    if(document.getElementById('sf-titulo-estilo')) return;
    var st = document.createElement('style'); st.id = 'sf-titulo-estilo';
    st.textContent = '.sf-titulo{display:flex;flex-wrap:wrap;align-items:baseline;gap:6px 22px;padding:var(--pad-s,10px) 0;margin:0 0 10px;'
      + 'font-size:var(--tam-nor,13px);color:var(--text);border-bottom:1px solid var(--border)}'
      + '.sf-titulo b{font-size:calc(var(--tam-nor,13px) + 2px)}'
      + '.sf-titulo span{color:var(--muted)}'
      + '.sf-titulo .sf-titulo-final{margin-left:auto}';
    document.head.appendChild(st);
  }

  function SF_TITULO(o){
    o = o || {};
    estilo();
    var h = [];
    [o.paciente, o.edad].forEach(function(x){ if(lleno(x)) h.push('<b>' + esc(x) + '</b>'); });
    (o.datos || []).forEach(function(x){ if(lleno(x)) h.push('<span>' + esc(x) + '</span>'); });
    if(lleno(o.final)) h.push('<span class="sf-titulo-final">' + o.final + '</span>');
    return '<div class="sf-titulo">' + h.join('') + '</div>';
  }
  SF_TITULO.pon = function(nodo, o){ if(nodo) nodo.innerHTML = SF_TITULO(o); return nodo; };
  SF_TITULO.paciente = function(){
    try{ var p = (window.MF && MF.paciente && MF.paciente()) || {}; return p.etiqueta || p.matricula || ''; }catch(e){ return ''; }
  };
  /* como el Resumen : del año de nacimiento del expediente */
  SF_TITULO.anios = function(d){
    var n = parseInt((d && d.nacimiento) || '', 10), hoy = new Date().getFullYear();
    return (n > 1900 && n <= hoy) ? hoy - n : null;
  };
  SF_TITULO.periodo = function(a, b){
    a = String(a || '').slice(0, 4); b = String(b || '').slice(0, 4);
    if(!/^\d{4}$/.test(a)) a = ''; if(!/^\d{4}$/.test(b)) b = '';
    return (a && b && a !== b) ? a + '–' + b : (a || b);
  };
  window.SF_TITULO = SF_TITULO;
})();
