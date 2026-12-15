// « 3 avril 2026 ». En UTC : la date est la même partout, au build comme chez le lecteur.
const dateFr = (iso) =>
  new Date(iso).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export default dateFr;
