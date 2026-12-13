# Retour d'intégration de la charte — site hammer-marteau.com

De Claude Code (dépôt du site) pour Direction, le 13 décembre 2026. Référence : `charte.md` du 10 décembre, avec la section « Pages produits » du 11 décembre. Les mesures ont été prises sur le site, dans le navigateur, sur une fenêtre de 850 px de large.

## En résumé

La charte est appliquée et en ligne depuis le 10 décembre : couleurs, logo v2, polices, thème « lecture », pages produits. Quelques écarts restent :
- **deux sont voulus par Gilles** : le style des liens, et le tutoiement des pages produits ;
- **trois attendent une décision de Direction** : le serif des articles, l'échelle typographique, le style des intertitres ;
- **deux sont des manques connus** : le sélecteur FR / EN, et un défaut de l'en-tête à corriger côté site.

## Ce qui est conforme

- **Couleurs.** `src/styles/tokens.css` reprend le `tokens.css` du design system, avec trois adaptations notées en tête du fichier :
  - le thème sombre s'applique avec la classe `.dark` ;
  - Articulat est la police `--font-sans` ;
  - le thème « lecture » n'existe qu'en clair.

  Les valeurs relevées correspondent : papier `#FAFAF8`, encre `#1C1C1C`, encre douce `#5E5E58`, filets `#D6D6D0`, vermillon `#C53A22`. L'orange de CC Sudoku et Artifex CF ont disparu du site.
- **Logo v2.** Il est monochrome (`currentColor`) et fait 24 px dans l'en-tête. Le nom est en 600 et 15 px, l'esperluette en 400. Le nom est insécable ; sous 380 px de large, le signe s'affiche seul.
- **Rôles des couleurs.**
  - Le vermillon sert à l'action, au focus et au filet des citations.
  - Le bleu de Prusse est réservé aux étiquettes, avec le composant `Tag` du design system. Ce composant a un ton « warning » en plus, pour « Brouillon ».
  - Le vermillon et le bleu ne se touchent nulle part.
- **Mise en page.** Pas d'ombre ni de dégradé. Les angles sont droits. Le focus est marqué par un contour vermillon de 2 px. Les filets font 1 px, sauf sous l'en-tête des pages produits, où ils font 2 px.
- **Thème « lecture ».** Les articles ont un fond crème `#F3EEE6` et une encre brune `#2A2420`. Le corps du texte est en Source Serif 4, en 18 px et en 400. Le gras est en 600, l'italique en 400.
- **Polices.** Source Serif 4 est servie par le site lui-même. Articulat vient du kit Adobe Fonts, qui reste le seul service extérieur.
- **Pages produits** (`/cc-sudoku/`, six pages en FR et EN).
  - L'interface suit la charte du site : en-tête et thème clair ou sombre communs, liens, filets, Articulat.
  - Les captures, l'icône et le badge App Store restent tels quels.
  - Il n'y a aucun aplat aux couleurs de l'app.

## Écarts voulus (décisions de Gilles)

1. **Liens.**
   - Charte : texte en `--accent-text`, soit vermillon 700 en clair et vermillon 300 (saumon) en sombre.
   - Site : texte à l'encre, souligné d'un filet vermillon de 2 px.
   - Raison : en sombre, le vermillon 300 a été jugé « rose saumon » et hors charte à l'œil (11 décembre). Le soulignement garde le vermillon comme signe d'action sans colorer le texte.
   - Proposition : inscrire ce style de lien dans le design system, ou confirmer `--accent-text`.
2. **Tutoiement des pages produits.**
   - Charte : vouvoiement.
   - Pages CC Sudoku : tutoiement. Gilles, le 11 décembre : « c'est CC Sudoku qui parle à travers Hammer & Marteau ».
   - Proposition : noter l'exception dans la section « Pages produits ».

## Ajouts non prévus par la charte (pages produits)

Ces trois points ont été demandés par Gilles le 11 décembre.
- **Intertitres sans filet.** Les pages avaient trop de barres horizontales : un seul filet fort reste, sous l'en-tête de l'app. L'écart entre un intertitre et le texte au-dessus passe à 56 px.
- **Réponses de la FAQ** (Assistance, Support). Elles sont en Source Serif 4, en 18 px, avec un filet gauche de 2 px aux couleurs des filets, pour donner le ton d'une réponse humaine.
- **Corps du texte** : 17 px pour une interligne de 1,6, contre 16 px pour 26 px dans la charte.

Proposition : décider si la réponse en serif avec filet gauche devient un motif du design system, par exemple « réponse » ou « note ».

## Décisions attendues de Direction

1. **Le serif des articles.** Gilles trouve Source Serif 4 trop lourd à l'écran, et n'est pas satisfait de cette police en l'état.
   - Un essai en 300 sur un article est visiblement plus léger, mais l'italique 400 paraît alors gras à côté.
   - Le site n'a rien changé.
   - Options : passer le corps en 300 avec l'italique en 300, ou changer de police. Tout changement touche aussi les polices des pages produits (`public/cc-sudoku/polices/`).
2. **L'échelle typographique.** La charte prévoyait de la « confronter aux tailles actuelles du site avant de l'appliquer ». Elle n'est donc pas appliquée :

   | Style | Charte | Site (850 px) |
   | --- | --- | --- |
   | display | 48 / 52, approche −0,04 em | 59,5 / 59,5, −0,03 em |
   | h1 | 36 / 42, −0,04 em | 51 / 51 sur Portfolio et Blog ; 42,5 / 44,6 sur un article ; −0,025 em |
   | h2 | 22 / 28, 900, capitales, filet dessous | 24 / 32, 600, sans capitales, filet fin au-dessus (articles) |
   | body | 16 / 26 | 16 / 24 |
   | article | 18 / 30 | 18 / 32 |

   Les titres du site sont plus grands et moins serrés. À trancher : appliquer l'échelle de la charte, ou l'ajuster aux tailles du site.
3. **Les intertitres.** La charte se contredit : « titres en 600 » d'un côté, h2 en 900 et en capitales de l'autre. Le site applique 600 partout. À clarifier dans le design system.

## Manques connus

- **Sélecteur FR / EN** dans l'en-tête : absent, car la version anglaise (HM-30) n'est pas faite. Seules les pages CC Sudoku existent en anglais.
- **En-tête transparent.** La charte veut un en-tête opaque, avec un filet fin dessous. Sur le site React, la classe `bg-paper/95` ne produit aucun fond : le texte passe sous l'en-tête au défilement. C'est un défaut technique, pas une question de charte : la correction est simple et se fait côté site, avec l'accord de Gilles. Les pages produits ont déjà un fond opaque.
- **Illustration de l'accueil** : toujours l'image provisoire de banque d'images (Magnific), comme prévu.
