import { Link } from 'react-router-dom';
import Container from '../site/Container';
import titre from '../site/titre';
import { chemin, useLangue } from '../site/langue';
import textes from '../contenus/textes';

const NotFound = () => {
  const langue = useLangue();
  const t = textes[langue];
  return (
  <Container className="py-24">
    <title>{titre(t.introuvable)}</title>
    <p className="text-sm text-ink-soft">{t.erreur}</p>
    <h1 className="mt-3 font-primary text-4xl font-semibold tracking-tight text-ink">{t.introuvableTitre}</h1>
    <p className="mt-6"><Link to={chemin(langue, '/')} className="text-ink underline decoration-accent decoration-2 underline-offset-4">{t.retourAccueil}</Link></p>
  </Container>
  );
};

export default NotFound;
