/* Monocultura Tóxica — comportamento do site (sem bibliotecas externas) */
(function () {
  'use strict';

  // Menu no celular
  var botao = document.querySelector('.menu-botao');
  var lista = document.getElementById('menu-lista');
  if (botao && lista) {
    botao.addEventListener('click', function () {
      var aberto = lista.classList.toggle('aberto');
      botao.setAttribute('aria-expanded', aberto ? 'true' : 'false');
    });
    lista.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        lista.classList.remove('aberto');
        botao.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Elementos que surgem ao rolar a página
  var itens = document.querySelectorAll('.surge');
  if ('IntersectionObserver' in window) {
    var obs = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('visivel');
          obs.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });
    itens.forEach(function (el) { obs.observe(el); });
  } else {
    itens.forEach(function (el) { el.classList.add('visivel'); });
  }

  // Copiar o Pix copia e cola
  document.querySelectorAll('[data-copiar]').forEach(function (b) {
    b.addEventListener('click', function () {
      var alvo = document.getElementById(b.getAttribute('data-copiar'));
      var aviso = b.parentNode.querySelector('.aviso-copia');
      var texto = alvo ? alvo.textContent.trim() : '';
      function avisar(msg) {
        if (!aviso) return;
        aviso.textContent = msg;
        aviso.classList.add('visivel');
        setTimeout(function () { aviso.classList.remove('visivel'); }, 2500);
      }
      function copiaAntiga() {
        var t = document.createElement('textarea');
        t.value = texto; t.setAttribute('readonly', '');
        t.style.position = 'absolute'; t.style.left = '-9999px';
        document.body.appendChild(t); t.select();
        try { document.execCommand('copy'); avisar('Copiado!'); }
        catch (e) { avisar('Selecione e copie o código'); }
        document.body.removeChild(t);
      }
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(texto).then(function () { avisar('Copiado!'); }, copiaAntiga);
      } else {
        copiaAntiga();
      }
    });
  });
})();
