import { useLocation } from 'react-router-dom';

// Langue de la page (HM-30), déduite de l'adresse : /en/… en anglais, le reste en français.
// Le blog n'existe qu'en français (charte.md).
export const langueDe = (pathname) => (/^\/en(\/|$)/.test(pathname) ? 'en' : 'fr');

export const useLangue = () => langueDe(useLocation().pathname);

// Adresse d'une page dans une langue : chemin('en', '/portfolio') donne /en/portfolio.
export const chemin = (langue, adresse) => (langue === 'en' ? `/en${adresse}` : adresse);

// Même page dans l'autre langue ; l'accueil quand elle n'existe pas (blog, page introuvable).
export const autreVersion = (pathname) => {
  const autre = langueDe(pathname) === 'en' ? 'fr' : 'en';
  const adresse = pathname.replace(/^\/en(?=\/|$)/, '') || '/';
  return chemin(autre, adresse.startsWith('/portfolio') ? adresse : '/');
};

// Les traductions vivent à côté du français, sous une clé « en » :
//   { titre: 'Livrets', en: { titre: 'Booklets' } }
// traduire remplace les champs traduits et garde les autres, à tous les niveaux.
export const traduire = (valeur, langue) => {
  if (Array.isArray(valeur)) return valeur.map((v) => traduire(v, langue));
  if (!valeur || typeof valeur !== 'object') return valeur;
  const { en, ...reste } = valeur;
  const base = Object.fromEntries(Object.entries(reste).map(([cle, v]) => [cle, traduire(v, langue)]));
  return langue === 'en' && en ? { ...base, ...en } : base;
};
