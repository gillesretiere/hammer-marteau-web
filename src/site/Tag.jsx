// Étiquette, d'après le composant Tag du design system (docs/design-system/components/Tag/) :
// un ou deux mots qui qualifient un contenu, jamais cliquable.
// Par défaut en bleu de Prusse (information). neutral : fond paper-2. accent : réservé à « Nouveau ».
// warning (ajouté pour le site) : ocre, pour l'étiquette des brouillons.
const tons = {
  secondary: 'bg-secondary-soft text-secondary-text',
  neutral: 'bg-paper-2 text-ink',
  accent: 'bg-accent-soft text-accent-text',
  warning: 'bg-warning-soft text-warning',
};

const Tag = ({ tone = 'secondary', className = '', children }) => (
  <span className={`inline-block whitespace-nowrap rounded-sm px-2 py-0.5 text-xs font-semibold leading-4 tracking-[0.02em] ${tons[tone]} ${className}`}>
    {children}
  </span>
);

export default Tag;
