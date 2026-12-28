# Hammer & Marteau — design system

Hammer & Marteau est un studio indépendant. Il conçoit et fabrique des jeux et des applications numériques.

Ce design system est la référence de la marque et du site hammer-marteau.com : directives, charte graphique et tokens. Il sert aussi aux supports créés dans Claude (diaporamas, posts, réseaux sociaux). Les apps (CC Sudoku, Saynètes) portent le style de leur produit, avec leur propre design system, sous couvert de la marque : Hammer & Marteau y est crédité discrètement. Une copie `charte.md` vit dans le dépôt du site ; en cas d'écart, ce design system fait foi.

Version du 28 décembre 2026.

## Directives de marque

### Note d'intention

> Hammer & Marteau ? Oui, ça peut paraître étrange. En fait, c'est la même chose mais c'est totalement différent. Dans ce que j'entreprends, ma ligne de conduite est particulière : j'essaye de concilier la logique numérique et l'illogisme romantique.
>
> — Gilles Retière

À utiliser sur la page « À propos » et dans les articles. Le positionnement, lui, reste factuel.

**« Romantique »** s'entend au sens du CNRTL : ce qui produit une impression vive sur la sensibilité, ce qui éveille l'imagination, le rêve. Pas un registre doux ou pastel.

### Le signe

Le logo se lit de trois façons : une croix ; un H et un M collés, dont les bords gauche et droit sont coupés à la verticale ; un marteau stylisé, en penchant la tête vers la droite.

### Valeurs

- **Artisanat, précision.** Le travail est fait main, ajusté, fini.
- **Double culture.** Code et écriture, français et anglais, logique numérique et illogisme romantique.
- **Sobriété.** Peu d'effets : papier, encre, filets, une seule couleur d'action.

### Ton de voix

Sobre et précis. Vouvoiement en français, « you » en anglais.

- À faire : phrases courtes, faits, mots concrets, verbe d'abord dans les boutons (« Télécharger »).
- À éviter : jargon marketing (« innovant », « solution », « seamless »), superlatifs, points d'exclamation, anglicismes quand le français suffit.
- **Vouvoiement exigé partout, pages produits comprises.** Seule exception : un produit qui a son propre design system et qui tutoie, comme CC Sudoku, quand c'est lui qui parle (décidé le 27/12).
- Exemples, voix du studio : « CC Sudoku est un sudoku sans publicité. Chaque grille a une seule solution. Vous jouez au calme. » — « CC Sudoku is a sudoku with no ads. Every grid has one solution. You play in peace. »

### Nommage

- Forme officielle : « Hammer & Marteau », avec l'esperluette, jamais traduite.
- Pas d'abréviation publique : « H&M » renvoie à l'enseigne de mode. Usage interne seulement.
- Identifiants (domaine, comptes) : `hammer-marteau`.

### Signature

**Signature du studio** (officielle depuis le 16 décembre 2026) : « Expression numérique », sans point final. Double sens : l'expression numérique des mathématiques, et le fait de s'exprimer par le numérique. Elle n'explique pas l'activité : l'accompagner du positionnement ou de la bio. Version anglaise à définir.

**Mention sur les produits :**

| Contexte | Français | Anglais |
| --- | --- | --- |
| Jeu | un jeu Hammer & Marteau | a Hammer & Marteau game |
| Application | une application Hammer & Marteau | a Hammer & Marteau app |
| Article, texte, morceau | une publication Hammer & Marteau | published by Hammer & Marteau |

Emplacements : écran « À propos » ou crédits, pied de page, description des stores, dernière diapositive. Jamais sur l'écran principal d'un produit. Saynètes : la signature porte sur la plateforme, pas sur les contenus des partenaires.

### Langues

Le site est en français et en anglais, sauf le blog, en français. Prévoir un sélecteur de langue « FR / EN » dans l'en-tête.

## Logo

Fichiers : groupe d'assets **Logos**.

- **Monochrome seulement.** Encre (`ink`) sur fond clair, papier (`paper`) ou évidé sur fond sombre. Jamais l'accent vermillon, jamais blanc sur rouge (trop proche du drapeau suisse).
- **Géométrie.** Grille de 6 × 6 ; le trait vaut une unité, appelée **e**. La diagonale est affinée à 0,92 e (correction optique).
- **Versions.** Signe seul ; signe + nom à l'horizontale (signe 24 px, nom en `brand-name`, esperluette en graisse 400 et de la même encre, écart 2 e = 8 px). Voir le composant SiteHeader.
- **Nom insécable.** « Hammer & Marteau » tient toujours sur une ligne (espaces insécables). Si la largeur manque, on affiche le signe seul, jamais le nom coupé ; un lien garde alors le nom pour les lecteurs d'écran.
- **Zone de protection.** 1 e autour du signe (un sixième de sa largeur).
- **Taille minimale.** 16 px à l'écran (favicon compris), 8 mm en impression.
- **Interdits.** Déformer, pivoter, tracer en contour, ajouter ombre ou dégradé, poser sur une photo sans aplat, changer de couleur, recomposer le bloc signe + nom, couper le nom sur plusieurs lignes, écrire « H&M ».

