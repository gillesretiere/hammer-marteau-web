import { Link, NavLink } from 'react-router-dom';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import Container from './Container';
import Logo from './Logo';

const links = [
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/blog', label: 'Blog' },
];

const SiteHeader = () => {
  const { isDark, toggleTheme } = useTheme();
  // Fond opaque : « paper » est une variable CSS, Tailwind ne sait pas lui ajouter d'opacité
  // (bg-paper/95 ne produisait aucun fond, et le texte passait sous l'en-tête au défilement).
  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-paper">
      {/* Clavier : premier arrêt de la touche Tab, invisible tant qu'on ne l'atteint pas. */}
      <a href="#contenu" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-paper focus:px-3 focus:py-1.5 focus:text-sm focus:text-ink">
        Aller au contenu
      </a>
      <Container className="flex h-14 items-center justify-between gap-4">
        {/* Signe 24 px, écart 8 px, nom en 600 / 15 px, esperluette en 400 de la même encre (charte.md).
            Le nom ne se coupe jamais : espaces insécables et nowrap. Sous 380 px de large, il ne tient pas
            à côté du menu : signe seul. Le lien garde le nom pour les lecteurs d'écran. */}
        <Link to="/" aria-label="Hammer & Marteau" className="flex h-11 shrink-0 items-center gap-2 font-primary text-[15px] font-semibold tracking-tight text-ink">
          <Logo className="h-6 w-6 shrink-0" />
          <span aria-hidden="true" className="hidden whitespace-nowrap min-[380px]:inline">Hammer{' '}<span className="font-normal">&amp;</span>{' '}Marteau</span>
        </Link>
        {/* Cibles de 44 px de haut (doigt), sans changer l'aspect. */}
        <nav className="flex items-center gap-3 sm:gap-5">
          {links.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex h-11 items-center px-1 text-[15px] transition-colors ${isActive ? 'text-ink underline decoration-accent decoration-2 underline-offset-[6px]' : 'text-ink-soft hover:text-ink'}`
              }
            >
              {label}
            </NavLink>
          ))}
          <button
            onClick={toggleTheme}
            className="-mr-3 flex h-11 w-11 items-center justify-center text-ink-soft hover:text-ink"
            aria-label={isDark ? 'Passer en thème clair' : 'Passer en thème sombre'}
          >
            {isDark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </nav>
      </Container>
    </header>
  );
};

export default SiteHeader;
