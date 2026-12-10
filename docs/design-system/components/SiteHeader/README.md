# SiteHeader

L'en-tête du site : signe de 24 px, nom, navigation et sélecteur de langue FR / EN.

- Nom en `brand-name` (Hanken Grotesk 600, 15 px), esperluette en 400 et `ink-soft`, écart de 8 px (2 e) après le signe.
- Filet fort sous l'en-tête. Lien de la page courante souligné en `accent-text`.
- Le signe reste monochrome : il prend la couleur du texte.
- Le nom ne passe jamais à la ligne (espaces insécables, `white-space: nowrap`). Si l'en-tête fait moins de 480 px de large, le nom se masque et seul le signe reste ; le lien garde le nom « Hammer & Marteau » pour les lecteurs d'écran (`aria-label`).
