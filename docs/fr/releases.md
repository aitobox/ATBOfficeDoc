# Notes de version

ATBOffice évolue en continu grâce à des mises à jour fréquentes et ciblées sur **Quire**, **Ledger** et **Lectern**, perfectionnant la fidélité des fichiers Office, l'ergonomie des éditeurs et la stabilité multiplateforme. Toutes les versions publiées sont listées de la plus récente à la plus ancienne ; cliquez sur une version antérieure pour afficher ses notes.

<div id="atb-releases-summary" class="atb-releases-summary" data-releases-api="https://api.github.com/repos/aitobox/ATBOffice/releases?per_page=10" data-releases-prefix="https://github.com/aitobox/ATBOffice/releases/" data-latest-static-tag="v1.9.0" data-static-count="18" data-lang="fr">
  <div class="atb-releases-metrics">
    <div class="atb-releases-metric">
      <span class="atb-releases-metric-value" data-metric="total">18</span>
      <span class="atb-releases-metric-label">Versions publiées</span>
    </div>
    <div class="atb-releases-metric">
      <span class="atb-releases-metric-value" data-metric="latest">v1.9.0</span>
      <span class="atb-releases-metric-label">Dernière version · <span data-metric="latest-date">2027-01-01</span></span>
    </div>
    <div class="atb-releases-metric">
      <span class="atb-releases-metric-value" data-metric="recent">13 versions</span>
      <span class="atb-releases-metric-label">30 derniers jours</span>
    </div>
  </div>
  <a class="atb-releases-cta" href="https://github.com/aitobox/ATBOffice/releases" target="_blank" rel="noopener noreferrer">GitHub Releases ↗</a>
</div>

<div id="atb-releases-live-slot" class="atb-releases-live-slot" aria-live="polite"></div>

## Dernière version

<a id="release-v1-9-0"></a>

???+ info "v1.9.0 · 2027-01-01 · Dernière · 3 ajouts · 4 correctifs"

    [Voir cette version sur GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v1.9.0)

    **Ajouté**

    - **Intégration (embedding)** : d'autres applications PySide6 peuvent afficher et modifier des fichiers Word, Excel et PowerPoint dans leurs propres fenêtres grâce à `atboffice.embed`, en excluant au besoin le shell, les boîtes de dialogue, le serveur MCP et les dossiers de ressources volumineux de leur compilation. Voir `docs/guide/embedding.md`.
    - **Tous les éditeurs** : les vues de document disposent d'un mode lecture seule dans lequel les utilisateurs peuvent sélectionner, copier, faire défiler et zoomer sans rien modifier.
    - **Empaquetage** : ajout de l'empaquetage de l'installateur Windows EXE via Inno Setup.

    **Corrigé**

    - **Ledger (tableur)** : la ressaisie d'une cellule, le collage, le changement de police, le redimensionnement des colonnes et le masquage des lignes dans un classeur `.xlsx` ouvert sont désormais enregistrés ; ces modifications étaient auparavant perdues lorsqu'elles constituaient le seul type de changement effectué.
    - **Ledger (tableur)** : une valeur sélectionnée dans la liste des entrées d'une colonne (`Alt+Down`) peut désormais être annulée.
    - **Lectern (présentations)** : annuler juste après avoir ouvert une cellule de tableau pour la saisie ne vide plus la cellule.
    - **Tests multiplateformes** : correction de tests afin qu'ils réussissent sous Windows et macOS.

## Historique des versions

<a id="release-v1-8-0"></a>

