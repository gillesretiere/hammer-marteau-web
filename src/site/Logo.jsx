// Signe Hammer & Marteau, v2 (charte.md, 10 décembre) : grille de 6 × 6, trait d'une unité,
// diagonale affinée à 0,92 (correction optique). Monochrome : il prend la couleur du texte
// (encre en clair, papier en sombre), jamais l'accent.
const Logo = ({ className = '' }) => (
  <svg viewBox="0 0 6 6" className={className} fill="currentColor" aria-hidden="true">
    <polygon points="2.5 0 2.5 2.5 0 2.5 0 3.5 2.5 3.5 2.5 6 3.5 6 3.5 0.8226 4.9534 3.5 6 3.5 4.1 0" />
  </svg>
);

export default Logo;
