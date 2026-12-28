# Site hammer-marteau.com : consignes pour Claude

Ce fichier passe le relais entre sessions. Il résume comment Gilles travaille, ce qui est décidé et ce qui reste. Le README décrit le site lui-même (contenus, pages statiques, nginx).

## Avec Gilles

- On travaille en français, en le tutoyant. Le site lui-même vouvoie le lecteur par défaut (« you » en anglais), sans « je » (charte.md, 10 décembre).
- **Gilles décide tout ce qui est publié.** Les textes du site sont les siens : on propose, il choisit et réécrit.
- **Pas de commit, de push ni d'envoi sur le serveur sans son accord explicite**, à chaque fois. Un accord donné une fois ne vaut pas pour la suite.
- **Ne pas modifier le serveur** (paquets, droits, configuration) : on lui donne la commande et il la lance lui-même. Lire le serveur reste permis.
- Il aime être contredit sur les choix risqués : dis ton désaccord, avec la raison, puis applique sa décision.
- Positionnement : « Hammer & Marteau est un studio indépendant. Il conçoit et fabrique des jeux et des applications numériques. » (10 décembre, remplace « Micro-agence »). Pas « agence IA », pas centré sur la santé. « Expression numérique » est le slogan.

## Organisation

- Le site est une ligne de produit de Hammer & Marteau. Le projet « Direction HM », dans l'onglet Chat de claude.ai, chapeaute tous les produits.
- **Direction fixe les priorités et la feuille de route du site.** Ici, on réalise : on décide comment faire, pas quoi faire ni dans quel ordre. Si une carte semble prioritaire, on le dit à Gilles, qui en parle à Direction.
- **La charte graphique et le design system relèvent du skill transverse `identite-de-marque`.** Le site applique ses décisions. Un changement de couleur, de police ou de logo se propose là, pas ici.
- Direction ne lit pas ce dépôt. Gilles lui transmet ce qu'elle doit savoir en ajoutant des fichiers au Contexte de son projet. Dernier envoi, le 9 décembre : `docs/identite-visuelle.md` et le logo.

## Suivi : Notion

- Base « Cartes du site » : `collection://420d4626-40b6-8138-90aa-000b1855298b`, sous la page « Site Hammer & Marteau — Refonte ».
- On avance carte par carte (HM-n). À la fin d'une carte, ajouter un bilan sur la carte et régler son Statut et sa Prochaine action.

## Le dépôt

