import { Link } from 'react-router-dom';
import Brouillon from './Brouillon';
import { estBrouillon } from './useIndex';
import dateTexte from './dateTexte';
import { useLangue } from './langue';
import textes from '../contenus/textes';

const Titre = ({ children, className = '' }) => (
  <h3 lang="fr" className={`font-primary font-semibold leading-snug tracking-tight text-ink group-hover:underline group-hover:decoration-accent group-hover:decoration-2 group-hover:underline-offset-4 ${className}`}>
    {children}
  </h3>
);

const Lire = () => <span className="text-sm text-ink">{textes[useLangue()].lire} <span className="text-accent">→</span></span>;

// Composition « cases » : même gouttière que les cases du portfolio (24 px), 3 au plus par rangée,
// un filet fin au-dessus de chaque article. Sans image : le blog se lit, le portfolio se regarde.
// Illustrations (HM-27) : montrées seulement si tous les articles en ont une, en 3/2 au-dessus du filet.
const Cases = ({ posts }) => {
  const langue = useLangue();
  const illustre = posts.length > 0 && posts.every((p) => p.cover);
  return (
  <div className={`grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 ${posts.length > 2 ? 'lg:grid-cols-3' : ''}`}>
    {posts.map((post) => (
      <Link key={post.id} to={`/blog/${post.id}`} className="group flex flex-col gap-3">
        {illustre && (
          <div className="mb-1 aspect-[3/2] overflow-hidden bg-paper-2">
            <img src={post.cover} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]" />
          </div>
        )}
        <div className="flex flex-1 flex-col gap-3 border-t border-rule pt-3">
        <span className="text-sm tabular-nums text-ink-soft">{dateTexte(post.date, langue)}{estBrouillon(post) && <Brouillon className="ml-3" />}</span>
        <Titre className="text-xl">{post.title}</Titre>
        <p lang="fr" className="text-[15px] leading-relaxed text-ink-soft line-clamp-3">{post.excerpt}</p>
        <span className="mt-auto pt-1"><Lire /></span>
        </div>
      </Link>
    ))}
  </div>
  );
};

// Composition « liste » : une ligne par article entre deux filets.
// Date (2 col.), titre (4), extrait (5), lien (1). Sur iPhone : date, titre, extrait empilés.
const Liste = ({ posts }) => {
  const langue = useLangue();
  return (
  <div className="border-t border-rule">
    {posts.map((post) => (
      <Link
        key={post.id}
        to={`/blog/${post.id}`}
        className="group grid grid-cols-1 gap-2 border-b border-rule py-5 lg:grid-cols-12 lg:gap-6"
      >
        <span className="pt-0.5 text-sm tabular-nums text-ink-soft lg:col-span-2">{dateTexte(post.date, langue)}{estBrouillon(post) && <Brouillon className="ml-3" />}</span>
        <Titre className="text-xl lg:col-span-4">{post.title}</Titre>
        <p lang="fr" className="text-[15px] leading-relaxed text-ink-soft line-clamp-2 lg:col-span-5">{post.excerpt}</p>
        <span className="hidden pt-0.5 text-right lg:col-span-1 lg:block"><Lire /></span>
      </Link>
    ))}
  </div>
  );
};

// Deux compositions au choix, réglées dans src/contenus/accueil.js (HM-22) :
//   'cases' : articles côte à côte, 3 au plus par rangée ;
//   'liste' : une ligne par article.
const PostList = ({ posts, composition = 'cases' }) =>
  composition === 'liste' ? <Liste posts={posts} /> : <Cases posts={posts} />;

export default PostList;
