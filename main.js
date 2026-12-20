
/* ================================================================
   main.js · CAPI CRM · v1.2.0
   Controle de versões: autorização do cliente registrada no
   comentário de cabeçalho do documento HTML desta entrega final.
   ================================================================ */
(function () {
  'use strict';

  /* Ano no rodapé */
  var ano = document.getElementById('ano');
  if (ano) { ano.textContent = String(new Date().getFullYear()); }

  /* Menu mobile */
  var menuBtn = document.getElementById('menu-btn');
  var menu = document.getElementById('menu-mobile');
  function fecharMenu() {
    if (!menu || !menuBtn) { return; }
    menu.setAttribute('data-open', 'false');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-label', 'Abrir menu de navegação');
  }
  if (menuBtn && menu) {
    menuBtn.addEventListener('click', function () {
      var aberto = menu.getAttribute('data-open') === 'true';
      menu.setAttribute('data-open', aberto ? 'false' : 'true');
      menuBtn.setAttribute('aria-expanded', aberto ? 'false' : 'true');
      menuBtn.setAttribute('aria-label', aberto ? 'Abrir menu de navegação' : 'Fechar menu de navegação');
    });
    menu.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') { fecharMenu(); }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { fecharMenu(); }
    });
  }

  /* Tema claro/escuro */
  var themeBtn = document.getElementById('theme-toggle');
  var iconUse = themeBtn ? themeBtn.querySelector('use') : null;
  function aplicarTema(escuro) {
    document.body.classList.toggle('dark', escuro);
    if (themeBtn) {
      themeBtn.setAttribute('aria-pressed', escuro ? 'true' : 'false');
      if (iconUse) { iconUse.setAttribute('href', escuro ? '#i-sun' : '#i-moon'); }
    }
  }
  var salvo = null;
  try { salvo = window.localStorage.getItem('capi-tema'); } catch (err) { salvo = null; }
  var prefereEscuro = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  aplicarTema(salvo ? salvo === 'escuro' : prefereEscuro);
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var escuro = !document.body.classList.contains('dark');
      aplicarTema(escuro);
      try { window.localStorage.setItem('capi-tema', escuro ? 'escuro' : 'claro'); } catch (err) {}
    });
  }

  /* Vídeo: estado honesto quando a gravação não está incorporada */
  var videoPlay = document.getElementById('video-play');
  var videoNote = document.getElementById('video-note');
  if (videoPlay && videoNote) {
    videoPlay.addEventListener('click', function () {
      videoNote.hidden = false;
      videoPlay.setAttribute('aria-expanded', 'true');
    });
  }

  /* Revelação por scroll — conteúdo visível por padrão */
  var reduzMovimento = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduzMovimento && 'IntersectionObserver' in window) {
    try {
      var alvos = document.querySelectorAll('.reveal');
      var observer = new IntersectionObserver(function (entradas) {
        entradas.forEach(function (entrada) {
          if (entrada.isIntersecting) {
            entrada.target.classList.add('in');
            observer.unobserve(entrada.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
      document.body.classList.add('reveal-ready');
      Array.prototype.forEach.call(alvos, function (alvo) { observer.observe(alvo); });
    } catch (err) {
      document.body.classList.remove('reveal-ready');
    }
  }

})();
