/* École de danse Moioli — petits comportements du site */
(function () {
  document.documentElement.classList.add('js');
  var reduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* En-tête : ombre au défilement + effet de profondeur (parallaxe) */
  var parallaxes = reduit ? [] : document.querySelectorAll('[data-parallax]');
  function auDefilement() {
    var y = window.scrollY || 0;
    /* seuils différents à l'aller et au retour pour éviter que le logo clignote */
    if (y > 60) document.body.classList.add('a-defile');
    else if (y < 8) document.body.classList.remove('a-defile');
    parallaxes.forEach(function (el) {
      el.style.transform = 'translate3d(0,' + y * parseFloat(el.dataset.parallax) + 'px,0)';
    });
  }
  window.addEventListener('scroll', auDefilement, { passive: true });
  auDefilement();

  /* Menu mobile */
  var burger = document.querySelector('.entete__burger');
  var nav = document.getElementById('menu-principal');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var ouvert = burger.getAttribute('aria-expanded') === 'true';
      burger.setAttribute('aria-expanded', String(!ouvert));
      nav.classList.toggle('est-ouvert', !ouvert);
    });
  }

  /* Apparition des blocs au défilement */
  var blocs = document.querySelectorAll('[data-reveal]');
  if (reduit || !('IntersectionObserver' in window)) {
    blocs.forEach(function (el) { el.classList.add('est-visible'); });
  } else {
    var io = new IntersectionObserver(function (entrees) {
      entrees.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('est-visible'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    blocs.forEach(function (el) { io.observe(el); });
  }

  /* Carrousel « À la une » */
  document.querySelectorAll('[data-carrousel]').forEach(function (c) {
    var piste = c.querySelector('.carrousel__piste');
    var slides = piste.children;
    var points = c.querySelector('.carrousel__points');
    var n = slides.length, i = 0, minuterie = null;
    if (n < 2) {
      c.querySelectorAll('.carrousel__fleche').forEach(function (b) { b.hidden = true; });
      return;
    }
    for (var k = 0; k < n; k++) {
      var b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-label', 'Actualité ' + (k + 1));
      b.addEventListener('click', (function (j) { return function () { aller(j); relancer(); }; })(k));
      points.appendChild(b);
    }
    function aller(j) {
      i = (j + n) % n;
      piste.style.transform = 'translateX(' + (-i * 100) + '%)';
      Array.prototype.forEach.call(points.children, function (p, pi) { p.setAttribute('aria-current', pi === i ? 'true' : 'false'); });
      Array.prototype.forEach.call(slides, function (s, si) { s.setAttribute('aria-hidden', si === i ? 'false' : 'true'); s.inert = si !== i; });
      ajuster();
      /* l'affiche animée qui arrive repart du début */
      var v = slides[i].querySelector('video');
      if (v && !reduit) { try { v.currentTime = 0; var lecture = v.play(); if (lecture && lecture.catch) lecture.catch(function () {}); } catch (e) {} }
    }
    /* la hauteur du carrousel suit celle de l'actualité affichée */
    function ajuster() { piste.style.height = slides[i].offsetHeight + 'px'; }
    window.addEventListener('resize', ajuster);
    Array.prototype.forEach.call(c.querySelectorAll('video'), function (v) {
      v.addEventListener('loadedmetadata', ajuster);
      if (reduit) { v.removeAttribute('autoplay'); v.pause(); }
    });
    function relancer() {
      clearInterval(minuterie);
      if (!reduit) minuterie = setInterval(function () { aller(i + 1); }, 10000); /* 10 secondes par affiche */
    }
    c.querySelector('.carrousel__fleche--prec').addEventListener('click', function () { aller(i - 1); relancer(); });
    c.querySelector('.carrousel__fleche--suiv').addEventListener('click', function () { aller(i + 1); relancer(); });
    c.addEventListener('mouseenter', function () { clearInterval(minuterie); });
    c.addEventListener('mouseleave', relancer);
    c.addEventListener('focusin', function () { clearInterval(minuterie); });
    /* glisser du doigt sur mobile */
    var x0 = null;
    c.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; clearInterval(minuterie); }, { passive: true });
    c.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 40) aller(i + (dx < 0 ? 1 : -1));
      x0 = null; relancer();
    });
    aller(0); relancer();
  });

  /* Planning : filtre par danse */
  var planning = document.querySelector('[data-planning]');
  if (planning) {
    var boutons = document.querySelectorAll('.filtre');
    boutons.forEach(function (b) {
      b.addEventListener('click', function () {
        var f = b.dataset.filtre;
        boutons.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        planning.querySelectorAll('.creneau').forEach(function (c) { c.hidden = f !== 'tout' && c.dataset.danse !== f; });
        planning.querySelectorAll('.jour').forEach(function (j) {
          j.hidden = !j.querySelector('.creneau:not([hidden])');
        });
      });
    });
  }

  /* Agenda des soirées : masquer les dates passées, signaler la prochaine */
  var agenda = document.querySelector('[data-agenda]');
  if (agenda) {
    var t = new Date();
    var auj = t.getFullYear() + '-' + String(t.getMonth() + 1).padStart(2, '0') + '-' + String(t.getDate()).padStart(2, '0');
    var premiere = null;
    agenda.querySelectorAll('[data-date]').forEach(function (li) {
      if (li.dataset.date < auj) { li.hidden = true; }
      else if (!premiere) { premiere = li; li.classList.add('est-prochaine'); }
    });
    if (!premiere) { var vide = document.querySelector('.agenda__vide'); if (vide) vide.hidden = false; }
  }

  /* Stages et ateliers : masquer ce qui est passé */
  document.querySelectorAll('[data-a-venir]').forEach(function (grille) {
    var t = new Date();
    var auj = t.getFullYear() + '-' + String(t.getMonth() + 1).padStart(2, '0') + '-' + String(t.getDate()).padStart(2, '0');
    var visibles = 0;
    grille.querySelectorAll('[data-fin]').forEach(function (el) {
      if (el.dataset.fin < auj) el.hidden = true; else visibles++;
    });
    if (!visibles) { var m = grille.parentNode.querySelector('.vide-message'); if (m) m.hidden = false; }
  });

  /* Menu déroulant « Cours » */
  document.querySelectorAll('.deroulant').forEach(function (dd) {
    var btn = dd.querySelector('.deroulant__bouton');
    function ouvrir(o) { dd.classList.toggle('est-ouvert', o); btn.setAttribute('aria-expanded', String(o)); }
    btn.addEventListener('click', function (e) { e.stopPropagation(); ouvrir(!dd.classList.contains('est-ouvert')); });
    document.addEventListener('click', function (e) { if (!dd.contains(e.target)) ouvrir(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && dd.classList.contains('est-ouvert')) { ouvrir(false); btn.focus(); } });
  });

  /* Logo : sur la page d'accueil, remonte en douceur tout en haut */
  var logo = document.querySelector('.entete__logo');
  if (logo) {
    logo.addEventListener('click', function (e) {
      var chemin = window.location.pathname.replace(/index\.html$/, '');
      var cible = new URL(logo.href, window.location.href).pathname.replace(/index\.html$/, '');
      if (chemin === cible) {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: reduit ? 'auto' : 'smooth' });
      }
    });
  }

  /* Vidéos YouTube de la galerie : chargées seulement au clic */
  document.querySelectorAll('[data-youtube]').forEach(function (b) {
    b.addEventListener('click', function () {
      var f = document.createElement('iframe');
      var origine = (window.location.origin && window.location.origin !== 'null') ? '&origin=' + encodeURIComponent(window.location.origin) : '';
      f.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(b.dataset.youtube) + '?autoplay=1&rel=0&playsinline=1' + origine;
      /* YouTube exige de savoir depuis quel site la vidéo est lue (sinon : erreur 153) */
      f.referrerPolicy = 'strict-origin-when-cross-origin';
      f.title = b.getAttribute('aria-label') || 'Vidéo';
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      f.allowFullscreen = true;
      b.replaceChildren(f);
      b.style.cursor = 'default';
    }, { once: true });
  });
})();
