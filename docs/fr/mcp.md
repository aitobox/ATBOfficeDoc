# Utiliser ATBOffice avec des assistants IA (MCP)

ATBOffice intègre un pont local appelé **MCP** (*Model Context Protocol*). Une fois activé, les applications IA que vous utilisez déjà — telles que **Claude Desktop**, **Cursor**, **Antigravity** ou **Claude Code** — peuvent lire, rédiger, mettre en forme et exporter vos fichiers Word (`.docx`), Excel (`.xlsx`) et PowerPoint (`.pptx`) directement sur votre ordinateur, comme un collègue attentif assis à côté de vous.

- **Désactivé tant que vous ne l'activez pas** — rien ne tourne en arrière-plan tant que vous ne cliquez pas sur **Démarrer**.
- **Suivez chaque modification en direct et annulez à tout moment** — les modifications apparaissent directement à l'écran dans **Quire**, **Ledger** ou **Lectern**, et appuyer sur `Ctrl+Z` (`Cmd+Z` sur macOS) les annule exactement comme votre propre saisie.
- **Rien de plus à installer** — il est déjà intégré dans les téléchargements standard **macOS (DMG)**, **Windows** et **Linux**.

> [!NOTE]
> La version **Mac App Store** s'exécute dans le bac à sable App Sandbox d'Apple et ne peut pas inclure MCP en local. Sur macOS, téléchargez l'image DMG directe notariée depuis [Télécharger et installer](download.md) pour utiliser cette fonctionnalité. *(Si vous exécutez ATBOffice depuis les sources Python, installez une fois l'extra optionnel avec `python -m pip install -e ".[mcp]"`.)*

---

## Deux usages au quotidien

| Usage | Idéal pour | Ce que vous voyez |
| :--- | :--- | :--- |
| **1. Co-éditer en direct** *(Recommandé pour débuter)* | Peaufiner un document, ajouter un tableau ou styliser des diapositives sous vos yeux | Chaque changement apparaît directement dans votre fenêtre ATBOffice ouverte — appuyez sur `Ctrl+Z` / `Cmd+Z` s'il ne vous convient pas. |
| **2. Traitement par lots en arrière-plan** | Convertir un dossier entier en PDF ou résumer plusieurs classeurs d'un coup | Travaille discrètement en arrière-plan sans ouvrir de fenêtres, puis enregistre les fichiers terminés. |