## Couleurs

Six gammes de 50 à 900, construites en OKLCH : à numéro égal, même clarté d'une gamme à l'autre. Les tokens de rôle (`paper`, `ink`, `accent`…) s'appuient sur ces gammes et ont une valeur pour chaque thème ; utilisez-les en priorité.

| Gamme | Rôle | Référence |
| --- | --- | --- |
| Vermillon (`vermillon-*`) | Primaire : boutons, soulignement des liens, focus, filet des citations | 600 |
| Bleu de Prusse (`prusse-*`) | Secondaire : étiquettes, encadrés, information | 600 |
| Pierre (`pierre-*`) | Neutre : papier (50), cartes (100), filets (200), encre (900) | 50 / 900 |
| Vert (`vert-*`) | Succès | 600 |
| Ocre jaune (`ocre-*`) | Avertissement | 600 |
| Carmin (`carmin-*`) | Erreur | 600 |

Le noir, le vermillon et le bleu de Prusse forment le trio des imprimeurs : texte noir, rubriques rouges, encre bleue.

Règles :

- Texte en couleur : pas 700 sur fond clair, 300 en sombre (`accent-text`, `success`…). Exception : le texte en bleu de Prusse prend les pas 800 et 200 (`secondary-text`). Sur le crème du blog, le bleu de Prusse 600 (4,2:1) sert aux icônes et aux titres de 24 px et plus, pas au texte courant. Boutons et accents : 600 (`accent`). Fonds : 50–100 (`*-soft`). Filets : 200.
- Un seul vermillon fort par vue : le bouton principal. Le reste en encre et en filets.
- **Liens :** texte à l'encre, souligné d'un filet vermillon de 2 px (`accent`). On ne colore pas le texte des liens : en sombre, le vermillon 300 tire vers le saumon (décidé le 13/12).
- **Interfaces (site, apps) : rôles fixes.** Le vermillon est la couleur d'action (boutons, soulignement des liens, focus) ; le bleu de Prusse, l'information. On ne les inverse jamais dans une interface.
- **Supports éditoriaux (diaporamas, posts, illustrations) : inversion permise.** Le vermillon ou le bleu de Prusse peut dominer ; une seule couleur dominante par composition. Texte blanc lisible sur l'une (5,2:1) comme sur l'autre (4,9:1) ; en papier `#FAFAF8`, 5,0:1 et 4,6:1.
- **Images sur fond sombre, hors site : vermillon 500** (`#E2563D`) sur l'encre `#1C1C1C` (4,6:1) ; le 400 tire vers le saumon. Dans le site en thème sombre, `accent` reste le vermillon 400.
- **Le vermillon et le bleu de Prusse ne se touchent jamais.** Ils ont presque la même luminosité (contraste 1,08:1) : posés l'un sur l'autre, leur bord vibre. Toujours les séparer par du papier ou de l'encre. Sur un fond bleu de Prusse, la touche se fait en papier ou en encre ; sur un fond vermillon, de même.
- Le carmin reste proche du vermillon : une erreur porte toujours une icône et un message, jamais la couleur seule.
- Le fond des tableaux d'articles est `paper-2` (fin du bleu hérité de l'ancien site).
- **Thème « lecture » (blog).** Le blog prend un ton plus chaud : papier crème (243, 238, 230), encre brune, gris chauds (thème `lecture` des tokens, qui ne change que `paper`, `paper-2`, `ink`, `ink-soft`, `rule`, `rule-strong`). Vermillon et bleu de Prusse restent. Le texte y est majoritairement en Source Serif 4. En sombre, le blog suit le thème sombre commun.
- Dans les échanges, on nomme les couleurs (« vermillon », « bleu de Prusse ») ; les codes servent au code.

## Typographie

| Usage | Site | Supports hors site (diaporamas, posts, réseaux) | Apps |
| --- | --- | --- | --- |
| Titres, interface, texte | Articulat CF (Adobe Fonts) | Hanken Grotesk (`--font-sans`) | Propres à chaque app |
| Articles, textes longs | Source Serif 4 | Source Serif 4 (`--font-serif`) | Propres à chaque app |

