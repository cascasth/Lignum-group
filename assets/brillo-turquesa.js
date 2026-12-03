/* =====================================================================
   BRILLO TURQUESA QUE SIGUE AL CURSOR (sin librerías)
   Busca los contenedores con data-brillo y hace que una luz siga al
   puntero por toda su sección. Los colores, tamaños e intensidades se
   ajustan en assets/brillo-turquesa.css.
   Si este archivo falla o no carga, la página se ve normal.
   ===================================================================== */
(function(){
  try {
    var mqReducido = window.matchMedia('(prefers-reduced-motion: reduce)');
    var mqPuntero = window.matchMedia('(hover: hover) and (pointer: fine)');
    function permitido(e){ return mqPuntero.matches && !mqReducido.matches && (e.pointerType === 'mouse' || e.pointerType === 'pen'); }

    Array.prototype.forEach.call(document.querySelectorAll('[data-brillo]'), function(caja){
      var area = caja.tagName === 'SECTION' ? caja : (caja.closest('section') || caja); // zona donde se sigue al cursor
      var conTarjetas = caja.getAttribute('data-brillo-tarjetas') !== 'no';
      var tarjetas = conTarjetas ? caja.children : [];
      var px = 0, py = 0, cuadro = 0;
      function pintar(){
        cuadro = 0;
        var g = caja.getBoundingClientRect(), extra = conTarjetas ? 20 : 0;
        caja.style.setProperty('--gx', (px - g.left + extra) + 'px');
        caja.style.setProperty('--gy', (py - g.top + extra) + 'px');
        for (var i = 0; i < tarjetas.length; i++) {
          var r = tarjetas[i].getBoundingClientRect();
          tarjetas[i].style.setProperty('--x', (px - r.left) + 'px');
          tarjetas[i].style.setProperty('--y', (py - r.top) + 'px');
        }
        caja.classList.add('brillo-on');
      }
      area.addEventListener('pointermove', function(e){
        if (!permitido(e)) return;
        px = e.clientX; py = e.clientY;
        if (!cuadro) cuadro = requestAnimationFrame(pintar);
      });
      area.addEventListener('pointerleave', function(){
        if (cuadro) { cancelAnimationFrame(cuadro); cuadro = 0; }
        caja.classList.remove('brillo-on');
      });
    });
  } catch (err) { /* si algo falla, no hay brillo y la página queda igual */ }
})();
