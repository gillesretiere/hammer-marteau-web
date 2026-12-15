import { createContext, useContext, useEffect, useSyncExternalStore } from 'react';

// Thème clair ou sombre (HM-8).
// Par défaut, le site suit le réglage de l'appareil, y compris s'il change pendant la visite.
// Seul un clic sur le bouton est retenu ; s'il ramène au réglage de l'appareil, on l'oublie.
// Nouvelle clé : l'ancienne (« hammer-theme ») enregistrait le thème dès la première visite.
const CLE = 'hammer-theme-choix';
const requete = '(prefers-color-scheme: dark)';

const lire = () => {
  try { return localStorage.getItem(CLE); } catch { return null; }
};
const ecrire = (v) => {
  try { v ? localStorage.setItem(CLE, v) : localStorage.removeItem(CLE); } catch { /* sans stockage */ }
};


// Le choix vit hors de React : une page pré-rendue (HM-17) est écrite en clair, sans connaître le lecteur.
// useSyncExternalStore reprend ce clair au premier rendu, puis passe aussitôt à la vraie valeur.
let choix = typeof window === 'undefined' ? null : lire();
const abonnes = new Set();
const abonnerChoix = (f) => { abonnes.add(f); return () => abonnes.delete(f); };
const changerChoix = (v) => { choix = v; ecrire(v); abonnes.forEach((f) => f()); };

const systemeSombre = () => window.matchMedia(requete).matches;
const abonnerSysteme = (f) => {
  const mq = window.matchMedia(requete);
  mq.addEventListener('change', f);
  return () => mq.removeEventListener('change', f);
};

const estSombre = () => (choix ? choix === 'dark' : systemeSombre());
const abonner = (f) => {
  const fins = [abonnerChoix(f), abonnerSysteme(f)];
  return () => fins.forEach((fin) => fin());
};

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const isDark = useSyncExternalStore(abonner, estSombre, () => false);

  // estSombre() et non isDark : au premier rendu d'une page pré-rendue, isDark vaut encore « clair »
  // et retirerait la classe posée par index.html, d'où un éclair blanc.
  useEffect(() => {
    document.documentElement.classList.toggle('dark', estSombre());
  }, [isDark]);

  const toggleTheme = () => {
    const voulu = isDark ? 'light' : 'dark';
    const commeSysteme = (voulu === 'dark') === systemeSombre();
    changerChoix(commeSysteme ? null : voulu);
  };

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// Hook pour lire et changer le thème. Il vit avec son fournisseur, d'où l'exception ci-dessous.
// eslint-disable-next-line react-refresh/only-export-components
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme doit être utilisé à l\'intérieur d\'un ThemeProvider');
  }
  return context;
};
