(function () {
  var raiz = document.documentElement;
  if (!('IntersectionObserver' in window)) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  raiz.classList.add('anim');

  document.querySelectorAll('.passos, .lista, .chips').forEach(function (lista) {
    Array.prototype.forEach.call(lista.children, function (filho, i) {
      filho.style.setProperty('--i', Math.min(i, 6));
    });
  });

  var alvos = Array.prototype.slice.call(document.querySelectorAll('main > *'));
  var altura = window.innerHeight;
  alvos.forEach(function (el, i) {
    if (el.getBoundingClientRect().top < altura) {
      el.style.setProperty('--anim-delay', Math.min(i, 4) * 70 + 'ms');
    }
  });

  var observador = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (entrada) {
      if (!entrada.isIntersecting) return;
      entrada.target.classList.add('is-visible');
      observador.unobserve(entrada.target);
    });
  }, { threshold: 0, rootMargin: '0px 0px 12% 0px' });

  // Revela também o que ficou para trás num salto de rolagem (âncora, End, etc.).
  function revelarAcima() {
    var limite = window.innerHeight;
    alvos.forEach(function (el) {
      if (el.classList.contains('is-visible')) return;
      if (el.getBoundingClientRect().top < limite) {
        el.classList.add('is-visible');
        observador.unobserve(el);
      }
    });
  }

  var agendado = false;
  window.addEventListener('scroll', function () {
    if (agendado) return;
    agendado = true;
    requestAnimationFrame(function () {
      agendado = false;
      revelarAcima();
    });
  }, { passive: true });

  alvos.forEach(function (el) { observador.observe(el); });
})();
