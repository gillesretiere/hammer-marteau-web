# Site hammer-marteau.com : identité visuelle en place

> **Remplacé par `charte.md`** (à la racine du dépôt), appliquée au site le 10 décembre 2026.
> Ce relevé décrit l'état d'avant : orange de CC Sudoku, Artifex CF, logo v1. Il est gardé pour mémoire.

État au 9 décembre 2026, relevé dans le code du site (branche `refonte/lot-c`, en ligne).
Il n'existe pas de `charte.md` pour le site : les choix sont dans le code et dans les cartes Notion (HM-4, HM-5, HM-15, HM-20).

## Principe

Style « grille et filets », repris de CC Sudoku : papier, encre, filets fins entre les éléments, filets forts entre les sections, un seul accent orange.

## Couleurs

Source : `src/index.css` (variables CSS), exposées à Tailwind dans `tailwind.config.js`.

| Rôle | Variable | Thème clair | Thème sombre |
|---|---|---|---|
| Fond (papier) | `--paper` | `#FAFAF8` | `#16181C` |
| Fond secondaire (cartes, surfaces) | `--paper-2` | `#F1F1EC` | `#1F2227` |
| Texte (encre) | `--ink` | `#1C1C1C` | `#E8E8E3` |
| Texte secondaire | `--ink-soft` | `#5E5E58` | `#9A9FA8` |
| Filet fin | `--rule` | `#D6D6D0` | `#33373E` |
| Filet fort (1 à 2 px) | `--rule-strong` | `#1C1C1C` | `#E8E8E3` |
| Accent | `--accent` | `#D9480F` | `#FF7A45` |

- **Accent :** le même orange que les chiffres du joueur dans l'app CC Sudoku (HM-4, confirmé le 24 novembre). En thème sombre, il est éclairci pour rester lisible.
- **Contraste de l'accent :** 4,1:1 sur le fond clair, 6,9:1 sur le fond sombre. En clair, il passe pour les titres et les éléments d'interface, pas pour du texte courant (le seuil WCAG AA est 4,5:1).
- **Usages de l'accent :** liens et boutons, focus clavier (contour de 2 px), filet des citations.
- **Thème :** le site suit le réglage clair ou sombre de l'appareil (HM-8).
- **Reste à nettoyer :** les tableaux des articles ont un fond `rgba(70,143,175,.08)`, un bleu hérité de l'ancien site, hors palette.

## Typographies

Source : `src/index.css`. Polices servies par Adobe Fonts (kit `wpk6mjn`, réduit à ces deux familles, HM-5).

| Usage | Police | Graisses employées |
|---|---|---|
| Titres et interface | Articulat CF (sans serif) | 400, 600, 700, 900 |
| Texte courant | Articulat CF | 400 |
| Corps des articles du blog | Artifex CF (serif, même fonderie Connary Fagen) | 400 |

- **Polices de secours :** `sans-serif` pour Articulat, `Georgia, serif` pour Artifex.
- **Licence :** Adobe Fonts interdit d'héberger les fichiers soi-même. Pour les héberger, il faudrait acheter la licence chez Connary Fagen (HM-15).
- **Titres des articles :** les intertitres de niveau 2 sont en capitales, graisse 900, approche -0,02 em, soulignés d'un filet fin.
- **Arabe :** les titres arabes des livrets utilisent la police arabe du système.

## Logo

- **Dessin :** un seul tracé géométrique, en aplat, sans couleur propre. Il prend la couleur du texte : encre en thème clair, papier en thème sombre.
- **Fichier d'origine :** `docs/logo-hammer-marteau-bw.svg`, dans le dépôt de CC Sudoku (`sudoku_flutter`).
- **Dans le site :** `src/site/Logo.jsx`, le même tracé, avec le cadre resserré sur le dessin.
- **Favicon :** `public/favicon.svg`, le même tracé, `#1C1C1C` en clair et `#FAFAF8` en sombre.
- **Avec le nom :** dans l'en-tête, le logo fait 24 px, suivi de « Hammer & Marteau » en Articulat CF, graisse 600, 15 px. L'esperluette est en graisse normale et en texte secondaire.
- **Ce qui manque :** une version couleur, une zone de protection, une taille minimale et les interdits d'usage ne sont définis nulle part.

## Image

- **Hero de l'accueil :** image Magnific (gratuite), créditée dans les mentions légales. À remplacer le jour où une image propre à Hammer & Marteau existe.

## À savoir pour la charte transverse

- Le dépôt de CC Sudoku contient aussi un dossier `docs/design/` (nuancier, planche, système, lisibilité). C'est sans doute de là que viennent l'orange et le style grille. Il vaut la peine de le comparer à ce relevé.
- Le site ne fait appel à aucun autre service externe qu'Adobe Fonts. Une charte qui ajouterait une police d'un autre fournisseur devrait mettre à jour les mentions légales.
