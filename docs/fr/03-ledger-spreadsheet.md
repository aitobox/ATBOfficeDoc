# Chapitre 3 : Ledger — Feuilles de calcul et données

**Ledger** est le tableur d'ATBOffice — réactif, clair et conçu pour les chiffres du quotidien, que vous équilibreriez un budget familial ou vérifiiez un tableau d'amortissement de prêt sur 60 mois.

![Tableur Ledger ouvert avec le modèle de tableau d'amortissement de prêt](/guide/assets/images/ledger-overview.png)
*Ledger exécutant le modèle Tableau d'amortissement de prêt avec calculs PMT en direct, format monétaire et en-têtes de lignes/colonnes épurés.*

---

## Se repérer dans Ledger

- **Barre de formule** : Affiche le texte brut ou la formule de la cellule sélectionnée (comme `=PMT(...)`) tandis que la grille présente le résultat calculé.
- **Barre d'outils de mise en forme** : Format monétaire (`$`), pourcentage (`%`), séparateurs de milliers, décimales, alignement, bordures et couleurs de remplissage en un clic.
- **Onglets de feuilles** : Passez d'une feuille à l'autre en bas à gauche, ou ajoutez et renommez des onglets selon les mois ou les catégories.
- **Barre d'état** : Affiche les indicateurs de mode (`Prêt`, `CAPS`, `NUM`, `SCRL`) pour vous garder parfaitement informé.

---

## Formules et calculs quotidiens

- **Commencez par `=`** : Tapez `=SUM(B2:B10)` ou `=AVERAGE(C2:C10)` directement dans n'importe quelle cellule, ou cliquez sur le bouton **Somme automatique (`Σ`)** / **Assistant Fonction** si vous hésitez sur les arguments exacts d'une fonction.
- **Calculs inter-feuilles** : Faites référence aux totaux d'un autre onglet (`=Summary!B4`) et Ledger met automatiquement à jour les cellules dépendantes dès que les valeurs sources changent.
- **Remplissage automatique intelligent** : Faites glisser la petite poignée située dans le coin inférieur droit d'une cellule sélectionnée pour prolonger des dates, jours de la semaine, suites numériques ou copier des formules sur toute une colonne en un seul geste.
- **Texte enrichi et mise en forme dans les cellules** : Mettez en valeur les totaux importants grâce aux polices personnalisées, formats comptables/monétaires, pourcentages et dates.

![Démonstration du moteur de formules Ledger présentant le décalage de références en direct, l'assistant F4 et les graphiques dynamiques](/guide/assets/images/showcase-ledger-formulas.jpg)
*Propulsé par plus de 520 fonctions de formule avec décalage de références en direct, assistant de bascule `F4`, graphiques dynamiques et protection des feuilles.*

---

## Organiser, visualiser et analyser

- **Tri et filtre personnalisé** : Classez vos tableaux de A à Z ou par ordre décroissant, ou masquez les lignes qui ne correspondent pas à vos critères de filtrage.
- **Figer les volets** : Verrouillez la ligne d'en-tête supérieure ou la colonne de libellés à gauche afin de ne jamais perdre de vue la signification d'un chiffre en faisant défiler de grandes feuilles.
- **Mise en forme conditionnelle** : Mettez automatiquement en évidence les échéances dépassées, les dépenses les plus élevées ou les soldes négatifs grâce à des règles de couleur.
- **Validation des données** : Transformez des cellules en listes déroulantes propres (par exemple `En attente` / `En cours` / `Terminé`) pour éviter les fautes de saisie.
- **Graphiques et tableaux croisés dynamiques** : Transformez vos colonnes de données en graphiques visuels ou synthétisez des milliers de lignes en quelques secondes avec les **Tableaux croisés dynamiques**.

---

## Formats et compatibilité

- **Aller-retour `.xlsx` sans perte** : Ouvrez et enregistrez des classeurs Excel modernes tout en conservant intactes les parties XML non modifiées.
- **Prise en charge des anciens fichiers `.xls`** : Vous avez encore d'anciens fichiers `.xls` ? Ledger les ouvre sans difficulté afin que vous puissiez travailler dessus et enregistrer dans un format moderne.
- **Classeurs chiffrés** : Prend en charge les feuilles de calcul protégées par mot de passe pour les budgets sensibles et les fiches de paie.

---

## 8 modèles Ledger intégrés

Retrouvez-les tous dans **Centre de démarrage → Galerie de modèles** :

- **Finance et facturation** : *Tableau d'amortissement de prêt*, *Budget mensuel personnel*, *Note de frais de déplacement*, *Facture commerciale*
- **Travail et planification** : *Feuille de temps*, *Suivi de tâches de projet*, *Liste de courses*, *Planning hebdomadaire*

![Galerie de modèles du Centre de démarrage ATBOffice affichant les modèles de tableur Ledger intégrés](/guide/assets/images/start-center-ledger-templates.jpg)
*Parcourez les modèles Ledger directement dans la Galerie de modèles du Centre de démarrage — des classeurs vierges aux tableaux d'amortissement, notes de frais, budgets mensuels et suivis de tâches.*
