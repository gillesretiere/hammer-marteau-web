# Charte — Hammer & Marteau (site)

Copie de travail pour le dépôt. **Référence : le Design System « Hammer & Marteau » dans Claude** (https://claude.ai/artifact/Hfh6h5DKXFPuadPiCQALTE). En cas d'écart, le Design System fait foi, sauf pour le motif (suspendu), qui n'existe qu'ici. Les bannières des réseaux sociaux sont hors charte (décision du 27 décembre 2026). Pour consulter et copier les couleurs, les polices et les tailles : le nuancier (https://claude.ai/artifact/UBDHVbiT5LbvemfJ6dZ6xW). Version du 28 décembre 2026. Ce fichier concerne le site ; les apps ont leur propre charte.

## Marque

- Positionnement : « Hammer & Marteau est un studio indépendant. Il conçoit et fabrique des jeux et des applications numériques. »
- Valeurs : artisanat et précision ; double culture ; sobriété.
- « Logique numérique et illogisme romantique » : romantique au sens de ce qui produit une impression vive sur la sensibilité, éveille l'imagination, le rêve (CNRTL). Pas un registre doux.
- Ton : sobre et précis, vouvoiement (FR), « you » (EN). Pas de jargon marketing, pas de superlatifs, pas de points d'exclamation. Le vouvoiement est la règle partout, pages produits comprises. Seule exception : un produit qui a son propre design system et qui tutoie, comme CC Sudoku, quand c'est lui qui parle (27 décembre 2026). Blog et réseaux : sobre mais incarné (voir `claude/ligne-editoriale.md`, projet Direction HM).
- Nom : « Hammer & Marteau », jamais « H&M » en public.
- Signature du studio (officielle, 16 décembre 2026) : « Expression numérique », sans point final. Double sens : l'expression numérique des mathématiques, et le fait de s'exprimer par le numérique. Elle n'explique pas l'activité : l'accompagner du positionnement ou de la bio. Version anglaise à définir.
- Mention sur les produits : « un jeu / une application / une publication Hammer & Marteau » ; « a Hammer & Marteau game / app » ; « published by Hammer & Marteau ».
- Langues : tout le site en FR et EN, sauf le blog (FR). Sélecteur « FR / EN » dans l'en-tête.

## Logo (v2)

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 6 6"><polygon fill="currentColor" points="2.5 0 2.5 2.5 0 2.5 0 3.5 2.5 3.5 2.5 6 3.5 6 3.5 0.8226 4.9534 3.5 6 3.5 4.1 0"/></svg>
```

- Remplace le tracé de `src/site/Logo.jsx` et de `public/favicon.svg`.
- Monochrome : `currentColor` (encre en clair, papier en sombre). Jamais l'accent.
- Nom insécable : « Hammer & Marteau » tient sur une ligne (`white-space: nowrap`, espaces insécables). Si la largeur manque, signe seul, jamais le nom coupé ; le lien garde `aria-label="Hammer & Marteau"`. Interdit : couper le nom sur plusieurs lignes.
- Zone de protection : 1/6 de la largeur du signe. Taille minimale : 16 px. En-tête : signe 24 px, écart 8 px, nom en 600 / 15 px, esperluette en 400, de la même encre (typographie du nom provisoire, à revoir).

## Motif (supports hors site)

**Suspendu le 22 décembre 2026 : ne pas utiliser.** Gardé pour mémoire.

- Version retenue le 17 décembre 2026 : deux quarts du logo, celui du H (en haut à gauche) et celui du M (en haut à droite), à parts égales, répétés dans une grille et tournés dans tous les sens : « c'est la même chose mais c'est totalement différent ».
- Tracés (repère de 3,5 × 3,5) : quart du H `0,0 1,0 1,2.5 3.5,2.5 3.5,3.5 0,3.5` ; quart du M `0,0 1.6,0 3.5,3.5 2.4534,3.5 1,.8226 1,3.5 0,3.5`. Le quart du M peut aussi être retourné en miroir.
- Chaque fragment occupe 80 % de sa case. Deux cases voisines ne sont jamais identiques, et jamais plus de deux fois la même lettre à la suite.
- Un seul fragment, un quart du M, en vermillon par image, les autres à l'encre (fond clair) ou au papier (fond sombre). Vermillon : `#C53A22` sur papier, `#E2563D` sur encre `#1C1C1C` (le vermillon 400 tire vers le saumon).
- Le motif ne remplace pas le logo, qui reste entier et monochrome.
- Premier usage : couvertures Facebook (1702 × 630) et LinkedIn (4200 × 700), avec la signature en Hanken Grotesk 600.

## Variables CSS (`src/index.css`)

| Variable | Clair | Sombre | Rôle |
| --- | --- | --- | --- |
| `--paper` | `#FAFAF8` | `#16181C` | Fond de page (papier). Sombre : #16181C, comme le site. |
| `--paper-2` | `#F1F1EC` | `#1F2227` | Fond secondaire : cartes, surfaces, fond des tableaux (remplace le bleu hérité). |
| `--ink` | `#1C1C1C` | `#E8E8E3` | Texte courant (encre). 16,3:1 sur paper en clair, 14,5:1 en sombre. |
| `--ink-soft` | `#5E5E58` | `#9A9FA8` | Texte secondaire, légendes. 6,2:1 sur paper en clair, 6,7:1 en sombre. |
| `--rule` | `#D6D6D0` | `#33373E` | Filet fin entre les éléments (1 px). Décoratif, jamais seul porteur d’information. |
| `--rule-strong` | `#1C1C1C` | `#E8E8E3` | Filet fort entre les sections (2 px), sous l’en-tête. |
| `--accent` | `#C53A22` | `#F97961` | Vermillon d’action : boutons principaux, focus, filet des citations. 5,0:1 sur paper en clair, 6,7:1 en sombre. |
| `--accent-text` | `#A22812` | `#FFA795` | Texte en vermillon hors liens (rubriques, petites mentions). 7,1:1 en clair, 9,5:1 en sombre. |
| `--on-accent` | `#FFFFFF` | `#16181C` | Texte sur un fond accent. Blanc sur vermillon 600 : 5,2:1 ; encre sombre sur vermillon 400 : 6,7:1. |
| `--accent-soft` | `#FEF4F2` | `#5B1105` | Fond teinté vermillon (mise en avant discrète). Texte dessus : accent-text en clair, vermillon-200 en sombre. |
| `--secondary` | `#3D73B6` | `#9CC4F7` | Bleu de Prusse : étiquettes, encadrés d’information, icônes secondaires. Sur le crème du blog : 4,2:1, donc icônes et titres de 24 px et plus, pas de texte courant. |
| `--secondary-text` | `#204674` | `#C3DDFF` | Texte sur secondary-soft. 8,2:1 en clair, 9,5:1 en sombre. |
| `--secondary-soft` | `#E2EEFF` | `#143154` | Fond des étiquettes et des encadrés d’information. |
| `--success` | `#226B38` | `#9AD1A4` | Texte et icône de succès. |
| `--success-soft` | `#F0FAF2` | `#0E3A1C` | Fond d’un message de succès. |
| `--warning` | `#7B5100` | `#E4B97D` | Texte et icône d’avertissement. |
| `--warning-soft` | `#FDF6EC` | `#432B01` | Fond d’un avertissement. |
| `--danger` | `#9E283E` | `#FEA4AB` | Texte et icône d’erreur. Jamais la couleur seule. |
| `--danger-soft` | `#FEF4F4` | `#59121F` | Fond d’un message d’erreur. |
| `--focus` | `#C53A22` | `#F97961` | Contour de focus clavier, 2 px, décalé de 2 px. |

**Changements par rapport au code actuel :** `--accent` passe de `#D9480F` / `#FF7A45` à `#C53A22` / `#F97961` (vermillon) ; ajout de `--accent-text`, `--on-accent`, `--accent-soft`, `--secondary*`, des états et de `--focus` ; le fond des tableaux d'articles `rgba(70,143,175,.08)` devient `var(--paper-2)`.

## Gammes (Tailwind `theme.extend.colors`)

```js
colors: {
  vermillon: { 50: '#FEF4F2', 100: '#FEE7E2', 200: '#FECEC3', 300: '#FFA795', 400: '#F97961', 500: '#E2563D', 600: '#C53A22', 700: '#A22812', 800: '#7D1C0B', 900: '#5B1105' },
  prusse: { 50: '#F2F7FE', 100: '#E2EEFF', 200: '#C3DDFF', 300: '#9CC4F7', 400: '#75A7E7', 500: '#568DD2', 600: '#3D73B6', 700: '#2C5C96', 800: '#204674', 900: '#143154' },
  pierre: { 50: '#FAFAF8', 100: '#F1F1EC', 200: '#D6D6D0', 300: '#BEBEBA', 400: '#999993', 500: '#8A8A83', 600: '#5E5E58', 700: '#484844', 800: '#2E2E2C', 900: '#1C1C1C' },
  vert: { 50: '#F0FAF2', 100: '#DFF3E2', 200: '#C2E5C8', 300: '#9AD1A4', 400: '#71B880', 500: '#4E9F63', 600: '#33854A', 700: '#226B38', 800: '#18522A', 900: '#0E3A1C' },
  ocre: { 50: '#FDF6EC', 100: '#FAEAD5', 200: '#F2D6B0', 300: '#E4B97D', 400: '#CF9948', 500: '#B87D10', 600: '#986600', 700: '#7B5100', 800: '#5E3E01', 900: '#432B01' },
  carmin: { 50: '#FEF4F4', 100: '#FEE6E7', 200: '#FECCCF', 300: '#FEA4AB', 400: '#F57885', 500: '#DE5669', 600: '#C03A51', 700: '#9E283E', 800: '#7A1D2E', 900: '#59121F' },
}
```

Règles : texte en couleur au pas 700 (clair) ou 300 (sombre), sauf le texte en bleu de Prusse, au pas 800 (clair) ou 200 (sombre) ; boutons et accents au 600 ; fonds 50–100 ; filets 200. Un seul bouton vermillon par vue. Une erreur (carmin) porte toujours une icône et un message. **Liens : texte à l'encre, souligné d'un filet vermillon de 2 px (`--accent`)** ; on ne colore pas le texte des liens (le vermillon 300 tire vers le saumon en sombre). Dans le site, les rôles sont fixes : vermillon = action, bleu de Prusse = information ; jamais d'inversion. Le vermillon et le bleu de Prusse ne se touchent jamais (même luminosité, le bord vibre) : toujours séparés par du papier ou de l'encre.

### Hors site (images, posts, diaporamas)

- Le vermillon ou le bleu de Prusse peut dominer ; une seule couleur dominante par composition. Ils ne se touchent toujours pas.
- Sur fond sombre (encre `#1C1C1C`), le vermillon est le 500, `#E2563D` (4,6:1) ; le 400 tire vers le saumon. Dans le site en thème sombre, `--accent` reste le 400.

### Thème « lecture » (blog)

Sur la zone des articles (`[data-theme="lecture"]`), en thème clair seulement :

| Variable | Valeur | Contraste |
| --- | --- | --- |
| `--paper` | `#F3EEE6` (243, 238, 230) | — |
| `--paper-2` | `#EAE4D9` | — |
| `--ink` | `#2A2420` | 13,3:1 |
| `--ink-soft` | `#665B51` | 5,7:1 |
| `--rule` | `#DDD3C3` | — |
| `--rule-strong` | `#2A2420` | — |

Vermillon et bleu de Prusse inchangés (vermillon 700 : 6,4:1 sur le crème). Texte des articles majoritairement en Source Serif 4. En thème sombre, le blog suit le thème sombre commun.


## Typographies

- Titres et interface : Articulat CF, via le kit Adobe Fonts (inchangé).
- Articles : **Source Serif 4 remplace Artifex CF.** Licence OFL : héberger les fichiers (woff2) sur le serveur du site plutôt que Google Fonts, pour ne pas ajouter de service extérieur aux mentions légales. Retirer Artifex CF du kit Adobe.
- Tous les titres en 600, intertitres compris, sans capitales.
- Serif des articles : Source Serif 4 en 400, confirmée le 13/12 (essais 300, 350, Lora et EB Garamond écartés).
- Supports hors site : Hanken Grotesk et Source Serif 4.
- Images titrées, seule exception à la graisse 600 : Hanken Grotesk, rubrique en 400 (interlettrage +30 millièmes), titre en 800 (−34 millièmes). Réglage du 26 décembre ; mesures complètes dans `claude/demande-illustration.md` (projet Direction HM).
- Échelle alignée sur les tailles du site le 13/12 : rien à changer côté site.

| Style | Taille / interligne | Graisse | Note |
| --- | --- | --- | --- |
| display (sans) | 60px / 60px, −0,03 em | 600 | Grand titre de page d’accueil. |
| h1 (sans) | 51px / 51px, −0,025 em | 600 | Titre de page (Portfolio, Blog). Titre d’article : 42,5 / 44,6 px. |
| h2 (sans) | 24px / 32px | 600 | Intertitre, sans capitales. Article : filet fin au-dessus. Page produit : sans filet, 56 px au-dessus. |
| h3 (sans) | 18px / 26px | 600 | Titre de carte, de bloc. |
| body (sans) | 16px / 24px | 400 | Texte courant de l’interface. Pages produits : 17 px, interligne 1,6. |
| small (sans) | 14px / 22px | 400 | Texte secondaire, signature, légendes. |
| label (sans) | 12px / 16px | 600 | Étiquettes, boutons compacts. |
| brand-name (sans) | 15px / 20px | 600 | Nom dans l’en-tête, après le signe de 24 px ; l’esperluette en 400, même encre. |
| article (serif) | 18px / 32px | 400 | Corps des articles du blog, textes longs. |
| quote (serif) | 20px / 32px | 400 | Citation, en italique, précédée du filet vermillon (accent). |

## Pages produits (CC Sudoku, Saynètes…)

Les pages vitrines des apps servies par le site (`/cc-sudoku/`, puis Saynètes) suivent la charte du site, pas celle de l'app.

- Interface de la page : charte du site (en-tête, navigation, liens, boutons, filets, titres, fonds). Plus d'orange dans l'interface.
- Captures d'écran, icône et visuels de l'app : tels quels, avec leurs couleurs, jamais recolorés.
- Ton : vouvoiement, sauf si le design system du produit prévoit le tutoiement (CC Sudoku). Corps : 17 px, interligne 1,6. Intertitres sans filet ; un seul filet fort, sous l'en-tête de l'app.
- Motif « Réponse » (FAQ, assistance) : Source Serif 4, 18 px, filet gauche de 2 px en `--rule`. Réservé aux pages d'aide.
- Aucun aplat ni fond aux couleurs de l'app dans la page. Les couleurs des apps peuvent changer sans toucher au site.

## Illustration de la page d'accueil

- Paysage (desktop, tablette) : carrée, moitié droite de la page.
- Portrait (mobile) : toute la largeur de la moitié basse, environ 4:3.
- Source unique carrée, sujet dans une zone centrale ; `object-fit: cover` avec point focal (ou `<picture>` avec deux recadrages).
- Image actuelle (28 décembre 2026) : le coucou de CC Sudoku, illustration du studio réalisée avec l'aide de l'IA. Carrée, à fond transparent pour les deux thèmes, montrée entière à toutes les largeurs. À renouveler régulièrement, selon les nouveautés des produits.

## Mise en page

- Grille et filets : filet fin 1 px `--rule` entre éléments, filet fort 2 px `--rule-strong` entre sections. Pas d'ombres ni de dégradés.
- Espacements par pas de 4 px : 4, 8, 12, 16, 24, 32, 48, 64.
- Angles : 0 par défaut ; 2 px étiquettes ; 4 px boutons et champs.
- Focus : contour 2 px `--focus`, décalé de 2 px.
- Contrastes : 4,5:1 minimum pour le texte, 3:1 pour les titres de 24 px et plus.
