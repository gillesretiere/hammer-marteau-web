import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { Contenu } from './App.jsx';
import reglagesBlog from './contenus/blog';
import { definirSource } from './site/donnees';

// Pré-rendu (HM-17), appelé par scripts/prerendre.js. N'est jamais envoyé au navigateur.

// Pages à générer. description et image servent aux aperçus de lien ; vides, celles d'index.html restent.
// Les adresses finissent par « / » : nginx y redirige, puisque chaque page est un dossier.
export const pages = (lire) => {
  const projets = JSON.parse(lire('/portfolio-data/index.json'));
  const articles = JSON.parse(lire('/posts/index.json'));
  return [
    { chemin: '/' },
    { chemin: '/portfolio/' },
    { chemin: '/blog/', description: reglagesBlog.intro },
    // Un projet avec « url » a sa propre page statique (CC Sudoku).
    ...projets.filter((p) => !p.url).map((p) => ({
      chemin: `/portfolio/${p.slug}/`, description: p.description, image: p.imageUrl,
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
