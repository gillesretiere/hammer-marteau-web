import Tag from './Tag';

// Étiquette des brouillons (HM-28), visible seulement avec `npm run dev` :
// en ligne, les brouillons n'existent pas. En ocre : c'est un avertissement (charte.md).
const Brouillon = ({ className = '' }) => (
  <Tag tone="warning" className={className}>Brouillon</Tag>
);

export default Brouillon;