??? note "v1.8.0 · 2026-12-31 · 1 ajouts · 106 correctifs"

    [Voir cette version sur GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v1.8.0)

    **Ajouté**

    - **Quire (traitement de texte)** : les objets WordArt créés dans Word 2010 ou version ultérieure sont courbés selon leur préréglage de transformation (`Transform`) : vagues, arcs, cercles et les autres formes prises en charge par Lectern.

    **Corrigé**

    - **Ledger (tableur)** : une feuille graphique reste une feuille graphique lors de l'enregistrement du classeur ; Excel la perdait auparavant. Elle s'affiche sans en-têtes ni quadrillage de cellules et refuse la modification des cellules.
    - **Ledger (tableur)** : les classeurs dont les composants portent un nom d'une casse différente de celle indiquée par leurs relations s'ouvrent avec tous leurs graphiques et textes, et les graphiques dépourvus de valeurs stockées les lisent depuis les cellules.
    - **Graphiques (tous les éditeurs)** : les séries reprennent les couleurs automatiques d'Office quel que soit leur ordre dans le fichier, et les axes des valeurs affichent leurs nombres dans le format du graphique (degrés, pourcentage ou devise, par exemple).
    - **Ledger (tableur)** : les lignes contenant des nombres avec renvoi à la ligne ont exactement la hauteur nécessaire au nombre affiché, et non jusqu'à trois fois plus.
    - **Ledger (tableur)** : les en-têtes et pieds de page affichent et impriment leurs polices, tailles, gras, italique, soulignement et barré. Le mode Mise en page masque les règles et les marges de page lorsque le fichier le demande.
    - **Quire (traitement de texte)** : les lignes et polygones des anciens fichiers Word (VML) apparaissent à l'emplacement défini par le fichier, avec le texte autour d'eux, et y restent après l'enregistrement. Les polygones affichent leur remplissage.
    - **Quire (traitement de texte)** : la reliure d'une section de droite à gauche se place à droite.
    - **Quire (traitement de texte)** : le texte réparti étend ses caractères sur chaque ligne, y compris la dernière.
    - **Quire (traitement de texte)** : le texte automatique ne passe en blanc que sur une trame aussi foncée que l'exige Word ; il reste noir sur les couleurs moyennes.
    - **Lectern (présentations)** : une diapositive dotée de son propre mappage de couleurs (comme une diapositive noire dans une présentation blanche) les conserve lors de l'enregistrement. Les arrière-plans dégradés utilisent les couleurs assignées par le masque des diapositives.
    - **Lectern (présentations)** : les puces conservent la couleur définie par le fichier, et un paragraphe vide n'affiche aucune puce.
    - **Lectern (présentations)** : le texte pivoté à l'intérieur de sa forme s'affiche et s'enregistre ainsi, et le texte d'un triangle rectangle reste à l'intérieur de la forme.
    - **Lectern (présentations)** : les formes d'un groupe conservent leur position et leur taille exactes lors de l'enregistrement, y compris dans les groupes aux coordonnées internes très petites.
    - **Lectern (présentations)** : les formes 3D avec un matériau filaire n'affichent que leurs arêtes.
    - **Lectern (présentations)** : les ombres conservent leur inclinaison, leur alignement et leurs autres paramètres lors de l'enregistrement de la diapositive.
    - **Lectern (présentations)** : le texte en cours de modification n'affiche plus un second cadre pointillé autour de ses lignes.
    - **Quire (traitement de texte)** : une ligne de tableau ajoutée ou supprimée avec le suivi des modifications conserve son marquage à l'enregistrement. Une ligne supprimée présente une teinte rose, et accepter ou refuser la modification supprime ou conserve la ligne entière.
    - **Quire (traitement de texte)** : les formes appartenant à des groupes d'anciens fichiers Word (VML) auxquelles il manque une coordonnée réapparaissent sur la page.
    - **Quire (traitement de texte)** : plusieurs tabulations consécutives vers un taquet sur la marge droite ne remplissent plus des lignes successives de traits de soulignement.
    - **Quire (traitement de texte)** : un tableau flottant placé dans un en-tête ou un pied de page apparaît à l'endroit prévu par le fichier, ne repousse plus le texte de la page vers le bas et permet au texte de l'habiller.
    - **Quire (traitement de texte)** : le texte commence à côté d'un tableau flottant repoussé vers le bas par un autre tableau, et non au-dessus.
    - **Lectern (présentations)** : le texte conserve et affiche les dégradés circulaires et rectangulaires, les couleurs de dégradé transparentes et les contours transparents ou pointillés ; un texte défini sans contour le reste.
    - **Lectern (présentations)** : une forme dont le halo (glow) a un rayon nul ne reçoit plus d'auréole à l'affichage ou à l'enregistrement.
    - **Lectern (présentations)** : les étiquettes situées dans les parties pivotées d'une matrice SmartArt restent droites.
    - **Lectern (présentations)** : le texte centré dans une zone trop basse déborde autant en haut qu'en bas, et non uniquement en bas.
    - **Lectern (présentations)** : les paragraphes vides ont la hauteur correspondant à la taille définie dans le fichier.
    - **Lectern (présentations)** : un tableau dont le style n'est pas décrit dans le fichier affiche des traits simples au lieu des remplissages du style par défaut, et `Medium Style 1` correspond à PowerPoint. La bordure extérieure d'un tableau se prolonge le long des cellules fusionnées en bordure.
    - **Lectern (présentations)** : le texte des pyramides et autres diagrammes SmartArt qui séparent une forme et son texte reprend la couleur définie par PowerPoint, et non du blanc.
    - **Lectern (présentations)** : les graphiques affichent l'image ou la texture d'arrière-plan ainsi que le contour à sa propre épaisseur, et conservent les deux après modification du graphique.
    - **Lectern (présentations)** : le texte pivoté et empilé dans les cellules de tableau s'affiche tel quel.
    - **Dessin (tous les éditeurs)** : la forme entonnoir est une coupe à bord creux, comme dans Office.
    - **Lectern (présentations)** : les colonnes de texte se remplissent l'une après l'autre, comme dans PowerPoint, au lieu d'être équilibrées.
    - **Quire (traitement de texte)** : les graphiques et diagrammes SmartArt situés dans un groupe de formes s'affichent avec lui et sont conservés lorsque le groupe est dissocié.
    - **Quire (traitement de texte)** : un type de forme simplement déclaré par un fichier ne s'affiche plus comme un encadré gris « Picture » qui repousse le texte.
    - **Images (tous les éditeurs)** : les icônes dans les images WMF et EMF, comme les boutons d'option d'un formulaire, sont transparentes autour de leur forme au lieu d'avoir des coins noirs.
    - **Quire (traitement de texte)** : le texte SmartArt affiche ses puces et sa numérotation.
    - **Quire (traitement de texte)** : le texte des formules conserve sa couleur, et une formule accompagnée d'une espace reste en ligne au lieu d'être centrée.
    - **Quire (traitement de texte)** : les accents aigus, graves, ronds et points dans les formules se placent aussi près de la lettre que les autres accents.
    - **Ledger (tableur)** : les barres de données des plages contenant des nombres négatifs démarrent à une ligne zéro pointillée : les barres négatives partent vers la gauche avec leurs propres couleurs, et `0` n'affiche aucune barre.
    - **Graphiques (tous les éditeurs)** : un graphique en anneau à plusieurs séries affiche un anneau par série avec ses étiquettes, et la taille du trou correspond à celle définie dans le fichier.
    - **Graphiques (tous les éditeurs)** : les cadres placés derrière les titres et légendes de graphiques sont affichés et enregistrés, afin que le texte blanc reste lisible.
    - **Ledger (tableur)** : les légendes des cases à cocher et boutons d'option se placent à droite, au centre, en haut ou en bas selon le fichier.
    - **Graphiques (tous les éditeurs)** : les zones de texte et flèches dessinées sur un graphique s'affichent et sont conservées lorsque le graphique est modifié.
    - **Graphiques (tous les éditeurs)** : les barres et colonnes présentent le contour défini dans le fichier (couleur, épaisseur et tirets), y compris dans la légende. Les graphiques de Quire reprennent les couleurs du thème du document.
    - **Quire (traitement de texte)** : l'ombre d'une forme n'assombrit plus un remplissage transparent ; elle s'atténue proportionnellement à la transparence.
    - **Quire (traitement de texte)** : les arcs pleins à contour épais n'ont plus de pointe dans un angle, et le halo autour d'une forme a l'intensité et la largeur définies dans Word.
    - **Quire (traitement de texte)** : les zones de texte vertical s'adaptant à leur contenu affichent toutes leurs lignes.
    - **Quire (traitement de texte)** : le texte SmartArt utilise la police du thème du document et n'est plus tronqué.
    - **Quire (traitement de texte)** : les délimiteurs tels que `∥` et `〈 〉` dans les formules n'empiètent plus sur ce qu'ils encadrent.
    - **Lectern (présentations)** : les formes remplies par une image conservent et affichent sa recoloration (niveaux de gris, noir et blanc, etc.) ainsi que son rognage.
    - **Lectern (présentations)** : les graphiques Office 2016, comme les graphiques en cascade, restent des graphiques après l'enregistrement de la diapositive ; seule leur image d'aperçu était conservée auparavant.
    - **Lectern (présentations)** : une matrice cyclique SmartArt sans dessin enregistré est disposée comme dans PowerPoint, avec quatre quadrants et une carte à puces pour chacun.
    - **Lectern et Quire** : chaque paragraphe d'un WordArt en cercle dispose de son propre cercle.
    - **Lectern (présentations)** : un paragraphe qui désactive les puces n'en hérite plus, même après modification de son texte.
    - **Lectern (présentations)** : un contour adouci estompe également les lignes et leurs pointes de flèche ; une ligne fine avec un contour très adouci devient invisible, comme dans PowerPoint.
    - **Ledger (tableur)** : les barres de données en dégradé se terminent dans une teinte claire de leur couleur, comme dans Excel, et non plus en blanc.
    - **Ledger (tableur)** : le texte d'un en-tête s'arrête au bouton de filtre au lieu de passer derrière. Les cellules en Tw Cen MT ou Futura Lt BT utilisent une police étroite de substitution lorsqu'elles sont absentes, afin que le texte tienne dans sa colonne.
    - **Graphiques (tous les éditeurs)** : un titre ou une légende déplacé manuellement s'affiche à cet endroit et y reste lors de l'enregistrement.
    - **Ledger (tableur)** : sur une feuille contenant des données, le mode Mise en page ne demande de données que sur la page vide située sous le pointeur ou contenant la cellule active.
    - **Graphiques (tous les éditeurs)** : les graphiques aux coins arrondis les affichent, et les cadres des titres et légendes montrent leurs ombres ; les deux sont conservés lors de l'enregistrement.
    - **Quire (traitement de texte)** : les zones de texte en mongol vertical l'affichent de haut en bas, en lignes qui se suivent de gauche à droite.
    - **Quire (traitement de texte)** : le texte et les tableaux placés dans des triangles, ellipses et losanges restent à l'intérieur de la forme.
    - **Quire (traitement de texte)** : un taquet de tabulation d'un style effacé par un paragraphe ne décale plus son texte.
    - **Quire (traitement de texte)** : les formes avec rotation, profondeur, contour, biseau ou rendu filaire 3D s'affichent comme des solides.
    - **Quire (traitement de texte)** : les objets WordArt d'anciens fichiers Word (VML) remplis d'une image l'affichent au lieu d'être blanc sur blanc.
    - **Graphiques (tous les éditeurs)** : les contours de la zone de graphique et de la zone de traçage respectent l'épaisseur, la couleur et les tirets du fichier. Les étiquettes de données affichent les cadres remplis et ombrés placés derrière elles.
    - **SmartArt (tous les éditeurs)** : les diagrammes Équation et Radial divergent enregistrés sans dessin affichent leurs propres formes au lieu d'une liste de barres ; il en va de même pour les diagrammes Liste de blocs verticale dans Quire et Ledger.
    - **Quire (traitement de texte)** : le texte avec un format 3D affiche son contour et son biseau.
    - **Quire (traitement de texte)** : le texte défini par un document dans son séparateur de notes de bas de page s'affiche entre la page et ses notes.
    - **Ledger (tableur)** : les zones de texte et les formes affichent les soulignements de leur texte (double, épais, tireté, ondulé, etc.) dans la couleur du fichier, et les conservent à l'enregistrement.
    - **Ledger (tableur)** : l'espacement des caractères dans les zones de texte et les formes respecte la valeur définie dans le fichier.
    - **Ledger (tableur)** : un tableau croisé dynamique en mode compact avec le style `Light 22` affiche des en-têtes et des étiquettes de ligne en gras dans une grille grise, comme dans Excel.
    - **Ledger (tableur)** : les en-têtes de tableau croisé dynamique affichent un entonnoir lorsque le champ est filtré et une flèche lorsqu'il est trié. Le bouton `[-]` d'un nombre ou d'une date se place juste à côté, et l'élément est aligné à droite dans sa cellule.
    - **Graphiques (tous les éditeurs)** : les étiquettes de données déplacées manuellement sur les graphiques en courbes restent éloignées du cadre du graphique, et les plus larges passent sur plusieurs lignes, comme dans Excel.
    - **Quire (traitement de texte)** : un arrière-plan de page à motif bicolore utilise les couleurs du fichier et se répète à sa propre taille, au lieu d'une image noir et blanc étirée sur la page.
    - **Graphiques (tous les éditeurs)** : les graphiques en aires affichent leurs étiquettes de données, et l'axe des valeurs des graphiques empilés à 100 % s'arrête à 100 %.
    - **Quire (traitement de texte)** : le halo et l'ombre d'un groupe de formes sont affichés, et une ombre appliquée à un groupe est enregistrée.
    - **Quire (traitement de texte)** : les bordures définies sur un tableau sont tracées lorsqu'un côté de cellule indique « none » sans épaisseur, comme le fait Word.
    - **Quire (traitement de texte)** : les lignes horizontales des anciens fichiers Word (VML) ont la largeur du texte ou le pourcentage demandé par le fichier.
    - **Quire (traitement de texte)** : les grandes parenthèses et crochets des équations ne touchent plus ce qui les suit, et les bornes des sommes ne touchent plus les lignes au-dessus et en dessous.
    - **Lectern (présentations)** : les contours dégradés sont affichés et enregistrés avec leur dégradé, et le texte transparent reste transparent.
    - **Lectern (présentations)** : le texte devant rester droit demeure horizontal dans une forme pivotée, y compris pendant l'édition, et le texte des légendes fléchées reste dans leur cadre.
    - **Lectern (présentations)** : les formes 3D sous une caméra isométrique sont inclinées et éclairées comme dans PowerPoint, et les côtés d'une forme 3D prennent la couleur de son contour.
    - **Lectern (présentations)** : les dispositions SmartArt Processus accentué (`Accent Process`) et Processus en blocs continu (`Continuous Block Process`) s'affichent comme dans PowerPoint.
    - **Graphiques (tous les éditeurs)** : la légende placée à côté des histogrammes empilés énumère les séries de haut en bas, et les titres de graphique conservent leurs sauts de ligne.
    - **Ledger (tableur)** : lorsque le point médian d'une échelle tricolore est égal à sa valeur minimale ou maximale, les cellules prennent la couleur de cette extrémité, comme dans Excel.
    - **Graphiques (tous les éditeurs)** : les barres et colonnes 3D sur un axe de dates se placent à l'emplacement exact de leurs dates, avec l'espace correspondant aux mois intermédiaires, et les points vides ne laissent plus de boîte plate.
    - **Graphiques (tous les éditeurs)** : les barres individuelles d'un graphique en barres 3D pivoté conservent leur propre couleur, et les couleurs transparentes des barres et colonnes individuelles sont affichées et conservées.
    - **Quire (traitement de texte)** : les documents Strict Open XML restent Strict dans chacun de leurs composants à l'enregistrement ; Word les refusait auparavant comme endommagés. Les fichiers enregistrés ainsi auparavant sont réparés en les enregistrant de nouveau.
    - **Quire (traitement de texte)** : les deux couleurs des arrière-plans de page à motif sont désormais placées dans le bon ordre.
    - **Quire (traitement de texte)** : les formes et zones de texte des anciens fichiers Word (VML) affichent leurs dégradés ainsi que leurs ombres inclinées, doubles et en relief.
    - **Quire (traitement de texte)** : une zone de texte vide ajustée à son texte ne masque plus ce qui se trouve derrière elle.
    - **Graphiques (tous les éditeurs)** : les graphiques en aires 3D empilées s'affichent en perspective et restent en 3D, et la légende placée à côté des aires empilées énumère les séries de haut en bas.
    - **Quire (traitement de texte)** : une colonne de tableau est suffisamment large pour contenir un tableau imbriqué.
    - **Lectern (présentations)** : les puces image s'affichent et sont conservées lors de l'enregistrement ; elles se transformaient auparavant en points.
    - **Lectern (présentations)** : les dispositions SmartArt Blocs d'accentuation image (`Picture Accent Blocks`) et Liste en tableau (`Table List`) s'affichent comme dans PowerPoint.
    - **Dessin (tous les éditeurs)** : les formes 3D sous une caméra isométrique désaxée sont inclinées et montrent les bonnes faces, y compris à travers une ouverture.
    - **Lectern (présentations)** : les formes 3D reçoivent l'éclairage de PowerPoint sous une lumière dure pivotée et en perspective orientée vers la gauche.
    - **Lectern (présentations)** : les objets WordArt sont enregistrés sans ajouter de paramètres absents du fichier, les espaces qui les suivent occupent la même place que dans PowerPoint, et le texte utilisant une police Arial Black manquante conserve sa largeur attendue.
    - **Graphiques (tous les éditeurs)** : les barres côte à côte d'un graphique en barres horizontales, ainsi que la légende voisine, vont de bas en haut comme dans Excel. Les étiquettes grandes ou en gras se placent au-delà de l'extrémité de leur barre, et non dessus.
    - **Graphiques (tous les éditeurs)** : une légende à taille fixe resserre ses lignes avant d'omettre des entrées.
    - **Ledger (tableur)** : un en-tête de tableau dont la cellule est vide affiche le nom de sa colonne.
    - **Ledger (tableur)** : les nombres au format Texte sont alignés à gauche dans leur cellule.
    - **Tous les éditeurs** : ouvrir un fichier dans une fenêtre déjà ouverte active cette fenêtre et donne le focus clavier au document, de sorte que le curseur clignotant réapparaît là où une zone de barre d'outils ou une autre fenêtre l'avait pris. Quire affiche le début du document ouvert au lieu de la position de défilement du précédent.
    - **macOS** : rétablissement du curseur texte clignotant après l'ouverture de fichiers sur macOS.
    - **Outils et documentation** : ajout des liens de ressources CDN, des vérifications interactives CRUD de l'interface graphique et du skill `atb-office-anything-diff`, et mise à jour du guide de téléchargement/installation multiplateforme ainsi que de la documentation.