Vous n'avez besoin de le configurer **qu'une seule fois** avec le **mode Intelligent** — ATBOffice choisit automatiquement le bon mode pour vous (modifie vos fenêtres ouvertes quand ATBOffice est lancé avec MCP activé, ou traite les fichiers directement lorsqu'il est fermé).

---

## Configuration pas à pas (3 étapes simples)

Vous n'avez aucune commande à mémoriser ni de fichier complexe à rédiger à partir de zéro — la **Console MCP** intégrée d'ATBOffice génère exactement le texte à copier-coller.

### Étape 1 : Activer le serveur MCP dans ATBOffice

1. Ouvrez ATBOffice et cliquez sur **Outils → Console Assistant IA (MCP)…** (ou cliquez sur le petit indicateur **MCP** dans le coin inférieur droit de n'importe quelle fenêtre).
2. Cliquez sur **Démarrer le serveur MCP** en haut à droite.
3. Vérifiez la ligne d'état en haut à gauche — dès que vous voyez le point bleu et `Listening on http://127.0.0.1:7345/mcp`, le serveur est prêt.

*(Astuce : deux cases à cocher facultatives figurent juste sous la ligne d'état.)*

- **Démarrer automatiquement avec ATBOffice** — cochez cette case si vous utilisez souvent des assistants IA afin de ne pas cliquer sur **Démarrer** à chaque ouverture.
- **Restreindre aux seuls documents actuellement ouverts** — cochez cette case pour plus de tranquillité d'esprit. Votre application IA ne pourra alors toucher qu'aux documents déjà ouverts à l'écran et ne pourra ouvrir, créer ni écraser aucun autre fichier sur votre ordinateur.

---

### Étape 2 : Connecter votre application IA (Méthode 1 ou Méthode 2)

Dans la majorité des cas, choisissez la **Méthode 1**. N'utilisez la **Méthode 2** que si votre application IA demande expressément une URL web locale.

#### Méthode 1 : Configuration standard d'application *(Recommandée — Compatible avec Claude Desktop, Cursor, Antigravity et Claude Code)*

1. Dans la **Console Assistant IA (MCP)**, cliquez sur l'onglet **Configuration client**.
2. Dans la liste déroulante **Client**, sélectionnez votre application IA (par exemple **Claude Desktop**).
3. Gardez la première option sélectionnée : **Mode intelligent : modifie les documents ouverts à l'écran ou travaille directement sur les fichiers lorsque ATBOffice n'est pas lancé**.
4. Cliquez sur **Tester la connexion** en bas — vérifiez qu'elle affiche **`Connected. Tools available: 15`**.
5. Cliquez sur **Copier** en bas à gauche.
6. Regardez la ligne juste au-dessus de la zone de texte : elle indique exactement quel fichier ouvrir (consultez l'onglet correspondant à votre système d'exploitation ci-dessous). Ouvrez ce fichier dans n'importe quel éditeur de texte, collez le texte copié et enregistrez-le.

![Console Assistant IA (MCP) ATBOffice présentant la configuration client stdio pour Claude Desktop](/guide/assets/images/mcp-console-client-claude.png)
*Suivez la console de haut en bas : vérifiez le point bleu `Listening on...` (1), sélectionnez **Claude Desktop** et **Smart mode** (2), confirmez **`Connected. Tools available: 15`** avec **Test Connection** (3), puis cliquez sur **Copy** (4). (La disposition et les boutons sont identiques sous Windows et Linux — cliquer sur **Copy** insère automatiquement le bon chemin pour votre machine.)*

Choisissez votre système d'exploitation ci-dessous pour consulter les emplacements de fichiers, exemples JSON et conseils spécifiques (un seul changement bascule tous les onglets de plateforme de cette page) :

=== "macOS"

    **Emplacements des fichiers de configuration**

    - **Claude Desktop** : `~/Library/Application Support/Claude/claude_desktop_config.json`
    - **Cursor** : `~/.cursor/mcp.json`
    - **Antigravity** : `~/.gemini/antigravity/mcp_config.json`

    **Exemple de configuration JSON**

    ```json
    {
      "mcpServers": {
        "atboffice": {
          "command": "/Applications/ATBOffice.app/Contents/MacOS/atboffice_launcher",
          "args": [
            "--mcp"
          ]
        }
      }
    }
    ```

    **Commande Claude Code en une ligne**

    ```bash
    claude mcp add --scope user atboffice -- /Applications/ATBOffice.app/Contents/MacOS/atboffice_launcher --mcp
    ```

    !!! important "Remarques macOS"

        Cliquer sur **Copy** dans la console insère toujours automatiquement le bon chemin. Si vous le saisissez manuellement, utilisez impérativement `/Applications/ATBOffice.app/Contents/MacOS/atboffice_launcher` (le véritable `CFBundleExecutable` de l'application). N'utilisez **pas** `.../Contents/MacOS/ATBOffice` — sur un volume APFS insensible à la casse, il pointe vers le lien symbolique de données `../Resources/atboffice` et échoue avec `PermissionError: [Errno 13] Permission denied`. Notez également que la version **Mac App Store** s'exécute dans l'App Sandbox d'Apple sans MCP local ; utilisez le DMG notarié depuis [Télécharger et installer](download.md) à la place.

=== "Windows"

    **Emplacements des fichiers de configuration**

    - **Claude Desktop** : `%APPDATA%\Claude\claude_desktop_config.json` (généralement `C:\Users\<YourName>\AppData\Roaming\Claude\claude_desktop_config.json` — saisissez `%APPDATA%\Claude` dans la barre d'adresse de l'Explorateur de fichiers pour l'ouvrir)
    - **Cursor** : `%USERPROFILE%\.cursor\mcp.json`
    - **Antigravity** : `%USERPROFILE%\.gemini\antigravity\mcp_config.json`

    **Exemple de configuration JSON** (remplacez par le dossier où vous avez extrait l'archive ZIP portable, par exemple `%LOCALAPPDATA%\ATBOffice` ou `D:\Apps\ATBOffice`)

    ```json
    {
      "mcpServers": {
        "atboffice": {
          "command": "C:\\Users\\<YourName>\\AppData\\Local\\ATBOffice\\atboffice.exe",
          "args": [
            "--mcp"
          ]
        }
      }
    }
    ```

    **Commande Claude Code en une ligne** (PowerShell / Invite de commandes)

    ```powershell
    claude mcp add --scope user atboffice -- "C:\Users\<YourName>\AppData\Local\ATBOffice\atboffice.exe" --mcp
    ```

    !!! note "Remarques Windows"

        - Les barres obliques inverses dans un fichier JSON doivent être doublées (`\\`). Cliquer sur **Copy** dans la Console MCP les échappe automatiquement.
        - Si vous utilisez l'édition portable `.zip` et déplacez le dossier extrait, rouvrez la Console MCP et cliquez de nouveau sur **Copy** pour mettre le chemin à jour ; l'installateur `.exe` utilise un dossier d'installation fixe.
        - Si Windows SmartScreen affiche *« Windows a protégé votre ordinateur »* au premier lancement, vérifiez l'empreinte SHA-256 comme indiqué dans [Télécharger et installer](download.md), puis cliquez sur **Informations complémentaires → Exécuter quand même**.

=== "Linux"

    **Emplacements des fichiers de configuration**

    - **Claude Desktop** : `~/.config/Claude/claude_desktop_config.json`
    - **Cursor** : `~/.cursor/mcp.json`
    - **Antigravity** : `~/.gemini/antigravity/mcp_config.json`

    **Chemin de l'exécutable selon la méthode d'installation**

    - Gestionnaire de paquets (`apt` / `dnf` / `zypper` / AUR — `.deb`, `.rpm`, `atboffice-bin`) : `/usr/bin/atboffice`
    - **AppImage** portable : `/path/to/ATBOffice-<version>-linux-x86_64.AppImage` (la console enregistre le chemin du fichier `.AppImage` lui-même, et non le répertoire de montage temporaire)
    - Archive **`.tar.gz`** portable : `/path/to/ATBOffice-<version>-linux-x86_64/bin/atboffice`

    **Exemple de configuration JSON** (exemple gestionnaire de paquets ; remplacez par le chemin ci-dessus pour AppImage ou `.tar.gz`)

    ```json
    {
      "mcpServers": {
        "atboffice": {
          "command": "/usr/bin/atboffice",
          "args": [
            "--mcp"
          ]
        }
      }
    }
    ```

    **Commande Claude Code en une ligne** (remplacez par votre chemin absolu pour AppImage ou `.tar.gz`)

    ```bash
    claude mcp add --scope user atboffice -- /usr/bin/atboffice --mcp
    ```

    !!! note "Remarques Linux"

        Si vous utilisez une **AppImage**, assurez-vous qu'elle est exécutable (`chmod +x`). Si vous passez à une nouvelle version portant un autre nom de fichier ou si vous déplacez le fichier, rouvrez la Console MCP et cliquez de nouveau sur **Copy**. Si votre système ne dispose pas de FUSE 2 (`libfuse2` / `libfuse2t64`), privilégiez le dépôt officiel de paquets (`.deb` / `.rpm`) ou l'archive portable `.tar.gz`.

> [!TIP]
> **Votre fichier de configuration contient déjà d'autres outils ?** Ne les supprimez pas — collez simplement le bloc `"atboffice": { ... }` à l'intérieur de la section `"mcpServers": { ... }` existante (n'oubliez pas la virgule `,` entre les entrées).

---

#### Méthode 2 : Configuration par URL locale (`Streamable HTTP`)

Utilisez cette option **uniquement** si votre application IA demande une URL HTTP et un jeton au lieu d'une commande d'application locale.

1. Gardez le serveur MCP actif (depuis l'Étape 1).
2. Dans l'onglet **Configuration client**, sélectionnez **Streamable HTTP** dans la liste déroulante **Client**.
3. Cliquez sur **Copy** et collez les réglages dans la configuration MCP HTTP de votre application IA.
4. Cliquez sur **Test Connection** pour vérifier l'affichage **`Connected. Tools available: 15`**.

![Console Assistant IA (MCP) ATBOffice présentant la configuration client Streamable HTTP](/guide/assets/images/mcp-console-client-http.png)
*Choisir **Streamable HTTP** génère une adresse locale (`http://127.0.0.1:7345/mcp`) ainsi qu'un jeton de sécurité à usage unique. Remarquez le rappel juste au-dessus du champ : **recopiez ces paramètres à chaque redémarrage du serveur MCP**.*

À titre de référence, la configuration générée ressemble à ceci :

```json
{
  "mcpServers": {
    "atboffice": {
      "type": "http",
      "url": "http://127.0.0.1:7345/mcp",
      "headers": {
        "Authorization": "Bearer <paste-token-from-ATBOffice>"
      }
    }
  }
}
```

Parce qu'ATBOffice génère un **tout nouveau jeton de sécurité à chaque démarrage du serveur MCP** pour votre protection, la **Méthode 1** est nettement plus simple au quotidien (aucun besoin de recoller après un redémarrage).

---

### Étape 3 : Redémarrez votre application IA et essayez votre première demande

1. **Quittez complètement puis rouvrez** votre application IA (afin qu'elle lise le nouveau fichier de configuration).
2. Ouvrez n'importe quel fichier `.docx`, `.xlsx` ou `.pptx` dans ATBOffice.
3. Envoyez un message simple dans votre application IA pour tester — essayez l'un de ceux-ci :

- **Vérifier la connexion :** *« Quels documents sont actuellement ouverts dans ATBOffice ? »*
- **Modifier un rapport en direct (Quire) :** *« Dans mon rapport ouvert, colore le 3e paragraphe en rouge et ajoute un tableau récapitulatif à la fin. »*
- **Convertir des fichiers en arrière-plan :** *« Convertis chaque fichier `.docx` de `/Users/me/Desktop/reports` en PDF. »*

> [!TIP]
> Chaque fois que vous demandez à l'IA d'ouvrir, de convertir ou d'enregistrer un fichier qui n'est pas déjà ouvert, indiquez le **chemin complet du dossier** (par exemple `/Users/me/Desktop/reports` sur macOS, `C:\Users\me\Desktop\reports` sur Windows ou `/home/me/Desktop/reports` sur Linux), car votre application IA peut utiliser un dossier par défaut différent d'ATBOffice.

---

## Exemple concret : transformer un diaporama de 20 slides sur une fête en un tout nouveau thème

Pour illustrer son usage au quotidien, voici un exemple réel : vous disposez déjà d'une présentation de 20 diapositives bien conçue sur la **fête de la Mi-Automne** (`传统节日中秋节民俗介绍PPT模板.pptx`) avec des mises en page et animations soignées, et vous souhaitez réutiliser son design pour une toute nouvelle présentation sur la **Fête nationale** (`欢度国庆节主题介绍.pptx`) — **sans toucher au fichier d'origine**.

Réaliser ce travail à la main (réécrire 20 diapositives, trouver des illustrations assorties, détourer les fonds blancs et réajuster l'alignement) prend généralement des heures. Avec ATBOffice MCP, quelques messages en langage naturel suffisent :

1. **Ouvrez votre modèle et vérifiez que l'IA le voit**

   Ouvrez la présentation originale de la Mi-Automne dans ATBOffice avec le serveur MCP actif, puis envoyez une simple vérification :

   > *« Connecte-toi à ATBOffice MCP et dis-moi quels documents sont actuellement ouverts. »*

   L'IA indique immédiatement le nom de fichier et l'emplacement exacts, confirmant que la connexion est active.

2. **Indiquez ce qu'il faut changer et répondez à quelques choix rapides**

   Exprimez votre objectif naturellement :

   > *« Utilise ceci comme modèle pour créer un nouveau PPTX en changeant le thème de la fête de la Mi-Automne vers la Fête nationale. »*

   Plutôt que de deviner à l'aveugle, l'IA lit d'abord les 20 diapositives, repère les éléments de calligraphie ainsi que les illustrations de lapin/gâteau de lune, et pose 3 rapides questions à choix multiples : **le degré de remplacement des visuels**, **le style de rédaction souhaité** (par exemple une introduction culturelle générale) et **l'emplacement d'enregistrement de la nouvelle copie**. Il suffit de sélectionner vos réponses.

3. **Regardez la nouvelle présentation se construire, se vérifier et s'enregistrer**

   L'IA crée une copie et ouvre une **toute nouvelle fenêtre Lectern** pour `欢度国庆节主题介绍.pptx`, laissant votre modèle d'origine intact. Sous vos yeux, les 20 diapositives se transforment :

   - La calligraphie de couverture passe du titre de la Mi-Automne à **« 欢度国庆 »**, sur fond de nuages rouge-or chaleureux et d'une discrète silhouette de Tiananmen ;
   - Chaque illustration de lapin et de gâteau de lune est remplacée par un visuel assorti sur fond transparent consacré à la Fête nationale (Tiananmen et pilier Huabiao, lanternes et colombe de la paix, grande corbeille de fleurs, familles en fête et feux d'artifice, Grande Muraille et train à grande vitesse) ;
   - Les textes des 20 diapositives sont réécrits autour de trois chapitres cohérents (**Origine et histoire**, **Étapes clés et réalisations** et **Célébrations à travers la Chine**).

   Mieux encore, l'IA exporte automatiquement un aperçu pour inspecter elle-même chaque diapositive — repérant et corrigeant les lignes de séparation qui traversent du texte, les illustrations qui recouvrent des libellés et les retours à la ligne maladroits avant d'enregistrer le fichier final.

![Capture côte à côte d'ATBOffice Lectern : nouvelle présentation de la Fête nationale à gauche et modèle original de la Mi-Automne intact à droite](/guide/assets/images/mcp-case-ppt-theme-swap.jpg)
*Résultat côte à côte : la nouvelle présentation de la Fête nationale (`欢度国庆节主题介绍.pptx`) apparaît à gauche, tandis que le modèle original de la Mi-Automne reste totalement intact à droite. Vous pouvez appuyer sur `Ctrl+Z` / `Cmd+Z` à tout moment ou demander à l'IA d'ajuster une diapositive précise.*

> [!TIP]
> **3 astuces rapides pour débuter**
>
> - **Demandez d'abord à l'IA d'observer :** Commencez par *« Quels documents ai-je ouverts ? »* afin d'être certain qu'elle cible le bon fichier avant de modifier.
> - **Protégez votre fichier d'origine :** Dites *« utilise ceci comme modèle et crée un nouveau fichier »* pour que l'IA travaille sur une copie dans une nouvelle fenêtre sans toucher à l'original.
> - **Demandez des retouches par numéro de diapositive :** Dites *« fais un retour à la ligne sur le titre de la diapositive 6 »* ou *« réduis les deux images de la diapositive 18 afin qu'elles ne recouvrent pas les libellés »* — aucun ajustement manuel au pixel près.

---

## Suivre et annuler les actions de l'IA

Vous gardez en permanence le contrôle sur vos documents :

- **Barre d'état en bas à droite** — jetez un œil dans le coin de n'importe quelle fenêtre ATBOffice à tout moment :
  - `MCP is off` — désactivé (cliquez pour ouvrir la console).
  - En cours d'exécution avec numéro de port (p. ex. `7345`) — actif et en attente de votre application IA.
  - `AI assistant connected` — votre application IA est connectée.
  - `AI assistant is editing` / `The AI assistant is running: <command>` — affiche l'action exacte en cours d'exécution.
- **Annuler normalement** — une modification de l'IA ne vous convient pas ? Appuyez simplement sur **`Ctrl+Z`** (ou **`Cmd+Z`** sur macOS) directement dans le document.
- **Dans la Console MCP (3 onglets)** :
  - **Journal de communication** — une liste claire de chaque action effectuée par votre IA, avec l'heure et le résultat. Cliquez sur **Charger l'historique** pour consulter les sessions précédentes (y compris en arrière-plan), ou cliquez sur **Annuler cette étape** pour annuler la dernière modification de l'IA en un clic.
  - **Configuration client** — revenez ici à tout moment pour copier les extraits de configuration ou cliquer sur **Tester la connexion**.
  - **Documents ouverts** — voyez chaque document accessible à l'IA et basculez directement vers sa fenêtre (ou ouvrez à l'écran un fichier en arrière-plan).

---

## Sécurité et confidentialité

- **Désactivé par défaut :** Rien n'écoute tant que vous n'avez pas cliqué sur **Démarrer le serveur MCP**.
- **Uniquement cet ordinateur :** Le serveur n'accepte que les connexions provenant de votre propre machine (`127.0.0.1`) avec un nouveau jeton aléatoire généré à chaque démarrage — les autres ordinateurs sur votre Wi-Fi ne peuvent pas se connecter.
- **Verrou facultatif « documents ouverts uniquement » :** Cochez **Restreindre aux seuls documents actuellement ouverts** si vous ne souhaitez jamais que l'IA ouvre, crée ou écrive d'autres fichiers sur le disque.
- **Pas d'écrasement ni de perte accidentelle :** L'IA ne peut ni fermer un document contenant des modifications non enregistrées, ni remplacer un fichier existant sans instruction explicite, et les fichiers protégés par mot de passe restent protégés lors de l'enregistrement.
- **Journal local privé :** Les journaux d'actions restent dans `~/.atboffice/logs/mcp-history.jsonl` (`%USERPROFILE%\.atboffice\logs\mcp-history.jsonl` sous Windows ; lisibles uniquement par votre compte, plafonnés à ~15 Mo). Les mots de passe et jetons sont automatiquement masqués par `"***"`.
- **Aucun cloud ATBOffice :** ATBOffice lui-même n'envoie aucune donnée sur Internet. Gardez simplement à l'esprit que le texte lu par votre assistant IA est transmis au fournisseur de cette IA selon sa propre politique de confidentialité.

---

## Questions fréquentes et correctifs rapides

| Problème / Message | Solution simple |
| :--- | :--- |
| `PermissionError: [Errno 13] Permission denied` sur macOS | Votre configuration pointe vers `.../Contents/MacOS/ATBOffice` au lieu du véritable lanceur. Remplacez `command` par `/Applications/ATBOffice.app/Contents/MacOS/atboffice_launcher` (ou cliquez sur **Copy** dans **Client Setup**). |
| Windows : erreur d'analyse JSON ou `atboffice.exe` introuvable | Vérifiez que les barres obliques inverses dans le JSON sont doublées (`\\`) et que vous n'avez pas déplacé le dossier portable — cliquer de nouveau sur **Copy** dans la Console MCP reste le plus simple. |
| Linux : AppImage ne se connecte plus après mise à jour, ou erreur de permission / FUSE | Cliquez de nouveau sur **Copy** dans la Console MCP si le nom de fichier versionné a changé ; vérifiez `chmod +x` ; si FUSE 2 manque, préférez `.deb` / `.rpm` ou `.tar.gz`. |
| L'IA dit qu'elle ne voit pas ma fenêtre ouverte | Assurez-vous d'avoir cliqué sur **Start MCP Server** dans ATBOffice *avant* de vous connecter, puis redémarrez ou reconnectez complètement votre application IA. |
| Streamable HTTP ne fonctionne plus après redémarrage d'ATBOffice | Le jeton de sécurité change à chaque démarrage. Cliquez de nouveau sur **Copy** dans l'onglet **Client Setup** et mettez à jour votre application IA — ou passez à la **Méthode 1** pour ne plus avoir à recopier. |
| `The ATBOffice desktop MCP server is no longer reachable` | ATBOffice a été fermé (ou MCP arrêté) en cours de discussion. Par sécurité, l'IA s'interrompt plutôt que de modifier à votre insu. Relancez MCP puis reconnectez votre application IA. |
| `MCP did not start` / Port `7345` déjà utilisé | Une autre application utilise déjà le port `7345`. Choisissez un autre numéro dans le champ **Port** (p. ex. `7346`) puis cliquez de nouveau sur **Start MCP Server**. |
| `permission_denied` | **Restreindre aux seuls documents actuellement ouverts** est activé. Ouvrez d'abord le fichier dans ATBOffice ou décochez cette option. |
| `file_exists` | L'IA a tenté d'écraser un fichier existant. Demandez-lui un nouveau nom de fichier ou confirmez explicitement l'écrasement. |
| `password_required` | Le fichier est verrouillé par mot de passe. Ouvrez-le et déverrouillez-le d'abord dans ATBOffice (ou transmettez le mot de passe à l'IA pour `open_document`). |
| `stale_revision` | Vous avez saisi du texte dans le document en même temps que l'IA. Demandez-lui simplement de relire le document et de réessayer. |
| `no_gui` sur `show_document` | L'IA s'exécute en mode arrière-plan sans fenêtre. Lancez d'abord l'application de bureau ATBOffice et activez MCP. |
| `The MCP component is not installed` / `McpUnavailableError` | Survient uniquement lors de l'exécution depuis les sources Python sans l'extra installé. Exécutez `python -m pip install -e ".[mcp]"`. |
| Toujours bloqué ? | Lancez avec `--mcp --log-level DEBUG` dans un terminal pour voir les erreurs détaillées : `/Applications/ATBOffice.app/Contents/MacOS/atboffice_launcher --mcp --log-level DEBUG` sur macOS, `atboffice.exe --mcp --log-level DEBUG` sur Windows, ou `atboffice --mcp --log-level DEBUG` sur Linux / source. |

---

## Référence avancée *(Pour utilisateurs avancés et développeurs)*

Tout ce qui précède suffit largement au quotidien. Cette section regroupe les détails techniques si vous construisez des scripts, des pipelines d'automatisation ou des clients MCP personnalisés.

### Mode headless pur et alias CLI

Pour garantir qu'un client IA ne se connecte jamais à une fenêtre ouverte (pour des scripts d'automatisation par lots), ajoutez `--headless` :

=== "macOS"

    ```json
    {
      "mcpServers": {
        "atboffice-headless": {
          "command": "/Applications/ATBOffice.app/Contents/MacOS/atboffice_launcher",
          "args": [
            "--mcp",
            "--headless"
          ]
        }
      }
    }
    ```

=== "Windows"

    ```json
    {
      "mcpServers": {
        "atboffice-headless": {
          "command": "C:\\Users\\<YourName>\\AppData\\Local\\ATBOffice\\atboffice.exe",
          "args": [
            "--mcp",
            "--headless"
          ]
        }
      }
    }
    ```

=== "Linux"

    ```json
    {
      "mcpServers": {
        "atboffice-headless": {
          "command": "/usr/bin/atboffice",
          "args": [
            "--mcp",
            "--headless"
          ]
        }
      }
    }
    ```

Sur les installations par paquets Linux ou depuis les sources Python (lorsque les commandes sont dans `PATH`), vous pouvez aussi exécuter directement l'alias CLI `atboffice-mcp` et pré-ouvrir des fichiers au démarrage :

```bash
atboffice-mcp report.docx financials.xlsx
```

### Outils, ressources et découverte des commandes

Plutôt que de charger 271 schémas d'outils distincts dans le contexte du modèle IA, ATBOffice expose **15 outils génériques** et **2 ressources en lecture seule**. Un assistant découvre les commandes d'édition à la demande :

```text
open_document / list_sessions  →  list_commands  →  describe_command  →  execute_command
```

Actuellement, **271 commandes de la couche Control** sont enregistrées entre les trois éditeurs (**Quire :** 94 · **Ledger :** 93 · **Lectern :** 84).

| Outil | Rôle |
| :--- | :--- |
| `list_sessions` | Lister tous les documents ouverts (headless ou en fenêtre) avec `session_id`, `kind`, `path`, `revision`, `dirty`, `has_window` et l'état annuler/rétablir. |
| `open_document` | Ouvrir un document depuis le disque (avec `password` et `read_only` facultatifs). Retourne la session en direct s'il est déjà ouvert dans une fenêtre. |
| `create_document` | Créer un document vierge `writer`, `spreadsheet` ou `presentation` (avec possibilité d'associer un chemin d'enregistrement ou d'ouvrir une fenêtre via `show=true`). |
| `show_document` | Associer une fenêtre graphique à une session headless ouverte pour la visualisation et la co-édition en direct. |
| `read_document_overview` | Récupérer un résumé structurel (titres/tableaux, feuilles/plages utilisées ou titres/formes de diapositives) ainsi que la sélection active dans l'éditeur. |
| `save_document` | Enregistrer un document vers son chemin actuel ou un nouveau chemin (en préservant le chiffrement et les parties OOXML non modélisées). |
| `export_document` | Convertir ou exporter une session ouverte en PDF, pages/diapositives PNG ou tout format pris en charge (`.docx`, `.rtf`, `.html`, `.md`, `.txt`, `.xlsx`, `.csv`, `.tsv`, `.xml`, `.pptx`) sans modifier le document ouvert. |
| `close_document` | Fermer une session headless (nécessite `discard=true` en cas de modifications non enregistrées ; refuse de fermer les documents en fenêtre). |
| `list_commands` | Lister les noms de commandes disponibles, filtrables par `session_id` ou `kind` (`writer`, `spreadsheet`, `presentation`). |
| `describe_command` | Renvoyer la description et le JSON Schema des paramètres d'une commande. |
| `execute_command` | Exécuter n'importe quelle commande d'éditeur enregistrée (`origin="agent"`), avec contrôle de concurrence optimiste facultatif `expected_revision`. |
| `undo` | Annuler `steps` actions dans l'historique partagé du document. |
| `redo` | Rétablir `steps` actions dans l'historique partagé du document. |
| `history` | Inspecter les piles annuler/rétablir avec l'`origin` de chaque étape (`"ui"`, `"agent"` ou `"script"`). |
| `get_runtime_status` | Rapporter le mode d'exécution (`live_gui` ou `headless`), la version, l'état masqué de l'écouteur et les règles actives. |

| URI de ressource en lecture seule | Rôle |
| :--- | :--- |
| `atboffice://sessions` | Liste JSON en lecture seule des sessions ouvertes. |
| `atboffice://session/{session_id}/overview` | Aperçu structurel JSON en lecture seule d'une session. |

### Détails de sécurité internes

- **Fichier de découverte à l'exécution :** `~/.atboffice/mcp-runtime.json` (`%USERPROFILE%\.atboffice\mcp-runtime.json` sous Windows ; permissions `0600` réservées au propriétaire, supprimé automatiquement à l'arrêt du serveur MCP de bureau).
- **Vérification du jeton :** Nouveau jeton Bearer cryptographiquement aléatoire de 32 octets comparé en temps constant avec `secrets.compare_digest` ; les requêtes non authentifiées reçoivent `401 Unauthorized`.
- **Masquage des journaux :** Les clés correspondant à `password`, `passcode`, `token`, `secret` ou `authorization` sont remplacées par `"***"`, et les charges utiles base64 volumineuses sont résumées par leur taille en octets.
