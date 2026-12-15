import textes from '../contenus/textes';

// Titre de l'onglet (HM-7). React 19 place les <title> des pages dans <head>.
const titre = (page, langue = 'fr') => (page ? `${page} — Hammer & Marteau` : `Hammer & Marteau — ${textes[langue].slogan}`);

export default titre;