<a id="release-v1-7-0"></a>

??? note "v1.7.0 · 2026-12-27 · 4 ajouts · 57 correctifs"

    [Voir cette version sur GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v1.7.0)

    **Ajouté**

    - **Assistants IA (MCP)** : les téléchargements incluent désormais le serveur MCP, et `atboffice --mcp` est l'unique commande requise par un client : il agit dans l'instance ATBOffice en cours si elle l'autorise, sinon directement sur les fichiers ; `--headless` travaille toujours sur les fichiers.
    - **Assistants IA (MCP)** : Outils > Console d'assistant IA (MCP) permet de démarrer et d'arrêter le serveur, affiche chaque appel effectué par un assistant et permet d'annuler sa dernière étape, propose des configurations prêtes à coller pour Claude Desktop, Cursor, Antigravity et Claude Code avec un test de connexion, et liste les documents ouverts. Un champ dans la barre d'état de chaque fenêtre indique l'état du serveur et l'appel en cours.
    - **Assistants IA (MCP)** : les assistants peuvent créer des documents, les exporter en PDF, PNG ou dans tout format enregistré par l'éditeur, et lire le plan ainsi que la sélection d'un document en un seul appel. Les documents Word et PowerPoint ouverts par un assistant peuvent être affichés dans une fenêtre, comme c'était déjà le cas pour les classeurs.
    - **Assistants IA (MCP)** : un paramètre restreint les assistants aux seuls documents ouverts. Un assistant ne remplace jamais un autre fichier sans le préciser.

    **Corrigé**

    - **Lectern (présentations)** : les images servant de remplissage à l'arrière-plan d'une diapositive ou à une forme conservent leur transparence et leur mosaïque, sur la diapositive comme dans le fichier enregistré ; elles devenaient auparavant opaques et étirées.
    - **Lectern (présentations)** : le texte rempli d'une image affiche et conserve l'image au lieu d'un dégradé, et un WordArt doté d'un effet de transformation remplit sa forme comme dans PowerPoint.
    - **Lectern (présentations)** : les formes pivotées à l'intérieur d'un groupe étiré de manière non uniforme retrouvent leur bonne taille et leur bon emplacement.
    - **Lectern (présentations)** : les lignes de tableau ont une hauteur suffisante pour le texte avec renvoi à la ligne, le remplissage propre du tableau est enregistré et un texte d'en-tête défini sans gras le reste.
    - **Lectern (présentations)** : les paragraphes de droite à gauche placent leur puce à droite et restent de droite à gauche après enregistrement.
    - **Lectern (présentations)** : les connecteurs courbes à trois ou quatre courbures sont dessinés en courbes au lieu de rectangles.
    - **Lectern (présentations)** : le diagramme SmartArt Cycle multidirectionnel affiche des rectangles arrondis et des flèches bidirectionnelles.
    - **Quire, Ledger et Lectern** : les graphiques combinant aires, colonnes et courbes affichent toutes leurs séries, chacune sur l'axe défini par le fichier. Dans Ledger, modifier une cellule ne remplace plus ce type de graphique par un graphique en aires lors de l'enregistrement du classeur.
    - **Quire, Ledger et Lectern** : les courbes d'un graphique mixte conservent les marqueurs et l'épaisseur du fichier (ou leur absence), et l'axe de droite affiche chaque graduation.
    - **Ledger (tableur)** : une feuille enregistrée avec une cellule éloignée vers la droite sélectionnée s'ouvre sur la colonne A, comme dans Excel.
    - **Ledger (tableur)** : le plan n'affiche aucun bouton pour les groupes contenus dans un groupe replié.
    - **Ledger (tableur)** : les légendes des cases à cocher, boutons et autres contrôles de formulaire reprennent la police, la taille, la couleur et le style du fichier.
    - **Ledger (tableur)** : lorsqu'un filtre automatique est actif, les numéros des lignes affichées apparaissent en bleu, comme dans Excel.
    - **Quire (traitement de texte)** : les tableaux de droite à gauche placent leur première colonne à droite, et la règle, le redimensionnement des colonnes et l'insertion de colonne suivent cet ordre d'affichage.
    - **Quire (traitement de texte)** : les notes de fin sont numérotées `i, ii, iii` sauf indication contraire du fichier, et le texte d'une note de bas de page ou de fin commence par son numéro.
    - **Quire (traitement de texte)** : les colonnes avec l'option « Ligne séparatrice » affichent effectivement la ligne sur la page, et pas seulement dans l'aperçu de la boîte de dialogue.
    - **Quire (traitement de texte)** : les bordures de paragraphe ombrées affichent leur ombre.
    - **Quire et Lectern** : les symboles Wingdings visage mécontent, visage neutre et main levée s'affichent correctement ; le visage mécontent s'affichait comme une puce.
    - **Quire (traitement de texte)** : les arrière-plans de page avec un dégradé « à partir du centre » se répètent sur la page comme dans Word.
    - **Lectern (présentations)** : les présentations contenant un son WAV intégré s'ouvrent de nouveau dans PowerPoint après enregistrement ; le son était auparavant enregistré comme une simple image.
    - **Lectern (présentations)** : les halos et ombres dans une couleur de thème s'affichent dans cette couleur et la conservent lors de l'enregistrement, au lieu de devenir noirs.
    - **Lectern (présentations)** : les graphiques dotés de leur propre thème utilisent ses couleurs.
    - **Quire, Ledger et Lectern** : les dates et nombres formatés sur l'axe des catégories d'un graphique s'affichent comme tels au lieu de numéros de série, en étant pivotés s'ils manquent de place, et les graphiques en aires sont opaques sauf si le fichier les rend transparents.
    - **Quire, Ledger et Lectern** : les graphiques en radar étiquettent leur axe de valeurs, écartent les étiquettes de catégories de la toile, affichent des anneaux pleins et montrent une ligne dans la légende.
    - **Lectern (présentations)** : annuler défait une commande telle que Nouvelle diapositive en une seule étape ; une étape « Edit » supplémentaire la précédait auparavant.
    - **Assistants IA (MCP)** : l'enregistrement d'un document protégé par mot de passe via un assistant préserve sa protection, et un document est retrouvé dans sa fenêtre même avant l'exécution d'une première commande.
    - **Quire (traitement de texte)** : les soulignements ayant leur propre couleur s'affichent dans cette couleur, et l'enregistrement conserve cette couleur ainsi que sa couleur de thème.
    - **Quire (traitement de texte)** : les paragraphes de droite à gauche se placent du côté choisi par Word lorsque l'alignement et le sens proviennent de sources différentes, comme un style et le paragraphe.
    - **Quire (traitement de texte)** : le texte des cellules de tableau peut être orienté verticalement vers le haut ou le bas, avec le curseur, les clics et la sélection alignés sur ce sens, et les lignes de cellules vides sont aussi basses que dans Word.
    - **Quire (traitement de texte)** : les cellules fusionnées verticalement affichent les bordures de chaque ligne qu'elles couvrent.
    - **Quire (traitement de texte)** : un document commençant sur une page paire démarre à la page 2, sans page blanche ni inversion ultérieure des en-têtes et pieds de page.
    - **Quire, Ledger et Lectern** : les graphiques des fichiers Strict OOXML affichent leurs propres données au lieu d'un graphique d'exemple.
    - **Ledger (tableur)** : les formes et images pivotées d'environ 45 degrés ou plus conservent la taille définie dans le fichier pendant la rotation et après l'enregistrement. Les poignées d'un objet pivoté suivent ses propres coins et côtés, et la rotation est respectée à l'impression.
    - **Ledger (tableur)** : les couleurs enregistrées par certains programmes avec un canal alpha égal à 0 ne sont plus invisibles, et « Ajuster » réduit la taille du texte au lieu de le tronquer.
    - **Ledger (tableur)** : le texte vertical descendant s'aligne sur le bord droit de sa cellule sauf indication contraire, et le texte pivoté revient à la ligne en conservant ses sauts de ligne.
    - **Ledger (tableur)** : le repère rouge d'un commentaire apparaît dans le coin d'une cellule fusionnée, dont n'importe quelle partie permet d'afficher le commentaire. Les équations placées dans des formes sont affichées et conservées lorsqu'un dessin est modifié.
    - **Lectern (présentations)** : un WordArt dimensionné à sa forme conserve cette taille lors de l'enregistrement au lieu de rétrécir à 18 points, et le texte en arc affiche chaque ligne sur son propre arc, avec son dégradé et son contour. Modifier le texte d'une telle forme ne supprime plus son effet de transformation.
    - **Lectern (présentations)** : les images en noir et blanc utilisent et conservent le seuil défini dans le fichier ; il était toujours fixé à 50 %.
    - **Lectern (présentations)** : les organigrammes SmartArt affichent leurs niveaux et assistants comme dans PowerPoint, et les lignes de connexion des diagrammes SmartArt sont tracées.
    - **Lectern (présentations)** : les formes à contours adoucis s'estompent progressivement vers leurs bords.
    - **Lectern (présentations)** : les halos ont la même largeur que dans PowerPoint ; ils s'étendaient auparavant environ trois fois plus loin.
    - **Ledger (tableur)** : les classeurs qui n'indiquent pas quel programme les a calculés sont recalculés à l'ouverture, au lieu d'afficher des résultats provisoires tels que `0.00` ; les résultats provenant de classeurs liés sont conservés.
    - **Ledger (tableur)** : l'enregistrement conserve les fenêtres fractionnées, la première cellule des volets figés et la sélection de chaque volet.
    - **Quire, Ledger et Lectern** : les graphiques en courbes 3D dont les séries n'ont pas de contour affichent leurs courbes au lieu d'une grille vide.
    - **Quire, Ledger et Lectern** : les titres d'axes verticaux composés de lettres empilées sont dessinés ainsi, et les graphiques 3D affichent le titre de leur axe de profondeur.
    - **Ledger (tableur)** : les mises en forme conditionnelles affichent et conservent leurs bordures, et les en-têtes et pieds de page conservent les couleurs du fichier en mode Mise en page et à l'impression.
    - **Quire (traitement de texte)** : les documents contenant des formes groupées issues d'anciennes versions de Word ne sont enregistrés qu'avec une seule copie du groupe ; chaque enregistrement en ajoutait auparavant davantage, avec de mauvaises dimensions.
    - **Quire (traitement de texte)** : les connecteurs en coude des anciennes versions de Word s'affichent comme des lignes avec leurs pointes de flèche au lieu de rectangles blancs, et les formes reprennent le remplissage, le contour et la géométrie associés à leur type.
    - **Quire (traitement de texte)** : les contours de texte peuvent être dégradés, doubles et tiretés, tout en laissant l'intérieur des lettres lisible.
    - **Quire (traitement de texte)** : les halos restent proches des lettres, les ombres de texte inclinées sont dessinées et les reflets de texte s'estompent comme dans Word. Les halos de texte dans Ledger sont également plus resserrés.
    - **Quire (traitement de texte)** : les bordures doubles, triples, épaisse-fine et fine-épaisse des tableaux, paragraphes et pages sont tracées en lignes distinctes.
    - **Lectern (présentations)** : WordArt conserve son apparence 3D à l'enregistrement et est dessiné pivoté, extrudé, entouré et biseauté. Les transformations « Curve » suivent les courbes de PowerPoint, y compris dans Quire.
    - **Lectern (présentations)** : le texte sans taille propre adopte la taille par défaut de PowerPoint et est enregistré sans taille forcée, ce qui évite son rétrécissement. Le texte vertical à colonnes centrées se place au milieu de sa forme.
    - **Lectern (présentations)** : les diagrammes SmartArt Liste de boîtes verticale affichent des barres sur les cadres, et une Liste de blocs simple affiche ses sous-éléments sous forme de puces. Les boîtes inférieures d'un organigramme s'alignent en colonne.
    - **Quire, Ledger et Lectern** : les formes égal et différent suivent leurs poignées de réglage, et les nuages reprennent le contour de PowerPoint.
    - **Lectern (présentations)** : les tableaux affichent leur ombre externe. Les formes biseautées présentent des bords éclairés, et le texte d'un nuage revient à la ligne à l'intérieur de la forme.
    - **CI et documentation** : limitation des nouvelles tentatives `zypper` et omission de `publish-release` sur les tâches annulées dans la CI de publication, et ajout/mise à jour du guide utilisateur MCP.

