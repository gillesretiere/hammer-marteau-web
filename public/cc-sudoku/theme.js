// Bouton de thème des pages CC Sudoku : même règle et même clé que le site (src/hooks/useTheme.jsx).
// Par défaut, la page suit le réglage de l'appareil. Seul un clic est retenu ; s'il ramène au réglage
// de l'appareil, on l'oublie. Le thème de départ est posé plus tôt, par le script en tête de page.
(function () {
  var CLE = 'hammer-theme-choix';
  var mq = matchMedia('(prefers-color-scheme: dark)');
  var racine = document.documentElement;
  var bouton = document.querySelector('.theme');

  function lire() { try { return localStorage.getItem(CLE); } catch { return null; } }
  function ecrire(v) { try { v ? localStorage.setItem(CLE, v) : localStorage.removeItem(CLE); } catch { /* sans stockage */ } }

  function appliquer() {
    var choix = lire();
    var sombre = choix ? choix === 'dark' : mq.matches;
    racine.classList.toggle('dark', sombre);
    if (bouton) bouton.setAttribute('aria-label', sombre ? bouton.dataset.clair : bouton.dataset.sombre);
  }

  mq.addEventListener('change', appliquer);
  // Retour arrière depuis le cache du navigateur : reprendre le choix fait entre-temps sur le site.
  addEventListener('pageshow', appliquer);
  if (bouton) bouton.addEventListener('click', function () {
    var voulu = racine.classList.contains('dark') ? 'light' : 'dark';
    ecrire((voulu === 'dark') === mq.matches ? null : voulu);
    appliquer();
  });
  appliquer();
})();