- Articulat CF est couverte par l'abonnement Adobe, pour le site seulement (kit Adobe Fonts ; ni auto-hébergement, ni intégration dans une app). Achat des licences envisagé plus tard.
- Source Serif 4 remplace Artifex CF sur le site. Licence libre (OFL) : héberger les fichiers sur le serveur du site plutôt que passer par Google Fonts, pour ne pas ajouter de service extérieur aux mentions légales.
- Hanken Grotesk et Source Serif 4 se chargent depuis Google Fonts dans les supports créés dans Claude : `https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;600;700;800;900&family=Source+Serif+4:ital,wght@0,400;0,600;1,400&display=swap`.
- Tous les titres en graisse 600, intertitres compris, sans capitales. Échelle alignée sur le site le 13/12 : display 60/60 (−0,03 em), h1 51/51 (−0,025 em ; titre d'article 42,5/44,6), h2 24/32, corps 16/24, article 18/32.
- Images titrées, seule exception à la graisse 600 : Hanken Grotesk, rubrique en 400 (capitales, interlettrage +30 millièmes), titre en 800 (interlettrage −34 millièmes). Réglage du 26 décembre ; mesures complètes dans `claude/demande-illustration.md` (projet Direction HM).
- Serif des articles : Source Serif 4 en 400, confirmée le 13/12 après essais (300, 350 variable, Lora, EB Garamond). Jugée un peu lourde ; aucune alternative n'a convaincu.
- Nom du logo : Hanken Grotesk (supports Claude) ou Articulat CF (site), graisse 600, esperluette en 400. Typographie provisoire, à revoir.
- Arabe : non couvert. À traiter avec Saynètes.

## Mise en page

- **Grille et filets.** Papier, encre, filets fins (`rule`, `border-thin`) entre les éléments, filets forts (`rule-strong`, `border-strong`) entre les sections. Pas d'ombres, pas de dégradés.
- **Angles.** Carrés par défaut (`radius-none`) ; 2 px pour les étiquettes, 4 px pour les boutons et les champs.
- **Espacements.** Pas de 4 px (`space-1` à `space-16`). Cartes : `space-4` ; entre sections : `space-12`.
- **Thème.** Le site suit le réglage clair ou sombre de l'appareil.
- **Diaporamas et documents.** Fond `paper`, titres en Hanken Grotesk, texte long en Source Serif 4, une seule touche de vermillon par page, signature sur la dernière page.

## Pages produits du site

Les pages vitrines des apps servies par le site (par exemple hammer-marteau.com/cc-sudoku/, puis Saynètes) suivent la charte du site, pas celle de l'app.

- **Interface de la page** : charte du site. En-tête, navigation, liens, boutons, filets, titres et fonds en vermillon, bleu de Prusse et pierre.
- **Contenu montré** : captures d'écran, icône et visuels de l'app restent tels quels, avec leurs couleurs. On ne les recolore pas.
- **Ton** : vouvoiement, sauf si le design system du produit prévoit le tutoiement (CC Sudoku). **Corps** : 17 px, interligne 1,6. **Intertitres** : sans filet, 56 px au-dessus ; un seul filet fort, sous l'en-tête de l'app.
- **Motif « Réponse »** (FAQ, assistance) : réponse en Source Serif 4, 18 px, filet gauche de 2 px en couleur `rule`, pour le ton d'une réponse humaine. Réservé aux pages d'aide.
- **Limite** : aucun aplat ni fond aux couleurs de l'app dans la page ; la couleur de l'app ne sort pas de ses images. Les couleurs des apps ne sont pas figées et peuvent changer sans toucher au site.

## Illustration de la page d'accueil

- Image actuelle (28 décembre 2026) : le coucou de CC Sudoku, illustration du studio réalisée avec l'aide de l'IA, à fond transparent, montrée entière à toutes les largeurs. À renouveler régulièrement, selon les nouveautés des produits.
- Deux cadrages : en paysage (desktop, tablette), carrée, moitié droite de la page ; en portrait (mobile), toute la largeur de la moitié basse, donc plus large que haute (environ 4:3).
- Chaque illustration se conçoit en carré, sujet dans une zone centrale, pour supporter les deux cadrages (`object-fit: cover` et point focal).
- Un traitement commun (par exemple une bichromie aux couleurs de la palette, une trame) rend chaque nouvelle image reconnaissable comme Hammer & Marteau. À définir.

## Accessibilité

- Texte courant : au moins 4,5:1 ; grands titres (24 px et plus) : 3:1. Chaque token de couleur indique son contraste.
- Focus clavier visible : contour 2 px `focus`, décalé de 2 px.
- Cibles tactiles : 44 px minimum dans les applications.
- Une couleur ne porte jamais seule une information.

## Composants

Composants React de base (namespace `HM`) : `Button`, `Tag`, `Callout`, `Card`, `SiteHeader`. Ils n'utilisent que les tokens ci-dessus. Le site, en React et Tailwind, peut les reprendre tels quels ou les recréer. Pour le blog, poser `data-theme="lecture"` sur la zone des articles.

## Correspondance Tailwind (site)

Le site expose déjà ses variables CSS à Tailwind. Correspondance :

| Variable du site | Token |
| --- | --- |
| `--paper` | `paper` |
| `--paper-2` | `paper-2` |
| `--ink` | `ink` |
| `--ink-soft` | `ink-soft` |
| `--rule` | `rule` |
| `--rule-strong` | `rule-strong` |
| `--accent` | `accent` (vermillon : remplace l'orange `#D9480F` / `#FF7A45`) |

À ajouter : `secondary`, `secondary-soft`, `secondary-text`, les états, et les gammes complètes sous `theme.extend.colors` (`vermillon`, `prusse`, `pierre`, `vert`, `ocre`, `carmin`, pas 50 à 900).

## Points ouverts

- Revoir la typographie du nom accolé au signe (jugée provisoire).
- Variante du signe pour 16 px (creux plus marqué), si le favicon le demande.
- Définir le traitement commun des illustrations d'accueil.
- Apps : chacune son design system, avec la signature Hammer & Marteau.