<a id="release-v1-6-0"></a>

??? note "v1.6.0 · 2026-12-26 · 3 ajouts · 8 changements · 30 correctifs"

    [Voir cette version sur GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v1.6.0)

    **Ajouté**

    - **Quire (traitement de texte)** : les formules affichent les accents, barres, accolades, limites et matrices d'équations, qui restaient auparavant invisibles.
    - **Lectern (présentations)** : les reflets et halos des formes, images et textes sont affichés ; ils étaient auparavant uniquement conservés dans le fichier.
    - **Quire (traitement de texte)** : les objets WordArt des anciens documents Word sont dessinés selon leur forme (arc, vague, triangle, etc.) au lieu d'un texte brut.

    **Modifié**

    - **Quire (traitement de texte)** : les longs documents contenant de nombreuses sections s'ouvrent beaucoup plus vite ; un livre de 338 pages s'ouvre en 4 secondes au lieu de 30.
    - **Quire (traitement de texte)** : les bulles de commentaires reposent sur une bande pâle à côté de la page. Les longs commentaires sont raccourcis afin que tous tiennent à l'écran, avec `...` aux endroits tronqués.
    - **Quire, Ledger et Lectern** : les graphiques en barres et histogrammes plats conservent la largeur de l'intervalle et le chevauchement définis dans le fichier.
    - **Ledger (tableur)** : les grands classeurs remplis de formules répondent instantanément. La première modification après ouverture, l'annulation, le rétablissement, le collage et la recopie ne recalculent que les cellules dépendantes de celles modifiées. Dans un classeur de 118 000 formules, une modification prend moins de 0,1 seconde contre plusieurs minutes auparavant. Les résultats stockés dans le fichier restent affichés tant qu'aucune dépendance ne change, sauf si le fichier demande un recalcul complet.
    - **Ledger (tableur)** : les commandes interdites sur une feuille protégée sont grisées, selon les autorisations définies lors de la protection de la feuille.
    - **Quire, Ledger et Lectern** : les titres et légendes de graphiques sans couleur propre s'affichent en noir, et les graphiques en barres 3D en perspective remplissent leur zone de graphique comme dans Excel.
    - **Quire, Ledger et Lectern** : les groupes du Ribbon se resserrent avant de se replier. Dans Ledger, les boutons Insérer, Somme automatique, Remplir et Effacer de l'onglet Accueil affichent leur nom.
    - **Lectern (présentations)** : les présentations contenant de volumineuses polices intégrées s'ouvrent plusieurs fois plus vite ; les polices sont décompressées une fois les diapositives affichées à l'écran.

    **Corrigé**

    - **Mises à jour** : la fenêtre de mise à jour ne fait plus planter l'application de manière intermittente lorsqu'une mise à jour échoue, est annulée ou que la touche `Échap` est pressée pendant le téléchargement ; `Échap` annule désormais le téléchargement. Fermer la fenêtre pendant un téléchargement ne la fige plus pendant cinq secondes.
    - **Ledger (tableur)** : les formules utilisant un nom défini, une colonne de tableau ou un nom de feuille avec une casse différente suivent chaque modification, et pas seulement la première.
    - **Ledger (tableur)** : saisir du texte dans une cellule protégée n'affiche l'avertissement qu'une seule fois au lieu d'à chaque touche, et dans le Ribbon l'avertissement renvoie vers Révision > Ôter la protection de la feuille.
    - **Ledger (tableur)** : la règle verticale du mode Mise en page n'est plus vide lorsque la cellule sélectionnée se trouve sur une page hors du champ de vision.
    - **Ledger (tableur)** : le texte utilisant une police chinoise non installée s'affiche avec une police à empattements, comme dans Excel.
    - **Quire (traitement de texte)** : `Tab` et `Shift+Tab` permettent de nouveau de passer d'une cellule de tableau à l'autre au lieu de quitter le document, y compris dans les tableaux imbriqués.
    - **Quire et Lectern** : le texte SmartArt placé sur des formes orientées sur le côté reste horizontal et à l'intérieur des formes.
    - **Quire (traitement de texte)** : l'espacement entre les caractères chinois et le texte latin ou les chiffres est affiché, les points de conduite s'alignent, les bordures de caractères fines sont grises et les libellés de Mise en page n'affichent plus `&`.
    - **Quire, Ledger et Lectern** : les nuages, légendes nuage, biseaux, soleils, symboles multidocuments et légendes double flèche sont remplis de façon uniforme au lieu de présenter des trous blancs.
    - **Lectern (présentations)** : les guillemets typographiques dans le texte chinois vertical pivotent sur le côté et occupent un demi-caractère, de sorte que les colonnes se coupent aux mêmes endroits que dans PowerPoint.
    - **Lectern (présentations)** : une nouvelle diapositive affiche les textes d'invite de sa disposition dans le style propre de celle-ci afin de rester lisibles sur les thèmes sombres, et la saisie démarre dans ce style. Un objet qui effleure simplement l'invite d'un espace réservé vide ne la masque plus.
    - **Lectern (présentations)** : la barre d'état affiche le nom du thème au lieu de `Master slideMaster1`.
    - **Lectern (présentations)** : les présentations contenant une vidéo ou un son s'ouvrent de nouveau dans PowerPoint après enregistrement. Le rognage de l'image d'aperçu ainsi que les actions de lecture et de pause sont conservés.
    - **Lectern (présentations)** : les images placées dans un espace réservé reprennent la position, la taille et la forme de la disposition, et y restent lors de l'enregistrement.
    - **Lectern (présentations)** : l'enregistrement conserve les bordures diagonales, les détails de trait et les couleurs de thème des cellules de tableau. Modifier une bordure ou la trame de fond préserve le reste.
    - **Lectern (présentations)** : les listes numérotées se poursuivent après un paragraphe en retrait sans numéro. L'enregistrement n'écrit plus la police du thème dans les textes qui héritent du thème et conserve les polices des puces.
    - **Lectern (présentations)** : une puce reste sur la ligne de son texte lorsque le premier mot est plus large que la ligne, et les champs de date au format personnalisé affichent le texte du fichier.
    - **Quire, Ledger et Lectern** : les histogrammes 3D dotés d'un axe de profondeur sont dessinés en perspective comme dans PowerPoint : colonnes plus fines laissant apparaître les séries arrière, noms de séries le long de l'axe de profondeur et moins de graduations sur l'axe des valeurs.
    - **Quire (traitement de texte)** : les bordures de page ombrées affichent leur ombre et la conservent lors de l'enregistrement du document.
    - **Quire (traitement de texte)** : les lettrines ont la largeur de leurs lettres et se placent à côté du texte ou dans la marge, au lieu de recouvrir le texte.
    - **Quire (traitement de texte)** : les guides phonétiques enregistrés par Word sous forme de champ s'affichent avec leur texte, qui manquait auparavant. Le décalage du guide au-dessus du texte est également respecté.
    - **Quire (traitement de texte)** : les filigranes texte issus de Word remplissent leur forme sur une seule ligne ; seul le premier caractère d'un filigrane chinois s'affichait auparavant.
    - **Ledger (tableur)** : les classeurs contenant des formules matricielles s'ouvrent de nouveau dans Excel après modification ; Ledger ne confond plus leurs résultats avec d'autres données et n'affiche plus `#SPILL!`.
    - **Ledger (tableur)** : un diagramme SmartArt posé sur une feuille s'affiche comme tel au lieu d'un graphique d'exemple, et reste un SmartArt lorsqu'il est déplacé.
    - **Ledger (tableur)** : les remplissages de cellules en dégradé et hachurés ainsi que les bordures diagonales sont affichés et conservés lors de la modification de la cellule. Excel conserve la mise en forme du texte enrichi enregistré par Ledger, et les codes de couleur n'apparaissent plus dans les en-têtes de page.
    - **Quire, Ledger et Lectern** : les graphiques en secteurs 3D s'affichent en 3D avec leurs secteurs éclatés, et montrent les étiquettes saisies ou déplacées manuellement. Les secteurs étroits placent leurs étiquettes à côté du graphique.
    - **Ledger (tableur)** : les barres de données à bornes automatiques démarrent à zéro, afin que la plus petite valeur dispose aussi d'une barre. Les classeurs dont la mise en forme conditionnelle a été modifiée peuvent de nouveau être enregistrés.
    - **Ledger (tableur)** : les commentaires maintenus ouverts restent à l'emplacement défini par Excel au lieu de couvrir les cellules voisines.
    - **Quire, Ledger et Lectern** : les graphiques en nuages de points et à bulles affichent des quadrillages droits.
    - **Outil de mise à jour et empaquetage**
      - Attribution d'un propriétaire unique au thread de la boîte de dialogue de mise à jour.
      - Garantit que les polices intégrées et les fichiers de paquet sont lisibles par tous pour la validation macOS App Store (`ITMS-90255`), et inclut les fichiers d'artefacts cachés tout en sécurisant les téléversements optionnels de versions dans la CI.

