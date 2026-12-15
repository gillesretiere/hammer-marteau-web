import { useEffect, useMemo, useState } from 'react';
import { dejaCharge } from './donnees';

// Charge un index.json déposé dans public/ (portfolio ou blog).
// État (HM-28) : une entrée marquée « statut": "brouillon" » est montrée avec `npm run dev`
// et jamais sur le site en ligne. Le build retire aussi l'entrée et son fichier (vite.config.js) ;
// ce filtre-ci est une seconde sécurité. Sans « statut », l'entrée est publiée.
export const estBrouillon = (item) => item?.statut === 'brouillon';

const visibles = (data) => (import.meta.env.PROD && Array.isArray(data) ? data.filter((x) => !estBrouillon(x)) : data);

const useIndex = (url) => {
  const [items, setItems] = useState(null);
  // Page pré-rendue : l'index est déjà là (HM-17).
  const joint = useMemo(() => { const t = dejaCharge(url); return t === undefined ? null : visibles(JSON.parse(t)); }, [url]);
  useEffect(() => {
    if (joint) return undefined;
    let vivant = true;
    fetch(url)
      .then((r) => (r.ok ? r.json() : []))
      .then((data) => { if (vivant) setItems(visibles(data)); })
      .catch(() => { if (vivant) setItems([]); });
    return () => { vivant = false; };
  }, [url, joint]);
  return joint || items;
};

export default useIndex;
