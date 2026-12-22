# Résoudre un sudoku en apprenant les techniques

*Les premiers chiffres tombent vite, puis plus rien. La grille n’est pas trop difficile : il vous manque une technique.*

## La grille bloquée

Voici une grille réelle. Elle comptait trente chiffres au départ, ici sur fond coloré. Vingt-six autres ont été trouvés par simple observation : une case qui n’accepte qu’un chiffre, ou un chiffre qui n’a plus qu’une place dans sa ligne, sa colonne ou son bloc. Il reste vingt-cinq cases vides, et cette méthode par élimination visuelle ne donne plus rien.

![Grille de sudoku en cours : trente chiffres de départ sur fond coloré, vingt-six chiffres trouvés sur fond clair, vingt-cinq cases vides](/posts/images/sudoku-1-grille-bloquee.png)

À ce stade, il est tentant de choisir un chiffre au hasard et de continuer. Si le choix est faux, rien ne le signale sur le moment. L’erreur apparaîtra tôt ou tard, quand une ligne réclamera un chiffre qu’elle contient déjà. Il faudra alors effacer, revenir sur ses pas, sans savoir jusqu’où. Même avec la touche Annuler, version numérique du fil d’Ariane, l’expérience est douloureuse, et tout joueur de sudoku un peu expérimenté veut l’éviter.

Cette grille n’a pourtant qu’une solution, et la logique suffit pour l’atteindre.

## Noter ce qui reste possible

Quand l’œil ne trouve plus, il faut trouver des supplétifs. Prendre un crayon et, dans chaque case vide, noter en petit les chiffres encore possibles : ceux qui ne figurent ni dans sa ligne, ni dans sa colonne, ni dans son bloc. On les appelle les **candidats**. Puis *biffer* ceux qui ne le sont plus, à mesure que la grille se remplit.

Prenons la sixième ligne. Il y manque le 1, le 2, le 4, le 5 et le 8. La deuxième et la troisième case n’acceptent que le 1 ou le 4. La septième hésite entre le 1 et le 2.

![Lignes 4 à 6 de la grille avec les candidats notés ; la sixième ligne est encadrée et mise en valeur, les deux autres sont estompées](/posts/images/sudoku-2-candidats.png)

Les candidats ne placent aucun chiffre à eux seuls. Ils rendent visible ce que la grille cachait : des cases qui se ressemblent. C’est ici que le jeu numérique a un avantage sur le papier. Une option des réglages suffit, et toute la grille se couvre de candidats, qu’il aurait fallu écrire à la main case par case, au risque de se tromper.

## La paire nue

Revenons aux deuxième et troisième cases, L6C2 et L6C3 (ligne 6, colonnes 2 et 3). Elles ont les deux mêmes candidats, 1 et 4, et aucun autre. On ignore laquelle recevra le 1. On sait en revanche que le 1 et le 4 de cette ligne iront là, dans un ordre ou dans l’autre. Ces deux chiffres leur sont *réservés* : le 1 et le 4 de ces deux cases excluent tous les 1 et les 4 des autres cases de la ligne.

La septième case, L6C7, hésite encore entre le 1 et le 2. Or le 1 est réservé à la paire L6C2-L6C3 : il ne reste que le 2. L6C7 = 2.

![La sixième ligne avant et après : les deux cases 1 et 4 en bleu, les autres 1 barrés, puis le 2 placé dans la septième case](/posts/images/sudoku-3-paire-nue.png)

Pour vous en convaincre, essayez l’inverse. Placez le 1 en L6C7 : les deux cases de la paire ne peuvent plus recevoir le 1. Il leur reste le 4, à l’une comme à l’autre. Deux 4 sur la même ligne, c’est impossible.

Cette technique s’appelle la **paire nue** (*naked pair*). Elle vaut pour toutes les unités : ligne, colonne ou bloc. La règle est simple et facile à retenir : ***quand deux cases d’une unité n’acceptent que les deux mêmes chiffres, ces chiffres leur sont réservés, et on les retire des autres cases de l’unité.***

## Ce qu’on retient d’une technique

Une technique tient en trois choses : un nom, un endroit où regarder, un raisonnement.

Le nom aide à la reconnaître. L’endroit évite de parcourir la grille au hasard : pour une paire nue, on repère d’abord les cases à deux candidats, puis on cherche leur jumelle dans la même unité. Le raisonnement, lui, permet de s’en resservir.

Si quelqu’un vous avait donné le 2, vous auriez débloqué cette grille. En comprenant d’où il vient, vous pourrez en débloquer d’autres.

## Dans CC Sudoku

Les indices de CC Sudoku, le jeu de Hammer & Marteau pour iPhone et iPad, suivent cet ordre. Le premier temps nomme la technique et indique la zone où regarder. Le deuxième montre les cases et le raisonnement. Le troisième joue le coup, si vous le souhaitez. On peut s’arrêter au premier et chercher seul. Le jeu est gratuit, sans publicité, et fonctionne sans connexion.

![Capture de CC Sudoku sur iPhone : un indice « Paire nue » ; dans la colonne 2, les deux cases 1 et 6 en bleu, les 1 à retirer en rouge, l’explication sous la grille](/posts/images/sudoku-4-indice.png)

À votre prochaine grille bloquée, notez les candidats et cherchez deux cases jumelles.

[Découvrir CC Sudoku](/cc-sudoku/)