<a id="release-v1-5-0"></a>

??? note "v1.5.0 · 2026-12-25 · 8 ajouts · 19 correctifs"

    [Voir cette version sur GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v1.5.0)

    **Ajouté**

    - **Ledger (tableur)** : les classeurs Excel 97–2003 (`.xls`) s'ouvrent avec une part bien plus importante de leur contenu
      - Formules, tous les noms définis et protection des feuilles. Les résultats enregistrés restent affichés tant qu'aucune dépendance ne change. Les formules faisant référence à d'autres classeurs, les liens DDE et les tables de données sont conservés en tant que valeurs.
      - Mises en forme conditionnelles, validation de données et filtre automatique.
      - Images, formes de base, zones de texte, groupes, graphiques et feuilles graphiques. Les tableaux croisés dynamiques restent en valeurs et les formes libres sont exclues.
    - **Audit du corpus** : `scripts/run_corpus_audit.py --compare-libreoffice` signale ce que LibreOffice conserve de chaque fichier et qu'ATBOffice omet.
    - **Quire (traitement de texte)** : parité Word, série 7
      - Références : Insérer une citation, Gérer les sources et Bibliographie au style APA. Les sources sont enregistrées là où Word les stocke. Les documents utilisant un autre style de citation conservent le texte de leurs citations.
      - Références : Marquer une entrée (`Alt+Shift+X`) avec sous-entrées, renvois et Marquer tout, ainsi que Mettre à jour l'index. Insertion > Index remplit désormais les entrées et leurs numéros de page.
      - Publipostage : une zone d'enregistrement permettant d'atteindre un destinataire, Mettre à jour les étiquettes et Vérifier les erreurs.
      - Fichier > Personnaliser la barre d'outils : choisissez les commandes de la barre d'outils Accès rapide et leur ordre.
    - **Lectern (présentations)** : les polices intégrées à une présentation sont utilisées pendant son ouverture, y compris celles compressées par PowerPoint. Une police installée du même nom est privilégiée.
    - **Ledger (tableur)** : parité Excel, série 6
      - Insertion > Graphiques sparkline : courbes, histogrammes et graphiques positifs/négatifs dans les cellules. Les sparklines des fichiers ouverts s'affichent, s'impriment et se déplacent avec leurs cellules.
      - Révision : Traditionnel vers simplifié, Simplifié vers traditionnel et Conversion chinoise pour les cellules sélectionnées ou la feuille entière. Les formules ne sont pas modifiées.
      - Format des effets de texte (contour, ombre, halo et reflet) pour le texte des formes et les titres de graphiques.
      - Fichier > Personnaliser la barre d'outils : choisissez les commandes de la barre d'outils Accès rapide et leur ordre.
    - **Quire (traitement de texte)** : parité Word, série 6
      - Fichier > Protéger le document : Marquer comme final, Chiffrer avec mot de passe et Restreindre la modification en lecture seule. Un document protégé refuse les modifications des utilisateurs et des agents tant que la protection n'est pas levée. Une restriction par mot de passe est conservée dans le fichier mais ne verrouille pas le document.
      - Insertion : Page de garde avec trois modèles, Quick Parts (propriétés du document et texte enregistré) et Ligne de signature pour signer à la main.
      - Révision : Traduire ouvre la sélection ou le document entier sur le site Google Translate, après avertissement, et insère la traduction collée dans le texte.
      - Publipostage : Surligner les champs de fusion, Règles (`Si...Alors...Sinon`, `Enregistrement suivant`, `Demander`), Faire correspondre les champs et Rechercher un destinataire.
    - **Quire (traitement de texte)** : tableaux et habillage du texte identiques à Word 2010
      - Modifier les points d'habillage : faites glisser, ajoutez et supprimez les points autour desquels le texte s'enroule. L'habillage Au travers laisse le texte pénétrer dans les zones ouvertes d'une image.
      - Propriétés du tableau : Habillage du texte et boîte de dialogue Positionnement pour les tableaux entourés de texte.
      - Format de l'objet : Déplacer l'objet avec le texte, Verrouiller l'ancre, Autoriser le chevauchement et Disposition dans une cellule de tableau. Options de mise en page propose Déplacer avec le texte, Fixer la position sur la page et Afficher plus.
      - Accueil : Guide phonétique, Caractères entourés et Mise en page asiatique avec Combiner des caractères, Deux lignes en une et Ajuster le texte. Les fichiers contenant déjà ces éléments les affichent désormais.
      - Révision : Traditionnel vers simplifié, Simplifié vers traditionnel et Conversion chinoise pour la sélection ou le document entier.
      - Révision : Comparer affiche les différences entre deux fichiers sous forme de modifications suivies dans un nouveau document. Le texte et les cellules de tableau sont comparés ; la mise en forme, les en-têtes, pieds de page et notes ne le sont pas.
      - Outils de dessin : Remplissage du texte, Contour du texte et Format des effets de texte (ombre, halo et reflet) pour le texte dans les formes.
    - **Ledger (tableur)** : Remplissage du texte, Contour du texte et Effets de texte pour les formes et zones de texte. Partager le classeur précise qu'un classeur n'admet qu'un seul éditeur à la fois et propose le suivi des modifications en alternative.

    **Corrigé**

    - **Quire (traitement de texte)** : les fichiers Word conservent davantage d'éléments à l'enregistrement
      - Les renvois de page et tables des matières conservent les numéros de page du fichier tant que vous ne mettez pas à jour les champs. Auparavant, un signet manquant les remplaçait par un texte d'erreur. Les numéros de page `\* roman` sont en minuscules.
      - Tableaux de droite à gauche, texte vertical dans les cellules, marques d'accentuation, mise en forme de caractères (contour, ombre, relief, etc.) et paramètres désactivant la mise en forme d'un style.
      - Les images insérées dans des zones de texte restent alignées sur le texte et conservent leur taille.
      - La mise en forme de paragraphe suivie peut être acceptée ou refusée, les plages modifiables dans un document protégé sont conservées et un tableau placé dans un paragraphe n'est plus perdu.
    - **Ledger (tableur)** : les mises en forme conditionnelles appliquées à des colonnes entières ne ralentissent plus la feuille, et les gros fichiers `.xls` s'ouvrent environ trois fois plus vite. Les dates des fichiers `.xls` sont stockées comme nombres avec leur propre format. Une zone d'impression composée de plusieurs plages et l'option « Ignorer si vide » désactivée dans la validation de données survivent à l'enregistrement.
    - **Ledger (tableur)** : l'espace entre deux plages renvoie les cellules qu'elles ont en commun, comme dans Excel (`B:B 3:3`) ; auparavant, les colonnes et lignes entières bloquaient Ledger. Les fonctions obligataires sans date de règlement ne bouclent plus indéfiniment, et une formule renvoyant désormais une chaîne vide n'affiche plus l'ancien résultat du fichier.
    - Les fichiers portant une mauvaise extension s'ouvrent selon leur contenu (par exemple un classeur `.xlsx` nommé `.xls`), et Enregistrer sous propose le bon nom. Les fichiers OpenDocument affichent un message indiquant leur format. Les classeurs contenant un objet Word ne sont plus refusés comme documents Word.
    - L'audit hebdomadaire du corpus analyse de nouveau ses fichiers ; il n'en trouvait aucun auparavant et réussissait à tort.
    - **Ledger (tableur)** : parité Excel, série 7
      - Après être passé sur une autre feuille et avoir enregistré, seul l'onglet de cette feuille reste sélectionné. Auparavant, Excel pouvait ouvrir le fichier avec les deux feuilles groupées et les modifier ensemble.
      - Sur les écrans à 200 %, les lignes en 宋体, 新細明體, 微软雅黑 et Times New Roman ainsi que les en-têtes de ligne ont la taille définie par Excel. Les hauteurs indiquées dans le fichier sont enregistrées sans modification.
      - Une cellule avec renvoi à la ligne dont le texte tient sur une seule ligne ne reçoit plus une hauteur de deux lignes.
      - Le mode Mise en page dispose d'une règle verticale ; les deux règles suivent la page de la cellule active et marquent les cellules sélectionnées. Les pages vides affichent « Cliquer pour ajouter des données ».
      - Une mise en page sans format de papier défini utilise le format Lettre, comme dans Excel, et non plus A4.
      - Les niveaux d'un tableau croisé dynamique compact se décalent vers la droite avec leurs boutons `[-]`.
      - Les graphiques en barres 3D horizontales en perspective utilisent la largeur d'intervalle du fichier et affichent des faces latérales claires.
    - **Quire (traitement de texte)** : l'espacement avant un paragraphe en haut de page est conservé là où Word le conserve : au début du document, après un saut de section page suivante et, dans les documents Word 2010 et antérieurs, avec l'option Saut de page avant. Après ces deux derniers cas, l'espacement après le paragraphe précédent en est déduit.
    - **Quire (traitement de texte)** : parité Word, série 7
      - L'enregistrement conserve la numérotation des pages, le type de saut de section, la protection des formulaires, l'orientation du texte, l'alignement vertical et le code de format papier d'une section.
      - L'enregistrement conserve les polices et couleurs du thème, l'option « ne pas vérifier l'orthographe », le gras et l'italique des écritures complexes, les marques de droite à gauche et un alignement à gauche qui remplace le style. Il n'écrit plus de langue dans chaque segment de texte ni de marges de cellule dans chaque tableau.
      - Les lignes séparatrices au-dessus des notes de bas de page et des notes de fin conservent leur mise en forme.
      - Les lignes avec renvoi à la ligne dans les listes s'alignent sur le premier mot lorsque le fichier annule un retrait de première ligne exprimé en caractères.
      - Les bulles des modifications de mise en forme reprennent la couleur des autres modifications de l'auteur, et les repères de marge restent à distance d'un titre doté d'une bordure.
      - Fusionner vers un nouveau document et Fusionner vers l'imprimante produisaient un document vide. Les lettres fusionnées conservent désormais leurs tableaux, images et notes.
      - Un format de numéro de page choisi dans Insertion > Numéros de page est désormais appliqué et enregistré.
      - Les styles ajoutés par Quire à un fichier ouvert, comme ceux d'une table des illustrations, sont enregistrés avec lui.
    - **Lectern (présentations)** : parité PowerPoint, série 7
      - Les fichiers intégrés et liés (objets OLE) restent dans la présentation lors de la modification de leur diapositive et affichent leur image d'aperçu.
      - Les reflets, ombres internes, contours adoucis, flous et halos de texte sont conservés lors de la modification d'une diapositive. Ils ne sont pas encore affichés.
      - Les connecteurs droits et personnalisés restent des connecteurs lors de la modification d'une diapositive et conservent leur effet de thème.
      - Les images EMF dotées d'une bordure constituée de lignes et de courbes ne sont plus masquées par celle-ci, et le haut des grandes lettres n'est plus tronqué.
    - **Ledger (tableur)** : parité Excel, série 6
      - L'enregistrement conserve un élément de protection de classeur vide, le zoom de chaque vue, les feuilles de droite à gauche et la couleur du quadrillage. Une feuille nouvellement protégée ne précise que ce qui diffère des valeurs par défaut, et une feuille protégée qui ne mentionne pas les objets autorise leur modification, comme Excel.
      - Sur les écrans à 200 %, les colonnes des classeurs en DengXian et les lignes automatiques en Microsoft YaHei et Trebuchet MS ont la taille d'Excel.
      - Les icônes rondes des jeux d'icônes sont ombrées, les étiquettes des graphiques en barres 3D respectent la distance d'Excel et un graphique modifié conserve la couleur et l'ombre de son titre.
    - **Quire (traitement de texte)** : parité Word, série 6
      - L'enregistrement conserve les largeurs automatiques de tableau, les options Sans renvoi à la ligne et Masquer la marque de fin de cellule, ainsi que la trame de fond de cellule qui ne fait qu'annuler celle du style.
      - L'enregistrement conserve les polices exactes d'un segment de texte. Il n'ajoute plus SimSun et Times New Roman aux segments qui ne les nommaient pas. Le texte masqué pour le Web et les signets placés entre paragraphes, lignes et cellules sont également conservés.
      - Les notes de bas de page et de fin conservent leur numéro devant leur texte lorsque le fichier est ouvert dans Word.
      - La trame de commentaire couvre exactement le texte commenté, sans espace entre les mots, et exclut les numéros de liste.
      - Aucune portion de repère de marge n'apparaît entre les lignes d'un en-tête.
      - Les longs documents s'ouvrent et s'enregistrent en environ deux fois moins de temps.
      - Un publipostage dont certains destinataires sont exclus n'utilise plus les données des mauvais destinataires, et un champ `IF` conserve le champ de fusion qu'il compare.
    - **Lectern (présentations)** : parité PowerPoint, série 6
      - Les contrôles ActiveX restent des contrôles actifs lorsque leur diapositive est modifiée, y compris lorsqu'ils sont déplacés, redimensionnés ou renommés. Ils étaient auparavant enregistrés comme des images.
      - Les images, vidéos et sons non modifiés ne sont plus réécrits en double à chaque enregistrement.
      - Les remplissages dégradés sont inversés en miroir sur les formes retournées.
      - Les caractères du texte vertical réparti ne sont plus coupés, et une ligne commençant par un petit texte a la hauteur de son texte le plus grand.
      - Tw Cen MT s'affiche en Arial lorsqu'elle n'est pas installée, y compris sous Windows.
    - **Quire (traitement de texte)** : le curseur sous les tableaux, les tableaux flottants et l'habillage dans les cellules
      - Un tableau inséré avant un saut de page ou en fin de section possède un paragraphe en dessous sur la même page. Double-cliquez sous un tableau terminant sa page pour en créer un à cet endroit.
      - Les clics à côté et en dessous d'un tableau entouré de texte se placent dans le texte, et non dans le tableau.
      - Les flèches `Haut` et `Bas` traversent ligne par ligne les tableaux placés dans les en-têtes, pieds de page, notes de bas de page et zones de texte, ainsi que les tableaux répartis sur trois pages ou plus. Les tableaux dans les notes de bas de page sont désormais affichés.
      - Le texte d'une cellule s'enroule autour d'une image positionnée par rapport à la marge, et une image dans une cellule reste à sa place lorsqu'on lui applique un habillage.
      - Le texte placé au-dessus d'un tableau flottant, ou au-dessus d'un tableau contenant une image qui dépasse vers le haut, s'enroule autour de lui.
      - Les objets ne pouvant pas se chevaucher restent séparés même devant et derrière le texte, y compris lorsqu'un seul des deux l'interdit, et selon leur emprise réelle après rotation.
    - **Quire (traitement de texte)** : tableaux et habillage du texte identiques à Word 2010
      - Un tableau est toujours suivi d'un paragraphe pour permettre de continuer à saisir en dessous. Un tableau inséré au milieu d'un texte le scinde, et un tableau inséré dans une cellule y est imbriqué.
      - Les flèches `Haut` et `Bas` parcourent les cellules hautes et centrées ligne par ligne et sortent du tableau. Elles ne s'arrêtent plus au début d'une ligne renvoyée.
      - `Entrée` au début d'un tableau ouvrant le document ajoute de l'espace au-dessus, et `Ctrl+Shift+Enter` scinde le tableau.
      - Les clics dans les tableaux imbriqués, et à droite d'une image entourée de texte des deux côtés, tombent au bon endroit.
      - Le texte situé au-dessus de l'ancre d'une image s'enroule également autour d'elle, et un paragraphe déplacé sur la page suivante s'enroule autour de son image sur cette page.
      - Le texte des cellules de tableau s'enroule autour des images de la cellule. Les images qui ne doivent pas se chevaucher restent séparées, et les positions relatives à un caractère, une ligne ou la marge intérieure sont respectées.
      - Les colonnes d'un tableau automatique sans largeur définie s'adaptent à leur contenu.
    - **Quire (traitement de texte)** : parité Word, série 5
      - L'enregistrement conserve la grille du document, afin que l'interligne et les lignes de tableau ne se réduisent plus lorsque Word ouvre le fichier.
      - Un espacement de paragraphe fixé à `0` reste à `0` au lieu de retomber sur celui du style.
      - Les lignes de tableau démarrant plus loin ou se terminant plus tôt conservent leur décalage, et les largeurs automatiques des cellules sont préservées.
      - Les bordures de caractères sont dessinées en un seul cadre continu, y compris autour d'un texte sans autre mise en forme.
      - Les cellules de tableau tramées et le texte tramé ne laissent plus apparaître de fines lignes claires.
      - Les effets de texte de Word 2010 survivent à l'enregistrement.
      - Un guide phonétique plus large que son texte ne recouvre plus le texte adjacent.
      - Refuser un paragraphe inséré n'applique plus sa mise en forme au paragraphe suivant.
    - **Ledger (tableur)** : parité Excel, série 5
      - Excel 2010 ouvre de nouveau les classeurs sans thème après enregistrement dans Ledger, et les nouveaux classeurs possèdent un thème valide.
      - Les colonnes non redimensionnées conservent leur largeur exacte dans le fichier, et les colonnes masquées retrouvent leur largeur d'affichage d'origine.
      - La hauteur des lignes sur les écrans haute résolution et celle des en-têtes de colonnes correspondent à Excel, évitant tout décalage vertical.
      - Le quadrillage et la teinte des cellules sélectionnées reprennent les couleurs d'Excel. Le quadrillage imprimé reste inchangé.
      - Tableaux croisés dynamiques : les filtres de rapport affichent leur trame et leur bouton, les colonnes de total général ne sont pas en gras dans les styles clairs 15–21 et le texte d'en-tête n'est plus tronqué à côté d'une cellule vide.
      - Les autorisations enregistrées sur une feuille non protégée sont conservées lors de sa modification.
    - **Lectern (présentations)** : parité PowerPoint, série 5
      - Les graphiques et diagrammes SmartArt non modifiés conservent leurs composants intacts lorsqu'un autre objet de la diapositive est édité. Les copies placées sur la même diapositive ou une autre conservent également tout leur contenu.
      - Les graphiques en nuages de points et à bulles modifiés conservent une couleur par série, un axe X numérique et des limites d'axes fixes.
      - Les images affichées bien plus petites que leur taille d'origine, comme les aperçus de contrôles ActiveX, ne perdent plus leurs traits fins.
      - Un espace réservé vide affichant l'invite propre de la disposition possède un cadre plein fin, et le texte en Tw Cen MT s'affiche en Arial lorsque la police est absente, comme dans PowerPoint.
    - **Polices CJK intégrées** : intégration de polices CJK open source sous licence SIL OFL via un manifeste de récupération vérifié.
    - **Compilation, empaquetage et documentation**
      - Ajout de l'empaquetage Linux multi-distributions, des tests de fumée et de la publication des dépôts au workflow de version, mise à jour des adresses e-mail de mainteneur Linux/AUR et de contact, et ajout d'un guide multiplateforme de téléchargement et d'installation.
      - Ajout des règles de faible risque, de partage entre éditeurs et de mise en page dans `AGENTS.md`, et restriction des permissions de jeton du workflow d'audit du corpus.

