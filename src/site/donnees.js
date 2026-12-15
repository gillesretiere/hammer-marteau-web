// Données jointes à une page pré-rendue (HM-17).
// Au build, scripts/prerendre.js lit les fichiers dans build/ et joint à chaque page ceux dont elle
// s'est servie, dans <script id="donnees">. Le navigateur affiche alors la page sans rien redemander.
// Ailleurs (npm run dev, page suivante), dejaCharge renvoie undefined et le composant fait son fetch.
const lireDocument = () => {
  const el = typeof document === 'undefined' ? null : document.getElementById('donnees');
  if (!el) return () => undefined;
  const textes = JSON.parse(el.textContent);
  return (url) => textes[url];
};

let source = lireDocument();

// Texte d'un fichier de public/ déjà présent, sinon undefined.
export const dejaCharge = (url) => (url ? source(url) : undefined);

// Pré-rendu seulement : remplace la source par une lecture sur le disque.
export const definirSource = (lire) => { source = lire; };
