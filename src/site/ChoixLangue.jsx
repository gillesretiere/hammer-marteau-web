import { Link, useLocation } from 'react-router-dom';
import { autreVersion, langueDe } from './langue';

// Sélecteur « FR / EN » de l'en-tête (charte.md, HM-30) : la langue en cours à l'encre, l'autre en lien.
// Recopié dans l'en-tête des pages public/cc-sudoku/ : à modifier ensemble.
const langues = [
  { code: 'fr', nom: 'Version française' },
  { code: 'en', nom: 'English version' },
];

const ChoixLangue = () => {
  const { pathname } = useLocation();
  const courante = langueDe(pathname);
  return (
    <span className="flex items-center text-[15px] text-ink-soft">
      {langues.map(({ code, nom }, i) => (
        <span key={code} className="flex items-center">
          {i > 0 && <span aria-hidden="true">/</span>}
          {code === courante
            ? <span aria-current="true" className="px-1 font-semibold text-ink">{code.toUpperCase()}</span>
            : <Link to={autreVersion(pathname)} lang={code} hrefLang={code} aria-label={nom} title={nom} className="flex h-11 items-center px-1 hover:text-ink">{code.toUpperCase()}</Link>}
        </span>
      ))}
    </span>
  );
};

export default ChoixLangue;