<a id="release-v1-4-0"></a>

??? note "v1.4.0 · 2026-12-24 · 3 ajouts · 10 correctifs"

    [Voir cette version sur GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v1.4.0)

    **Ajouté**

    - **Quire, Ledger et Lectern** : les fonctionnalités partagées entre les éditeurs ont désormais la même apparence et le même fonctionnement partout
      - Insérer un tableau : Lectern adopte la boîte de dialogue de Quire, avec ajustement automatique et mémorisation de la taille, et ouvre la première cellule pour la saisie.
      - Outils de tableau : mêmes options de style, Supprimer, Ajustement automatique, Fractionner les cellules et neuf alignements de cellule dans Quire et Lectern.
      - Zoom : une seule boîte de dialogue avec des préréglages, un pourcentage saisi librement et les ajustements propres à chaque éditeur.
      - Formes : une seule galerie regroupant les mêmes formes, connecteurs et flèches.
      - Outils de dessin et d'image : mêmes menus pour le remplissage, le contour, les tirets, les effets, les styles rapides, les corrections, la rotation, l'ordre et Compresser les images.
      - Volet Sélection : un seul volet avec cases à cocher, Tout afficher, Tout masquer, Renommer et déplacement simultané de plusieurs objets. Ledger peut désormais masquer des objets et conserve cet état, leurs noms et leur ordre dans le fichier.
      - Barre d'outils Dessin : mêmes choix de traits, tirets, flèches et ombres que le Ribbon, avec l'élément actif coché. Les flèches sont également accessibles depuis le menu Contour de forme, et la barre d'outils de Ledger comporte un bouton de couleur de trait.
      - Lien hypertexte : Quire peut modifier et supprimer un lien ; Lectern peut créer un lien vers une diapositive.
      - Lectern : boîte de dialogue Police et menu d'interligne de Quire, Collage spécial, Supprimer tous les commentaires et Tout refuser.
      - Quire : Supprimer, Précédent et Suivant pour les commentaires.
    - **Ledger (tableur)** : parité Excel, série 4
      - Outils de graphique : Lignes de projection, Lignes haut-bas, Barres haut-bas et modèles de graphique (`.crtx`) à enregistrer et appliquer.
      - Révision : Permettre aux utilisateurs de modifier des plages (avec mots de passe) et Suivi des modifications pour le classeur ouvert.
      - Données : Connexions et Modifier les liens (changer la source, rompre le lien).
      - Outils de dessin : Modifier la forme. Mise en page : Effets du thème.
    - **Quire (documents)** : parité Word, série 4
      - Références : Ajouter du texte, Note de bas de page suivante, Afficher les notes, Insérer une table des illustrations et Mettre à jour la table.
      - Outils d'image : Corrections, Effets artistiques, Supprimer l'arrière-plan et Disposition d'image.
      - Outils de dessin : Créer un lien permet au texte de se poursuivre d'une zone de texte vers une autre.
      - Menu Aligner dans Mise en page, Outils d'image et Outils de dessin, avec Distribuer.

    **Corrigé**

    - **Lectern (présentations)** : `Tab` passe à la cellule de tableau suivante au lieu d'insérer une tabulation ; les bordures du tableau restent alignées sur le tableau à l'écran ; parcourir une cellule ne crée plus d'entrée à annuler.
    - **Quire (documents)** : les info-bulles des liens hypertexte sont lues et enregistrées ; les liens nouvellement ajoutés s'affichent dans la couleur des liens.
    - **Quire (documents)** : les tirets et pointes de flèche des lignes issues d'anciens documents Word (VML) sont affichés, et les pointes modifiées sont enregistrées.
    - **Quire, Ledger et Lectern** : chaque nouvelle forme reçoit un nom unique, tel que `Rectangle 2`.
    - **Ledger (tableur)** : les formes nouvellement tracées affichent leur ombre, leur halo et les tirets de leur contour avant la réouverture du classeur.
    - **Ledger (tableur)** : parité Excel, série 4
      - Les commentaires conservent leur position, leur taille et leur texte enrichi lors de l'enregistrement du classeur ; les nouveaux s'affichent à côté de leur cellule.
      - Les styles de tableau croisé dynamique `Light 15–28` ressemblent à Excel 2010, et le texte d'en-tête reste à distance du bouton de filtre.
      - Le mode Mise en page affiche des feuilles de papier séparées et assombrit les pages sans contenu à imprimer.
      - Sur les écrans mis à l'échelle, les colonnes ont la largeur définie par Excel, afin que les graphiques et formes couvrent les mêmes cellules.
      - Les modifications apportées à un graphique présent dans le fichier (type, légende ou couleurs) sont enregistrées.
      - Les commentaires sont correctement enregistrés dans les fichiers issus d'autres programmes et dans les feuilles dotées d'une image d'en-tête ou de pied de page.
      - Les boutons de segment utilisent le format numérique du champ ; les formats tels que `.0` conservent les chiffres avant la virgule.
    - **Quire (documents)** : parité Word, série 4
      - Les commentaires se terminant entre des lignes, cellules ou paragraphes de tableau conservent leur plage lors de l'enregistrement.
      - Les documents contenant des zones de texte liées s'ouvrent de nouveau et le texte remplit chaque zone.
      - Le texte déplacé avec le suivi des modifications activé est enregistré comme un déplacement, et non comme une suppression suivie d'une insertion.
      - Le texte dépassant d'une zone de texte est rogné à ses marges intérieures ; les repères de rognage restent derrière les en-têtes.
      - Les polices non installées basculent vers une police à empattements lorsque le document indique qu'il s'agit d'une telle police.
      - Les légendes portent un champ de numérotation, permettant à Word de construire et de mettre à jour les tables des illustrations.
    - **Lectern (présentations)** : parité PowerPoint, série 4
      - Les arcs, cercles et boutons WordArt suivent l'angle défini dans le fichier et conservent la taille de leur texte.
      - Les taquets de tabulation de paragraphe sont lus, disposés et enregistrés ; le texte suivant une puce s'aligne avec ses lignes renvoyées à chaque niveau de plan.
      - Les diagrammes enregistrés sans dessin dimensionnent leur texte selon leur définition de disposition.
      - Les titres, axes et légendes de graphiques utilisent la taille de texte définie pour tout le graphique, ou les valeurs par défaut d'Office (18 pt et 10 pt).
      - Les formes extrudées vues de biais sont éclairées comme dans PowerPoint 2010.
    - **Quire et Ledger** : les graphiques utilisent les mêmes tailles de texte ; les graphiques de Quire mesurent le texte en points.
    - **Correctifs de parité et d'enregistrement inter-suite R1–R3**
      - **Quire (documents)** : séries 1–3 de parité Word couvrant la mise en page, la pagination et l'enregistrement DOCX.
      - **Ledger (tableur)** : séries 1–3 de parité Excel couvrant le rendu, les calculs et l'enregistrement XLSX.
      - **Lectern (présentations)** : séries 1–3 de parité PowerPoint couvrant les dispositions et espaces réservés personnalisés, le rendu et l'enregistrement PPTX.

