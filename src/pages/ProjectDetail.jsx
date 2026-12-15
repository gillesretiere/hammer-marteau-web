import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Container from '../site/Container';
import Prose from '../site/Prose';
import useIndex from '../site/useIndex';
import { parseFrontmatter, dropLeadingH1 } from '../site/frontmatter';
import NotFound from './NotFound';
import Ressources from '../site/Ressources';
import titre from '../site/titre';
import { dejaCharge } from '../site/donnees';
import { chemin, traduire, useLangue } from '../site/langue';
import textes from '../contenus/textes';

const Fact = ({ label, children }) => (
  <div className="border-b border-rule py-3 sm:border-b-0 sm:border-l sm:px-5 sm:first:border-l-0 sm:first:pl-0">
    <dt className="text-xs uppercase tracking-[0.08em] text-ink-soft">{label}</dt>
    <dd className="mt-1 text-[15px] leading-snug text-ink">{children}</dd>
  </div>
);

const ProjectDetail = () => {
  const { slug } = useParams();
  const langue = useLangue();
  const t = textes[langue];
  // Texte de la fiche : <slug>.md en français, <slug>.en.md en anglais (HM-30).
  const fichier = `/portfolio-data/posts/${slug}${langue === 'en' ? '.en' : ''}.md`;
  const index = traduire(useIndex('/portfolio-data/index.json'), langue);
  // Fiche chargée, rangée avec son fichier : une autre fiche en cours de chargement vaut null.
  const [loaded, setLoaded] = useState({ fichier: null, doc: null });
  // Page pré-rendue : la fiche est déjà là (HM-17).
  const joint = useMemo(() => { const t = dejaCharge(fichier); return t === undefined ? null : parseFrontmatter(t); }, [fichier]);
  const doc = joint || (loaded.fichier === fichier ? loaded.doc : null); // null = chargement, false = introuvable

  useEffect(() => {
    if (joint) return undefined;
    let vivant = true;
    fetch(fichier)
      .then((r) => (r.ok && !r.headers.get('content-type')?.includes('text/html') ? r.text() : Promise.reject()))
      .then((text) => vivant && setLoaded({ fichier, doc: parseFrontmatter(text) }))
      .catch(() => vivant && setLoaded({ fichier, doc: false }));
    return () => { vivant = false; };
  }, [fichier, joint]);

  if (doc === false) return <NotFound />;
  if (!doc) return <Container className="py-24 text-ink-soft">{t.chargement}</Container>;

  const { meta, body } = doc;
  const card = index?.find((p) => p.slug === slug);
  const year = meta.date ? meta.date.slice(0, 4) : card?.year;

  return (
    <Container>
      <title>{titre(card?.title || meta.title)}</title>
      <div className="pt-8">
        <Link to={chemin(langue, '/portfolio')} className="text-sm text-ink-soft hover:text-ink">← Portfolio</Link>
      </div>

      <header className="py-10 sm:py-14">
        <h1 className="max-w-4xl font-primary text-[clamp(2.2rem,6vw,4.25rem)] font-semibold leading-[1.02] tracking-[-0.025em] text-ink text-balance">
          {card?.title || meta.title}
        </h1>
        {card?.description && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">{card.description}</p>}
      </header>

      <dl className="rule-strong grid grid-cols-1 border-b border-rule pt-1 sm:grid-cols-4 sm:py-4">
        {meta.client && <Fact label={t.pour}>{meta.client}</Fact>}
        {meta.partenaire && <Fact label={t.avec}>{meta.partenaire}</Fact>}
        {meta.role && <Fact label={t.role}>{meta.role}</Fact>}
        {year && (
          <Fact label={t.annee}>
            {year}
            {meta.url && (
              <a href={meta.url} target="_blank" rel="noopener noreferrer" className="ml-3 inline-flex items-center gap-1 text-ink underline decoration-accent decoration-2 underline-offset-4">
                {/* Icône dessinée : le caractère ↗ s'affiche en emoji sur iPhone et iPad. */}
                {t.voirSite} <ArrowUpRight size={16} strokeWidth={2} className="text-accent" aria-hidden="true" />
              </a>
            )}
          </Fact>
        )}
      </dl>

      {card?.imageUrl && (
        <figure className="mt-8 border border-rule">
          <img src={card.imageUrl} alt="" className="max-h-[70vh] w-full object-cover" />
        </figure>
      )}

      <div className="mt-12 grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-8 lg:col-start-4">
          <Prose>{dropLeadingH1(body)}</Prose>
        </div>
      </div>

      <Ressources slug={slug} />
    </Container>
  );
};

export default ProjectDetail;
