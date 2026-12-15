// « 3 avril 2026 », « 3 April 2026 ». En UTC : la date est la même partout, au build comme chez le lecteur.
const regions = { fr: 'fr-FR', en: 'en-GB' };

const dateTexte = (iso, langue = 'fr') =>
  new Date(iso).toLocaleDateString(regions[langue], { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export default dateTexte;