<a id="release-v1-3-0"></a>

??? note "v1.3.0 · 2026-12-22 · 4 correctifs · 1 maintenance"

    [Voir cette version sur GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v1.3.0)

    **Corrigé**

    - **Quire (documents)** : correctifs de parité de rendu et de mise en page Word issus du craft-diff.
    - **Ledger (tableur)** : correctifs de parité de rendu et de fonctionnalités Excel issus du craft-diff, ainsi que les derniers ajustements de suivi.
    - **Lectern (présentations)** : correctifs de parité de rendu et de fonctionnalités PowerPoint issus du craft-diff, ainsi que les soulignements épais, doubles et composés pendant l'édition du texte.
    - **CI multiplateforme** : correction de tests en échec sur macOS et Windows dans la CI de publication.

    **Maintenance**

    - Mise à jour de `.gitignore`.

<a id="release-v1-2-0"></a>

??? note "v1.2.0 · 2026-12-20 · 1 ajouts · 1 performance · 1 correctifs · 1 docs"

    [Voir cette version sur GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v1.2.0)

    **Ajouté**

    - **Architecture MVC et surface d'agent MCP**
      - Socle Model/Control partagé, session de document, bus de commandes et surface d'agent MCP stdio/localhost.
      - Migration des commandes Ledger, Quire et Lectern vers la couche Control.

    **Performances**

    - **Ledger (tableur)** : accélération du recalcul des formules et correction d'un plantage sur les longs cumuls progressifs.

    **Corrigé**

    - **Tests et CI** : correction de vérifications instables de widgets et de temporisation sur `main`.

    **Documentation**

    - Ajout de la documentation de conception de l'architecture MVC.

<a id="release-v1-1-0"></a>

??? note "v1.1.0 · 2026-12-17 · 1 ajouts · 3 correctifs"

    [Voir cette version sur GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v1.1.0)

    **Ajouté**

    - **Parité d'interface et de barre d'outils MS Office 2010** : résolution des écarts de parité sur l'interface, les actions de barre d'outils et les éléments clés par rapport à MS Office 2010.

    **Corrigé**

    - **Parité de rendu MS Office 2010 (série 2)** : correction des problèmes de rendu de deuxième série dans Quire, Ledger et Lectern.
    - **Menu de débordement de barre d'outils** : affichage du menu déroulant de débordement pour les boutons de barre d'outils masqués.
    - **Disposition de la barre d'état** : maintien du sélecteur de vue et du contrôle de zoom ancrés à droite dans la barre d'état.

