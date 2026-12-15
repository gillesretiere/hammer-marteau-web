import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { Contenu } from './App.jsx';
import reglagesBlog from './contenus/blog';
import textes from './contenus/textes';
import { definirSource } from './site/donnees';
import { traduire } from './site/langue';

// Pré-rendu (HM-17), appelé par scripts/prerendre.js. N'est jamais envoyé au navigateur.

// Une page et sa version anglaise (HM-30), qui se désignent l'une l'autre par « versions » (balises hreflang).
const deuxLangues = ({ en, ...page }) => {
  const versions = { fr: page.chemin, en: `/en${page.chemin}` };
  return [
    { ...page, versions },
    {
      ...page, description: textes.en.description, ...en,
      chemin: versions.en, versions, langue: 'en', region: 'en_GB', texteImage: textes.en.imagePartage,
    },
  ];
};

// Pages à générer. description et image servent aux aperçus de lien ; vides, celles d'index.html restent.
// Les adresses finissent par « / » : nginx y redirige, puisque chaque page est un dossier.
export const pages = (lire) => {
  const projets = JSON.parse(lire('/portfolio-data/index.json'));
  const articles = JSON.parse(lire('/posts/index.json'));
  return [
    ...deuxLangues({ chemin: '/' }),
    ...deuxLangues({ chemin: '/portfolio/' }),
    { chemin: '/blog/', description: reglagesBlog.intro },
    // Un projet avec « url » a sa propre page statique (CC Sudoku).
    ...projets.filter((p) => !p.url).flatMap((p) => deuxLangues({
      chemin: `/portfolio/${p.slug}/`, description: p.description, image: p.imageUrl,
      en: { description: traduire(p, 'en').description },
    })),
    ...articles.filter((a) => a.statut !== 'brouillon').map((a) => ({
      chemin: `/blog/${a.id}/`, description: a.excerpt, image: a.cover, type: 'article',
    })),
  ];
};

// Rend une page et relève les fichiers qu'elle a lus.
export const rendre = (chemin, lire) => {
  const donnees = {};
  definirSource((url) => {
    const texte = lire(url);
    if (texte !== undefined) donnees[url] = texte;
    return texte;
  });
  const html = renderToString(<StaticRouter location={chemin}><Contenu /></StaticRouter>);
  return { html, donnees };
};