- Vite + React 19 + react-router 7 + Tailwind 3. Branche principale : `main`. Tout y arrive par pull request (lots A à D, puis l'article HM-11, #1 à #5), et la branche est supprimée après la fusion. Partir de `main` pour chaque nouveau travail.
- `npm run dev` lance le site sur le port 5173. Un proxy y fait venir les livrets et les vidéos depuis le site en ligne.
- Contenu de l'accueil : `src/contenus/accueil.js`. Réglages du portfolio et du blog : `src/contenus/portfolio.js` et `blog.js`. Réseaux sociaux : `reseaux.js`.
- Fiche projet avec livrets et vidéos : `public/portfolio-data/posts/<slug>.json`, affiché par `src/site/Ressources.jsx`.
- Le panneau « Hero » en bas à droite n'est qu'une maquette (`AccentSwitcher.jsx`) : il ne s'affiche qu'avec `npm run dev`.
- Dossiers ignorés par Git, qui gardent les originaux en pleine qualité : `videos-source/`, `livrets-source/` et `hero-source/` (essais d'image du hero). Les versions allégées vont dans `videos-out/` et `livrets-out/`, ou dans `public/`. `scripts/alleger-livrets.py` allège les PDF.

## Brouillons (HM-28)

- Dans `public/posts/index.json`, l'entrée `"statut": "brouillon"` montre l'article avec `npm run dev`, avec une étiquette, et le retire du build : de la liste comme du fichier. Sans ce champ, l'article est publié.
- Aucun brouillon en cours. « Développer CC Sudoku avec l'IA » est abandonné, remplacé le 22 décembre par « Résoudre un sudoku en apprenant les techniques » (HM-11).

## Nouvel article livré par REDA

- Le skill « redaction » livre un dossier par article dans `~/Dev/REDA/<adresse>/` : `<adresse>.md`, `images/` et `mise-en-ligne.md`.
- **Lire `mise-en-ligne.md` à chaque article** : titre, adresse, résumé, temps de lecture, tags et couverture servent à remplir `public/posts/index.json`, avec `"statut": "brouillon"`. Ajouter `coverAlt`, le texte alternatif de la couverture : décrire ce que l'image montre. Regarder aussi ses « Points à vérifier ». Il reste dans REDA : copié dans `public/`, il partirait en ligne.
- Copier l'article dans `public/posts/` et les images dans `public/posts/images/`, dossier commun à tous les articles : vérifier qu'aucun nom n'est déjà pris. Dans le Markdown, les adresses commencent par `/posts/images/`.
- Ouvrir chaque image, puis la page en local, sur ordinateur et sur téléphone. À partir de 640 px de large, les images sont limitées à 450 px de haut (`src/site/Prose.jsx`) : une capture haute y devient étroite, son texte doit rester lisible.
- Un article retiré d'`index.json` n'est plus reconnu comme brouillon : sortir aussi son fichier de `public/posts/`, sinon il part en ligne.

## Pré-rendu (HM-17)

- `npm run build` enchaîne Vite puis `scripts/prerendre.js`, qui écrit `build/<page>/index.html` pour chaque page React : texte complet, titre, description, image de partage, adresse canonique. Les articles et les fiches viennent des `index.json` ; une nouvelle page fixe s'ajoute dans `pages` de `src/entree-serveur.jsx`.
- Les fichiers lus par une page sont joints à son HTML. Un composant qui charge un fichier de `public/` doit d'abord essayer `dejaCharge` (`src/site/donnees.js`), puis faire son `fetch` ; sinon le build s'arrête sur « contenu manquant » ou la page sort incomplète.
- Le premier rendu doit être le même au build et chez le lecteur : pas de `localStorage`, de `matchMedia` ni de date locale pendant le rendu (voir `useTheme.jsx` et `dateFr.js`).
- nginx redirige `/blog` vers `/blog/`, puisque chaque page est un dossier. L'accueil sert aussi de réponse aux adresses inconnues : un script d'`index.html` en vide alors le texte.

## Deux langues (HM-30)

- La langue vient de l'adresse : `/en/…` en anglais, le reste en français (`src/site/langue.js`). Le blog n'existe qu'en français. Pas de redirection selon le navigateur : le lecteur choisit avec « FR / EN » dans l'en-tête.
- Traductions à côté du français : clé `en` dans `accueil.js`, `portfolio-data/index.json` et `posts/<slug>.json` ; `posts/<slug>.en.md` pour le texte d'une fiche ; `src/contenus/textes.js` pour l'interface. **Un texte français modifié, c'est aussi sa traduction à revoir.** Une fiche sans `.en.md` arrête le build.
- Mentions légales en anglais : `public/en/legal-notice/`, à tenir en accord avec `public/mentions-legales/`.
- Le sélecteur est recopié dans l'en-tête des pages `public/cc-sudoku/` (`ChoixLangue.jsx` et `.langues` dans `style.css`) : à modifier ensemble. Le nom du logo s'affiche à partir de 480 px de large, sinon signe seul.

## Envoi sur le serveur

- `npm run deploy:test` fait une simulation, `npm run deploy` envoie (`scripts/envoyer.sh`). Les deux reconstruisent le site, puis copient `build/` dans `/var/www/html` par SFTP avec lftp.
- **Envoyer depuis une branche qui contient tout `main`.** L'envoi remplace les pages du serveur par celles de la branche en cours. Le 30 novembre, le badge « Télécharger dans l'App Store » est arrivé sur `main` (commit 52370b4) après le départ de `refonte/lot-c` : intégrer `main` dans la branche (`git merge main`) avant tout envoi, sinon « Bientôt sur l'App Store » revient en ligne. Vérifier avec `git merge-base --is-ancestor origin/main HEAD`.
- **Jamais d'effacement automatique** (pas de `--delete`) : le serveur garde des fichiers qui ne sont pas dans le dépôt, les livrets dans `/assets/livrets/` et les vidéos dans `/assets/video/` (au singulier). Le ménage se fait à la main, fichier par fichier, avec l'accord de Gilles.
- Connexion : `gre@vps-993f2b9f.vps.ovh.net` avec la clé `~/.ssh/id_ed25519_hammer`, déclarée dans `~/.ssh/config`. Le dossier `/var/www/html` appartient à `gre:www-data`.
- rsync est introuvable sur le serveur (apt cassé, Debian 11 sans support) : c'est pour ça qu'on passe par lftp. Le message « post-quantum » au moment de la connexion est sans effet.
- Cache (12 décembre) : `/etc/nginx/conf.d/cache-hammer.conf`, posé par Gilles. `/static/` (fichiers de Vite, à empreinte) est gardé un an ; tout le reste est en `no-cache` : le navigateur redemande, le serveur répond 304 si rien n'a changé. Un `add_header` ajouté ailleurs dans la configuration masquerait ce réglage. À reporter sur le futur VPS.
- nginx renvoie `index.html` avec un code 200 pour tout fichier absent. Pour vérifier qu'un fichier existe en ligne, regarder son `content-type`, pas le code de réponse.
- Restes de l'ancien site encore sur le serveur, à effacer un jour avec Gilles : `docs/`, `thumbnails/`, `videos/`, `icons.svg`, `logo192.png`, `logo512.png`, `manifest.json`, `asset-manifest.json`, `posts/posts.js`.

## Décisions prises

- **Charte du site : `charte.md`**, copie de travail du design system de Direction (`docs/design-system/`). En cas d'écart, le design system fait foi. Appliquée et en ligne depuis le 10 décembre : vermillon, bleu de Prusse sur les étiquettes, Source Serif 4, thème « lecture » des articles, logo v2, nom insécable, titres en 600. Elle remplace l'orange de CC Sudoku (HM-4) et Artifex CF. Version du 13 décembre, déposée le 14 : elle reprend les décisions de Direction après le retour d'intégration (`docs/retour-integration-charte.md`), soit les liens à l'encre soulignés de vermillon, l'échelle alignée sur le site, Source Serif 4 confirmée en 400, le tutoiement et le motif « Réponse » des pages produits. Elle décrit le site tel qu'il est. Suivi : HM-32 et HM-33. Version du 28 décembre : signature « Expression numérique », motif suspendu, bannières des réseaux hors charte, vouvoiement partout sauf pour un produit dont le design system tutoie (CC Sudoku), réglages des images hors site, coucou à l'accueil. Rien à changer dans le code du site.
- Jetons : `src/styles/tokens.css`, copie de `tokens.css` du design system avec trois adaptations notées en tête du fichier (sombre sur `.dark`, Articulat en `--font-sans`, « lecture » en clair seulement). À reporter si Direction exporte une nouvelle version. Composant `src/site/Tag.jsx` d'après le Tag du design system, avec un ton `warning` en plus pour « Brouillon ».
- Polices : Articulat CF par Adobe Fonts ; la licence interdit de l'héberger soi-même, sauf achat chez Connary Fagen (HM-15). Source Serif 4 (OFL) est servie par le site lui-même (`@fontsource/source-serif-4`, importée dans `src/main.jsx`). Le site n'appelle aucun autre service qu'Adobe Fonts : les mentions légales restent justes.
- Pages produits (`public/cc-sudoku/`, plus tard Saynètes) : section « Pages produits » de `charte.md` (11 décembre). L'interface suit la charte du site (papier, encre, filets, vermillon, Articulat), sans aplat ni fond aux couleurs de l'app ; captures, icône et badge restent tels quels. Tout tient dans `public/cc-sudoku/style.css`, qui recopie les valeurs de `src/styles/tokens.css` : à garder en accord. Chaque page porte l'en-tête du site, recopié en HTML d'après `SiteHeader.jsx`, et `theme.js` reprend la règle et la clé de `useTheme.jsx`, pour que le thème choisi sur le site vaille aussi ici : à modifier ensemble. Les liens vers `style.css` et `theme.js` portent un `?v=`, ajouté quand nginx n'envoyait aucun en-tête de cache. Depuis le réglage de cache du 12 décembre, il n'est plus indispensable, mais le changer ne coûte rien. Ces pages tutoient le lecteur, et c'est voulu : c'est l'app qui parle, à travers Hammer & Marteau (Gilles, 11 décembre). Ne pas les passer au vouvoiement.
- Captures de la page CC Sudoku en éventail (HM-35, 15 décembre) : `public/cc-sudoku/cartes.js` et « Paquet de cartes » dans `style.css`. Des cartes légères, pas des téléphones : filet gris de 1 px, sans cadre noir ni ombre. `data-defilement` sur `.paquet` règle le défilement : `mixte` (avance seul toutes les 2,5 s, s'arrête au premier geste), `seul` ou `main`. Sans JavaScript, la page garde la rangée de captures. L'ordre est celui du HTML ; intercaler les captures sombres entre les claires. À modifier dans les deux langues.
- Image de partage (`public/partage/apercu.jpg`) et icône iPhone refaites le 10 décembre. L'image a été composée en HTML et capturée avec Chrome sans interface ; aucun script n'est gardé dans le dépôt.
- Ancien état (orange, Artifex, logo v1) : `docs/identite-visuelle.md`, relevé du 9 décembre, gardé pour mémoire.
- Image du hero (28 décembre) : le coucou, illustration de Hammer & Marteau faite avec l'aide de l'IA, créditée dans les mentions légales des deux langues. `public/images/accueil-coucou.webp`, carrée, à fond transparent pour les deux thèmes, montrée entière à toutes les largeurs (`cadre` dans `Home.jsx`). Original PNG dans `hero-source/`. Son texte alternatif est dans `accueil.js`, en deux langues. Elle remplace l'image Magnific.
- Mentions légales : journaux nginx gardés 15 jours au plus (rotation quotidienne, 14 archives, HM-18). À garder vrai sur le futur VPS.
- Réseaux affichés : X (@hammeretmarteau) et GitHub. Les comptes du studio existent aussi, depuis décembre, sur LinkedIn (`linkedin.com/company/hammermarteau`), Facebook (page « Hammer & Marteau ») et Instagram (`hammermarteau`) : ils ne sont pas encore dans le pied de page. Pas de compte YouTube connu.

## Reste à faire (28 décembre)

- Pied de page : ajouter LinkedIn, Facebook et Instagram dans `src/contenus/reseaux.js`, avec leurs dessins dans `src/site/IconeReseau.jsx`, si Gilles le confirme.
- **Changer de VPS** (Debian 11 n'a plus de support) : la carte la plus lourde. À cadrer quand Direction l'aura mise en tête des priorités. Gilles a choisi d'y attendre deux réglages nginx (12 décembre) : les `.woff2`, servis en `application/octet-stream` (les navigateurs les chargent quand même), à déclarer en `font/woff2` ; et la redirection de `www.hammer-marteau.com` vers `hammer-marteau.com`, qui servent aujourd'hui le même site en double. Reporter aussi le réglage de cache.
- HM-26 : recherche dans le blog, plus tard.
- HM-11 : article sur le sudoku publié le 22 décembre. Sa dernière capture (`sudoku-4-indice.png`) et son texte alternatif ont été refaits ici d'après l'iPhone : ne pas les remplacer par ceux de REDA, restés sur l'iPad.