<a id="release-v1-0-0"></a>

??? note "v1.0.0 · 2026-12-14 · 3 ajouts · 1 performance · 5 correctifs · 1 maintenance"

    [Voir cette version sur GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v1.0.0)

    Première version 1.0.0 d'ATBOffice, achevant la phase 14 de parité complète de la suite, la localisation, la mise à jour automatique et l'optimisation des performances dans Quire, Ledger et Lectern.

    **Ajouté**

    - **Mise à jour automatique** : prise en charge multiplateforme de la mise à jour automatique via `latest.json` de GitHub Releases.
    - **Localisation (i18n)**
      - Option « suivre la langue du système » par défaut.
      - Finalisation des catalogues espagnol (`es`) et russe (`ru`), ainsi que la localisation des boutons standard Qt, des libellés d'actions et des chaînes d'interface non traduites.
    - **Reproduire la mise en forme et polices** : un double-clic sur Reproduire la mise en forme le maintient actif jusqu'à `Échap` ou un autre clic dans Quire, Ledger et Lectern ; les listes de polices affichent les polices installées.

    **Performances**

    - **Quire (traitement de texte)** : pagination incrémentale par ajout en fin de document et mise en cache des propriétés de paragraphe résolues.

    **Corrigé**

    - **Shell et interface**
      - Boîte de dialogue unifiée `Help -> About ATBOffice` dans toutes les fenêtres.
      - Un échec d'ouverture ne laisse aucune fenêtre vide et un fichier déjà ouvert est mis au premier plan ; les brouillons d'enregistrement automatique sont sérialisés hors du thread d'interface puis renommés en place ; chaque raccourci a une signification unique par éditeur et Ledger adopte les touches Excel de remplissage, d'insertion et d'affichage ; chaque exception interceptée est journalisée ou expliquée ; les fichiers déposés s'ouvrent dans leur propre éditeur et la boîte de dialogue Ouvrir liste tous les types ; les boîtes de dialogue suivent le thème, un changement de thème atteint chaque fenêtre, chaque éditeur dispose de son propre format d'enregistrement par défaut et les erreurs d'ouverture sont traduites ; les vérifications de mise à jour s'exécutent une à la fois, une version peut être ignorée et l'absence de nouvelle version n'est pas considérée comme une erreur.
    - **Quire (documents)**
      - Mise en page mixte texte-image et interaction avec les objets.
      - Fidélité des dessins DOCX et presse-papiers enrichi.
      - Commandes de mise en forme, état de la barre d'outils et navigation.
    - **Ledger (tableur)**
      - Exactitude des données, annulation et fidélité des fichiers à l'aller-retour.
      - Édition, navigation, feuilles et commandes.
    - **Lectern (présentations)**
      - Sécurité des données, routage des vues et exactitude des commandes.
      - Parité d'édition des diapositives, formes et textes.
    - **Parité de rendu inter-suite**
      - Parité de rendu MS Office 2010 dans Quire, Ledger et Lectern.

    **Documentation et maintenance**

    - Ajout de l'audit des points d'entrée d'interface de la phase 14, de la carte des jalons GitHub et ajout du cache `.claude` à la liste d'exclusion.

<a id="release-v0-9-0"></a>

??? note "v0.9.0 · 2026-12-09 · 7 changements"

    [Voir cette version sur GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v0.9.0)

    **Modifié**

    - feat(ui) : ajout du thème Apple Modern HIG, des icônes HiDPI et refonte de la mise en page anti-débordement
    - Étape 0 : corrections de plantages, intégrité des données et renforcement du noyau partagé
    - Quire Étape 1 : parité approfondie d'édition, habillage, tableaux, révision et mise en page
    - Quire Étape 1 (suite) — Format automatique de tableau, notes de fin, collage HTML, blocs de fusion
    - Ledger Étape 2 — intégrité des formules, édition, graphiques, objets, outils de données, protection et annulation
    - Étape 3 : parité industrielle de Lectern (PowerPoint)
    - Étape 4 : fidélité DrawingML/EMF, branchement des paramètres globaux et transparence de l'interface

<a id="release-v0-8-0"></a>

??? note "v0.8.0 · 2026-12-06 · 2 ajouts · 1 correctifs · 1 docs · 1 maintenance"

    [Voir cette version sur GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v0.8.0)

    **Ajouté**

    - **Paramètres de thème et d'interface**
      - Unification des boîtes de dialogue de thème Luna et Suite en une seule boîte de dialogue de paramètres.
      - Découplage de la palette de couleurs du thème et du style de disposition de l'interface.
    - **Outils d'assurance qualité et de diff visuel**
      - Ajout de suites d'assurance qualité pour les actions d'édition DOCX/XLSX/PPTX et correction des lacunes fonctionnelles et d'aller-retour découvertes.
      - Ajout du runner de diff visuel `big_files` et du script de capture d'écran de l'interface anglaise avec images d'aperçu.

    **Corrigé**

    - **Rendu et parité**
      - Unification des métriques de rendu sans hinting et repli Helvetica sous Windows dans Quire.
      - Alignement de la parité de rendu PPTX/DOCX/XLSX.
      - Peaufinage du rendu de l'interface anglaise pour les captures d'écran et renforcement de l'isolation de capture.

    **Documentation**

    - Séparation du README en version anglaise par défaut et chinois simplifié, ajout des versions bilingues anglais/chinois de `CONTRIBUTING` et `LICENSE-COMMERCIAL`, et déplacement des documents secondaires bilingues dans `docs/` avec mise à jour des liens relatifs.

    **Maintenance**

    - Remplacement des anciens documents supprimés par des fixtures générées et synchronisation de `expectations.json`, mise à jour du test de visibilité du menu `pageSetup` et exclusion des fixtures de documents invalides.

<a id="release-v0-7-0"></a>

??? note "v0.7.0 · 2026-12-02 · 4 changements"

    [Voir cette version sur GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v0.7.0)

    **Modifié**

    - Unification du curseur, de la résolution DPI d'écran et de la géométrie visuelle des lignes dans Quire
    - Parité des en-têtes/pieds de page, de l'héritage de styles et des décorations de paragraphe dans Quire
    - Fidélité du rendu des tableaux et parité de pagination multi-sections dans Quire
    - Parité de mise en page OOXML avancée et finitions visuelles dans Quire

<a id="release-v0-6-0"></a>

??? note "v0.6.0 · 2026-11-30 · Maintenance et améliorations progressives"

    [Voir cette version sur GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v0.6.0)

    Maintenance et améliorations progressives. [Voir le diff complet des commits sur GitHub](https://github.com/aitobox/ATBOffice/compare/v0.5.0...v0.6.0).

<a id="release-v0-5-0"></a>

??? note "v0.5.0 · 2026-11-29 · Maintenance et améliorations progressives"

    [Voir cette version sur GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v0.5.0)

    Maintenance et améliorations progressives. [Voir le diff complet des commits sur GitHub](https://github.com/aitobox/ATBOffice/compare/v0.4.0...v0.5.0).

<a id="release-v0-4-0"></a>

??? note "v0.4.0 · 2026-11-29 · Maintenance et améliorations progressives"

    [Voir cette version sur GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v0.4.0)

    Maintenance et améliorations progressives. [Voir le diff complet des commits sur GitHub](https://github.com/aitobox/ATBOffice/compare/v0.3.0...v0.4.0).

<a id="release-v0-3-0"></a>

??? note "v0.3.0 · 2026-11-28 · Maintenance et améliorations progressives"

    [Voir cette version sur GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v0.3.0)

    Maintenance et améliorations progressives. [Voir le diff complet des commits sur GitHub](https://github.com/aitobox/ATBOffice/compare/v0.2.0...v0.3.0).

<a id="release-v0-2-0"></a>

??? note "v0.2.0 · 2026-11-26 · Première version publique"

    [Voir cette version sur GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v0.2.0)

    Première version publique d'ATBOffice — établissant la suite bureautique de bureau multiplateforme Python 3.12 / PySide6 autour de **Quire**, **Ledger** et **Lectern**.

    **Points forts**

    - **Socle de la suite** : architecture PySide6 multiplateforme prenant en charge Windows, macOS et Linux, avec `ActionRegistry` unifié, répartition native de la barre de menus macOS, palette Office 2003 Luna et aperçus du Centre de démarrage.
    - **OOXML sans perte et chiffrement** : moteur d'empaquetage OPC incrémental sans perte respectant strictement l'ordre du schéma XML (`lxml`), chiffrement/déchiffrement AES ECMA-376 Agile et Standard (`msoffcrypto-tool`) et enregistrements atomiques renforcés.
    - **Ledger (tableur)** : analyseur lexical de formules, analyseur AST à précédence de Pratt, recalcul topologique DAG avec détection de cycles et calcul itératif, bibliothèque centrale de fonctions de feuille de calcul, tableaux dynamiques, références structurées, grille virtualisée, plan, volets fractionnés et prise en charge de l'ancien format `.xls`.
    - **Quire (traitement de texte)** : moteur de mise en page et de pagination, modes d'affichage, suivi des modifications, édition d'objets flottants, rendu des en-têtes/pieds de page et boîtes de dialogue de mise en forme connectées.
    - **Lectern (présentations)** : éditeur de diapositives, fiabilisation du cycle de vie de la scène, aperçus en direct, minutage de répétition et fidélité visuelle des graphiques 3D et diagrammes SmartArt.
    - **Fonctionnalités de productivité partagées** : historique annuler/rétablir borné par document avec listes déroulantes, aperçu avant impression unifié (`QPrinter`), insertion partagée de Cliparts/WordArt et presse-papiers multi-éléments avec collage d'images.

    Pour l'historique complet des commits et pull requests de cette version initiale, consultez la [page de version GitHub pour v0.2.0](https://github.com/aitobox/ATBOffice/releases/tag/v0.2.0).

---

Vous cherchez les installateurs ou l'historique complet des commits ? Rendez-vous sur [GitHub Releases](https://github.com/aitobox/ATBOffice/releases) ou consultez [Téléchargement et installation](download.md) pour les instructions de mise à jour par plateforme.
