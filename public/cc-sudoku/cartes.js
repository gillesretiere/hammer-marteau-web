// Captures de l'app en cartes tenues en éventail (HM-35) : une carte devant, deux qui dépassent à droite.
// Sans JavaScript, la page garde la rangée de captures. Les textes et l'ordre restent dans le HTML.
//
// Trois façons de faire avancer le paquet, réglées par data-defilement sur .paquet :
//   'mixte' : avance seul, s'arrête dès que le lecteur touche, bouton pause ;
//   'seul'  : avance toujours, même après un geste ; bouton pause aussi ;
//   'main'  : n'avance que si le lecteur le demande.
(function () {
  var paquet = document.querySelector('.paquet');
  if (!paquet) return;
  var cartes = Array.prototype.slice.call(paquet.querySelectorAll('figure'));
  var reperes = Array.prototype.slice.call(paquet.querySelectorAll('.repere'));
  var pause = paquet.querySelector('.pause');
  var calme = matchMedia('(prefers-reduced-motion: reduce)');
  var DUREE = 2500, GESTE = 600; // millisecondes : temps de lecture d’une carte, durée du mouvement

  var mode = paquet.dataset.defilement;

  var devant = 0, marche = mode !== 'main' && !calme.matches, visible = false, survol = false, minuteur;

  function placer() {
    cartes.forEach(function (c, i) { c.dataset.place = (i - devant + cartes.length) % cartes.length; });
    reperes.forEach(function (r, i) { i === devant ? r.setAttribute('aria-current', 'true') : r.removeAttribute('aria-current'); });
  }

  // La carte de devant s'écarte, passe derrière les autres, puis rentre dans le paquet.
  function aller(n, sens, depart) {
    if (n === devant) return;
    var sortante = cartes[devant], img = sortante.querySelector('img');
    var debut = depart || getComputedStyle(img).transform;
    devant = n;
    img.style.transform = '';
    placer();
    if (!calme.matches) {
      sens = sens || -1; // vers la gauche : l'éventail s'ouvre à droite
      sortante.animate([{ zIndex: 9 }, { zIndex: 9, offset: 0.45 }, { zIndex: 0, offset: 0.46 }, { zIndex: 0 }], GESTE);
      img.animate([
        { transform: debut === 'none' ? 'translateX(0)' : debut, opacity: 1, easing: 'ease-out' },
        { transform: 'translateX(' + sens * 75 + '%) rotate(' + sens * 9 + 'deg)', opacity: 1, offset: 0.45, easing: 'ease-in-out' },
        { transform: 'rotate(0deg)', opacity: 1 },
      ], GESTE);
    }
    armer();
  }
  function suivante(sens, depart) { aller((devant + 1) % cartes.length, sens, depart); }

  function armer() {
    clearTimeout(minuteur);
    if (marche && visible && !survol && !document.hidden) minuteur = setTimeout(function () { suivante(); }, DUREE);
  }
  function regler(m) {
    marche = m;
    if (pause) {
      pause.hidden = mode === 'main';
      pause.classList.toggle('arret', !m);
      pause.setAttribute('aria-label', m ? pause.dataset.pause : pause.dataset.lecture);
    }
    armer();
  }
  // Le lecteur prend la main.
  function toucher() { if (mode !== 'seul') regler(false); }

  reperes.forEach(function (r, i) { r.addEventListener('click', function () { toucher(); aller(i); }); });
  if (pause) pause.addEventListener('click', function () { regler(!marche); });

  // Doigt ou souris : la carte suit, et part si on la pousse assez loin. Un simple appui passe à la suivante.
  var pile = paquet.querySelector('.captures'), x0 = null, dx = 0;
  pile.addEventListener('pointerdown', function (e) {
    if (e.button || !e.target.closest('img')) return;
    x0 = e.clientX; dx = 0;
    clearTimeout(minuteur);
    pile.setPointerCapture(e.pointerId);
  });
  pile.addEventListener('pointermove', function (e) {
    if (x0 === null) return;
    dx = e.clientX - x0;
    var img = cartes[devant].querySelector('img');
    img.style.transition = 'none';
    img.style.transform = 'translateX(' + dx + 'px) rotate(' + dx / 25 + 'deg)';
  });
  function lacher(annule) {
    if (x0 === null) return;
    x0 = null;
    var img = cartes[devant].querySelector('img'), depart = getComputedStyle(img).transform;
    img.style.transition = '';
    if (!annule && (Math.abs(dx) < 6 || Math.abs(dx) > 50)) {
      toucher();
      suivante(Math.abs(dx) > 50 ? Math.sign(dx) : 0, depart);
    } else { img.style.transform = ''; armer(); }
  }
  pile.addEventListener('pointerup', function () { lacher(false); });
  pile.addEventListener('pointercancel', function () { lacher(true); });
  pile.addEventListener('dragstart', function (e) { e.preventDefault(); });

  // Le temps de lire : rien n'avance sous la souris, hors de l'écran ou dans un onglet caché.
  if (matchMedia('(hover: hover)').matches) {
    pile.addEventListener('mouseenter', function () { survol = true; armer(); });
    pile.addEventListener('mouseleave', function () { survol = false; armer(); });
  }
  document.addEventListener('visibilitychange', armer);
  new IntersectionObserver(function (e) { visible = e[0].isIntersecting; armer(); }, { threshold: 0.4 }).observe(pile);
  calme.addEventListener('change', function () { if (calme.matches) regler(false); });

  placer();
  regler(marche);
})();
