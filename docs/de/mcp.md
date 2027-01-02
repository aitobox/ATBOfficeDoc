# ATBOffice mit KI-Assistenten nutzen (MCP)

ATBOffice verfügt über eine integrierte lokale Schnittstelle namens **MCP** (*Model Context Protocol*). Sobald Sie sie einschalten, können KI-Apps, die Sie bereits verwenden – wie **Claude Desktop**, **Cursor**, **Antigravity** oder **Claude Code** –, Ihre Word- (`.docx`), Excel- (`.xlsx`) und PowerPoint-Dateien (`.pptx`) direkt auf Ihrem Computer lesen, schreiben, formatieren und exportieren, fast wie ein hilfreicher Kollege neben Ihnen.

- **Aus, bis Sie es einschalten** — im Hintergrund läuft nichts, solange Sie nicht auf **Starten** klicken.
- **Jede Änderung live beobachten & jederzeit rückgängig machen** — Änderungen erscheinen direkt auf dem Bildschirm in **Quire**, **Ledger** oder **Lectern**, und mit `Ctrl+Z` (`Cmd+Z` auf macOS) machen Sie sie genau wie eigene Eingaben rückgängig.
- **Nichts zusätzlich zu installieren** — es ist bereits in den regulären Downloads für **macOS (DMG)**, **Windows** und **Linux** enthalten.

> [!NOTE]
> Die **Mac App Store**-Version läuft innerhalb von Apples App Sandbox und kann kein lokales MCP enthalten. Laden Sie auf macOS das notarisierte direkte DMG-Release unter [Download & Installation](download.md) herunter, um diese Funktion zu nutzen. *(Wenn Sie ATBOffice aus dem Python-Quellcode starten, installieren Sie das optionale Extra einmalig mit `python -m pip install -e ".[mcp]"`.)*

---

## Zwei typische Einsatzweisen

| Variante | Ideal für | Was Sie sehen |
| :--- | :--- | :--- |
| **1. Live gemeinsam bearbeiten** *(empfohlen für Einsteiger)* | Ein Dokument feinschleifen, eine Tabelle einfügen oder Folien gestalten, während Sie zuschauen | Jede Änderung erscheint direkt in Ihrem geöffneten ATBOffice-Fenster – drücken Sie `Ctrl+Z` / `Cmd+Z`, wenn sie Ihnen nicht gefällt. |
| **2. Hintergrund-Stapelverarbeitung** | Einen ganzen Ordner in PDF umwandeln oder mehrere Tabellen auf einmal auswerten | Arbeitet still im Hintergrund ohne aufpoppende Fenster und speichert anschließend die fertigen Dateien. |

Sie müssen es nur **einmal** im **Smart-Modus** einrichten – ATBOffice wählt automatisch die richtige Variante (bearbeitet Ihre geöffneten Fenster, wenn ATBOffice mit aktiviertem MCP läuft, oder arbeitet direkt an den Dateien, wenn es nicht läuft).

---

## Schritt-für-Schritt-Einrichtung (3 einfache Schritte)

Sie müssen weder Befehle auswendig lernen noch komplizierte Dateien von Hand schreiben – die integrierte **MCP-Konsole** von ATBOffice erzeugt genau den Text, den Sie kopieren und einfügen müssen.

### Schritt 1: Den MCP-Server in ATBOffice einschalten

1. Öffnen Sie ATBOffice und klicken Sie auf **Extras → KI-Assistent (MCP-Konsole)…** (oder klicken Sie auf die kleine **MCP**-Anzeige unten rechts in einem beliebigen Fenster).
2. Klicken Sie oben rechts auf **MCP-Server starten**.
3. Prüfen Sie die Statuszeile oben links – sobald der blaue Punkt und `Listening on http://127.0.0.1:7345/mcp` erscheinen, ist der Server bereit.

*(Tipp: Direkt unter der Statuszeile finden Sie zwei optionale Kontrollkästchen.)*

- **Automatisch mit ATBOffice starten** — aktivieren Sie dies, wenn Sie KI-Assistenten häufig nutzen und nicht bei jedem Start auf **Starten** klicken möchten.
- **Nur auf aktuell geöffnete Dokumente beschränken** — aktivieren Sie dies für zusätzliche Sicherheit. Ihre KI-App darf dann ausschließlich Dokumente bearbeiten, die bereits auf Ihrem Bildschirm geöffnet sind, und keine anderen Dateien auf Ihrem Computer öffnen, erstellen oder überschreiben.

---

### Schritt 2: Ihre KI-App verbinden (Methode 1 oder Methode 2 wählen)

Für die meisten Nutzer ist **Methode 1** die richtige Wahl. Nutzen Sie **Methode 2** nur, wenn Ihre KI-App ausdrücklich eine lokale Web-URL verlangt.

#### Methode 1: Standard-App-Einrichtung *(empfohlen — funktioniert für Claude Desktop, Cursor, Antigravity & Claude Code)*

1. Klicken Sie in der **KI-Assistent (MCP-Konsole)** auf den Tab **Client-Einrichtung**.
2. Wählen Sie im Dropdown-Menü **Client** Ihre KI-App aus (zum Beispiel **Claude Desktop**).
3. Belassen Sie die erste Option ausgewählt: **Smart-Modus: Geöffnete Dokumente auf dem Bildschirm bearbeiten oder direkt mit Dateien arbeiten, wenn ATBOffice nicht läuft**.
4. Klicken Sie unten auf **Verbindung testen** und bestätigen Sie, dass **`Connected. Tools available: 15`** angezeigt wird.
5. Klicken Sie unten links auf **Kopieren**.
6. Sehen Sie sich die Zeile direkt über dem Textfeld an – dort steht genau, welche Datei Sie öffnen müssen (siehe Tab für Ihr Betriebssystem unten). Öffnen Sie diese Datei in einem beliebigen Texteditor, fügen Sie den kopierten Text ein und speichern Sie.

![ATBOffice KI-Assistent (MCP-Konsole) mit der stdio-Client-Einrichtung für Claude Desktop](/guide/assets/images/mcp-console-client-claude.png)
*Gehen Sie in der Konsole von oben nach unten vor: blauen Punkt `Listening on...` prüfen (1), **Claude Desktop** und **Smart-Modus** wählen (2), mit **Verbindung testen** **`Connected. Tools available: 15`** bestätigen (3), dann auf **Kopieren** klicken (4). (Aufbau und Schaltflächen der Konsole sind unter Windows und Linux identisch – **Kopieren** setzt automatisch den richtigen Pfad für Ihr System ein.)*

Wählen Sie unten Ihr Betriebssystem, um Konfigurationspfade, Beispiel-JSON und Plattformhinweise zu prüfen (ein Wechsel aktualisiert automatisch alle Plattform-Tabs auf dieser Seite):

=== "macOS"

    **Speicherorte der Konfigurationsdateien**

    - **Claude Desktop**: `~/Library/Application Support/Claude/claude_desktop_config.json`
    - **Cursor**: `~/.cursor/mcp.json`
    - **Antigravity**: `~/.gemini/antigravity/mcp_config.json`

    **Beispiel-JSON-Konfiguration**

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

    **Einzeiler für Claude Code**

    ```bash
    claude mcp add --scope user atboffice -- /Applications/ATBOffice.app/Contents/MacOS/atboffice_launcher --mcp
    ```

    !!! important "Hinweise zu macOS"

        Ein Klick auf **Kopieren** in der Konsole füllt stets automatisch den richtigen Pfad aus. Falls Sie ihn jemals von Hand eingeben, verwenden Sie immer `/Applications/ATBOffice.app/Contents/MacOS/atboffice_launcher` (die echte `CFBundleExecutable` der App). Nutzen Sie **nicht** `.../Contents/MacOS/ATBOffice` – auf einem APFS-Dateisystem ohne Unterscheidung von Groß-/Kleinschreibung verweist dies auf den Symlink des Datenverzeichnisses `../Resources/atboffice` und schlägt mit `PermissionError: [Errno 13] Permission denied` fehl. Beachten Sie außerdem, dass die **Mac App Store**-Version in Apples App Sandbox ohne lokales MCP läuft; verwenden Sie stattdessen das notarisierte DMG aus [Download & Installation](download.md).

=== "Windows"

    **Speicherorte der Konfigurationsdateien**

    - **Claude Desktop**: `%APPDATA%\Claude\claude_desktop_config.json` (in der Regel `C:\Users\<YourName>\AppData\Roaming\Claude\claude_desktop_config.json` — geben Sie `%APPDATA%\Claude` in der Adresszeile des Datei-Explorers ein, um den Ordner zu öffnen)
    - **Cursor**: `%USERPROFILE%\.cursor\mcp.json`
    - **Antigravity**: `%USERPROFILE%\.gemini\antigravity\mcp_config.json`

    **Beispiel-JSON-Konfiguration** (durch den Ordner ersetzen, in den Sie das portable ZIP entpackt haben, z. B. `%LOCALAPPDATA%\ATBOffice` oder `D:\Apps\ATBOffice`)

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

    **Einzeiler für Claude Code** (PowerShell / Eingabeaufforderung)

    ```powershell
    claude mcp add --scope user atboffice -- "C:\Users\<YourName>\AppData\Local\ATBOffice\atboffice.exe" --mcp
    ```

    !!! note "Hinweise zu Windows"

        - Backslashes innerhalb von JSON müssen verdoppelt werden (`\\`). Beim Klick auf **Kopieren** in der MCP-Konsole werden sie automatisch korrekt maskiert.
        - Wenn Sie die portable `.zip`-Ausgabe verwenden und den entpackten Ordner jemals verschieben, öffnen Sie die MCP-Konsole erneut und klicken Sie wieder auf **Kopieren**, um den Pfad zu aktualisieren; der `.exe`-Installer nutzt ein festes Installationsverzeichnis.
        - Falls Windows SmartScreen beim ersten Start *„Der Computer wurde durch Windows geschützt“* anzeigt, prüfen Sie den SHA-256-Hash wie in [Download & Installation](download.md) beschrieben und klicken Sie dann auf **Weitere Informationen → Trotzdem ausführen**.

=== "Linux"

    **Speicherorte der Konfigurationsdateien**

    - **Claude Desktop**: `~/.config/Claude/claude_desktop_config.json`
    - **Cursor**: `~/.cursor/mcp.json`
    - **Antigravity**: `~/.gemini/antigravity/mcp_config.json`

    **Pfad zur ausführbaren Datei nach Installationsart**

    - Paketverwaltung (`apt` / `dnf` / `zypper` / AUR — `.deb`, `.rpm`, `atboffice-bin`): `/usr/bin/atboffice`
    - Portables **AppImage**: `/path/to/ATBOffice-<version>-linux-x86_64.AppImage` (die Konsole speichert den Pfad zur `.AppImage`-Datei selbst, nicht das temporäre Mount-Verzeichnis)
    - Portables **`.tar.gz`**: `/path/to/ATBOffice-<version>-linux-x86_64/bin/atboffice`

    **Beispiel-JSON-Konfiguration** (Beispiel für Paketverwaltung; für AppImage oder `.tar.gz` durch den obigen Pfad ersetzen)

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

    **Einzeiler für Claude Code** (für AppImage oder `.tar.gz` durch Ihren absoluten Pfad ersetzen)

    ```bash
    claude mcp add --scope user atboffice -- /usr/bin/atboffice --mcp
    ```

    !!! note "Hinweise zu Linux"

        Stellen Sie bei einem **AppImage** sicher, dass es ausführbar ist (`chmod +x`). Wenn Sie auf eine neuere Version mit anderem Dateinamen wechseln oder die Datei verschieben, öffnen Sie die MCP-Konsole erneut und klicken Sie wieder auf **Kopieren**. Falls Ihrem System FUSE 2 (`libfuse2` / `libfuse2t64`) fehlt, bevorzugen Sie das offizielle Paket-Repository (`.deb` / `.rpm`) oder das portable `.tar.gz`-Archiv.

> [!TIP]
> **Steht bereits etwas in Ihrer Konfigurationsdatei?** Löschen Sie Ihre anderen Tools nicht – fügen Sie einfach den Block `"atboffice": { ... }` innerhalb des bestehenden Abschnitts `"mcpServers": { ... }` ein (denken Sie an ein Komma `,` zwischen den Einträgen).

---

#### Methode 2: Lokale URL-Einrichtung (`Streamable HTTP`)

Nutzen Sie diese Option **nur**, wenn Ihre KI-App nach einer HTTP-URL und einem Token statt nach einem Desktop-App-Befehl fragt.

1. Lassen Sie den MCP-Server laufen (aus Schritt 1).
2. Ändern Sie auf dem Tab **Client-Einrichtung** das Dropdown **Client** auf **Streamable HTTP**.
3. Klicken Sie auf **Kopieren** und fügen Sie die Einstellungen in die HTTP-MCP-Konfiguration Ihrer KI-App ein.
4. Klicken Sie auf **Verbindung testen**, um zu prüfen, ob **`Connected. Tools available: 15`** angezeigt wird.

![ATBOffice KI-Assistent (MCP-Konsole) mit der Client-Einrichtung für Streamable HTTP](/guide/assets/images/mcp-console-client-http.png)
*Bei **Streamable HTTP** werden eine lokale Adresse (`http://127.0.0.1:7345/mcp`) und ein einmaliges Sicherheitstoken erzeugt. Beachten Sie den Hinweis direkt über dem Feld: **Kopieren Sie diese Einstellungen nach jedem Neustart des MCP-Servers erneut**.*

Zur Referenz sieht die erzeugte Konfiguration so aus:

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

Da ATBOffice zu Ihrer Sicherheit **bei jedem Start des MCP-Servers ein brandneues Sicherheitstoken** erzeugt, ist **Methode 1** im Alltag deutlich bequemer (Sie müssen nach einem Neustart nichts neu einfügen).

---

### Schritt 3: Ihre KI-App neu starten & die erste Anfrage ausprobieren

1. **Beenden Sie Ihre KI-App vollständig und öffnen Sie sie erneut** (damit sie die neue Konfigurationsdatei einliest).
2. Öffnen Sie eine beliebige `.docx`-, `.xlsx`- oder `.pptx`-Datei in ATBOffice.
3. Senden Sie eine einfache Nachricht in Ihrer KI-App zum Testen – probieren Sie zum Beispiel eine dieser Anfragen:

- **Verbindung prüfen:** *„Welche Dokumente habe ich derzeit in ATBOffice geöffnet?“*
- **Bericht live bearbeiten (Quire):** *„Färbe in meinem geöffneten Bericht den 3. Absatz rot und füge am Ende eine Übersichtstabelle hinzu.“*
- **Dateien im Hintergrund umwandeln:** *„Konvertiere jede `.docx`-Datei in `/Users/me/Desktop/reports` in ein PDF.“*

> [!TIP]
> Wann immer Sie die KI bitten, eine nicht bereits geöffnete Datei zu öffnen, umzuwandeln oder zu speichern, geben Sie den **vollständigen Ordnerpfad** an (zum Beispiel `/Users/me/Desktop/reports` auf macOS, `C:\Users\me\Desktop\reports` auf Windows oder `/home/me/Desktop/reports` auf Linux), da Ihre KI-App möglicherweise in einem anderen Standardordner sucht als ATBOffice.

---

## Praxisbeispiel: Eine 20-seitige Feiertagspräsentation in ein neues Thema verwandeln

Wie das im Alltag aussieht, zeigt dieses reale Beispiel: Sie besitzen bereits eine schön gestaltete **Mittherbstfest**-Präsentation mit 20 Folien (`传统节日中秋节民俗介绍PPT模板.pptx`) samt feinen Layouts und Animationen und möchten das Design für eine brandneue **Nationalfeiertags**-Präsentation (`欢度国庆节主题介绍.pptx`) wiederverwenden – **ohne die Originaldatei anzufassen**.

Von Hand (20 Folien umschreiben, passende Illustrationen suchen, weiße Hintergründe entfernen und Ausrichtungen korrigieren) dauert das meist Stunden. Mit ATBOffice MCP genügen ein paar einfache Nachrichten:

1. **Vorlage öffnen und prüfen, ob die KI sie sieht**

   Öffnen Sie die originale Mittherbst-PPT in ATBOffice bei laufendem MCP-Server und senden Sie eine kurze Prüfung:

   > *„Verbinde dich mit ATBOffice MCP und sag mir, welche Dokumente ich gerade geöffnet habe.“*

   Die KI nennt sofort den exakten Dateinamen samt Speicherort und bestätigt damit die aktive Verbindung.

2. **Der KI das Ziel nennen und ein paar schnelle Optionen wählen**

   Beschreiben Sie Ihr Ziel in normaler Sprache:

   > *„Nutze dies als Vorlage, um eine neue PPTX zu erstellen und das Thema vom Mittherbstfest zum Nationalfeiertag zu ändern.“*

   Statt blind zu raten, liest die KI zuerst alle 20 Folien, erkennt die Kalligrafie-Grafiken sowie Hasen- und Mondkuchen-Illustrationen und stellt 3 kurze Auswahlfragen: **wie gründlich die Grafiken ersetzt werden sollen**, **welchen Schreibstil Sie bevorzugen** (z. B. allgemeine kulturelle Einführung) und **wo die neue Kopie gespeichert werden soll**. Wählen Sie einfach Ihre Antworten aus.

3. **Zusehen, wie die neue Präsentation entsteht, jede Seite geprüft und gespeichert wird**

   Die KI legt eine Kopie an und öffnet ein **brandneues Lectern-Fenster** für `欢度国庆节主题介绍.pptx`, sodass Ihre Originalvorlage völlig unberührt bleibt. Vor Ihren Augen verwandeln sich alle 20 Folien:

   - Die Titel-Kalligrafie wechselt vom Mittherbst-Titel zu **「欢度国庆」**, unterlegt mit warmen goldroten Wolken und einer dezenten Tian’anmen-Silhouette;
   - Jede Hasen- und Mondkuchen-Illustration wird durch passende freigestellte Nationalfeiertags-Grafiken ersetzt (Tian’anmen & Huabiao-Säule, Laternen & Friedenstaube, riesiger Blumenkorb, jubelnde Familien & Feuerwerk, Große Mauer & Hochgeschwindigkeitszug);
   - Alle 20 Folien werden zu drei stimmigen Kapiteln umgeschrieben (**Ursprung & Geschichte**, **Meilensteine & Errungenschaften** sowie **Feierlichkeiten in ganz China**).

   Und das Beste: Die KI exportiert automatisch eine Vorschau, um jede einzelne Folie selbst zu kontrollieren – und korrigiert Trennlinien durch Text, überlappende Grafiken und ungünstige Zeilenumbrüche, bevor sie die fertige Datei speichert.

![ATBOffice Lectern im Direktvergleich: links die neue Nationalfeiertags-Präsentation, rechts die unberührte Mittherbst-Vorlage](/guide/assets/images/mcp-case-ppt-theme-swap.jpg)
*Ergebnis nebeneinander: Links liegt die brandneue Nationalfeiertags-Präsentation (`欢度国庆节主题介绍.pptx`), während rechts die originale Mittherbst-Vorlage völlig unberührt bleibt. Sie können jederzeit `Ctrl+Z` / `Cmd+Z` drücken oder die KI bitten, einzelne Folien anzupassen.*

> [!TIP]
> **3 schnelle Tipps für Einsteiger**
>
> - **Lassen Sie die KI zuerst nachsehen:** Starten Sie mit *„Welche Dokumente habe ich geöffnet?“*, damit sicher ist, dass die Verbindung mit der richtigen Datei besteht.
> - **Schützen Sie Ihr Original:** Sagen Sie *„Nutze dies als Vorlage und erstelle eine neue Datei“*, damit die KI in einem neuen Fenster an einer Kopie arbeitet und Ihr Original unberührt lässt.
> - **Bitten Sie um Korrekturen per Foliennummer:** Sagen Sie *„Brich den Titel auf Folie 6 um“* oder *„Verkleinere die beiden Bilder auf Folie 18, damit sie die Beschriftungen nicht verdecken“* – ganz ohne manuelles Pixel-Schieben.

---

## So behalten Sie Überblick & Rückgängig-Kontrolle

Sie behalten jederzeit die volle Kontrolle über Ihre Dokumente:

- **Statusleiste unten rechts** — ein kurzer Blick in die Ecke eines beliebigen ATBOffice-Fensters genügt:
  - `MCP ist aus` — ausgeschaltet (zum Öffnen der Konsole anklicken).
  - Aktiv mit Port (z. B. `7345`) — eingeschaltet und bereit für Ihre KI-App.
  - `KI-Assistent verbunden` — Ihre KI-App ist verbunden.
  - `KI-Assistent bearbeitet` / `Der KI-Assistent führt aus: <Befehl>` — zeigt genau die laufende Aktion an.
- **Wie gewohnt rückgängig machen** — gefällt Ihnen eine Änderung der KI nicht? Drücken Sie einfach **`Ctrl+Z`** (bzw. **`Cmd+Z`** auf macOS) direkt im Dokument.
- **In der MCP-Konsole (3 Tabs)**:
  - **Kommunikationsprotokoll** — eine klare Liste jeder Aktion Ihrer KI samt Zeit und Ergebnis. Klicken Sie auf **Verlauf laden**, um frühere Sitzungen (auch im Hintergrund) zu prüfen, oder auf **Diesen Schritt rückgängig machen**, um die letzte Bearbeitung der KI mit einem Klick zurückzunehmen.
  - **Client-Einrichtung** — hier können Sie jederzeit Konfigurationsschnipsel kopieren oder **Verbindung testen** anklicken.
  - **Geöffnete Dokumente** — sehen Sie alle Dokumente, auf die die KI zugreifen kann, und springen Sie direkt ins jeweilige Fenster (oder öffnen Sie eine Hintergrunddatei auf dem Bildschirm).

---

## Ihre Sicherheit & Privatsphäre

- **Standardmäßig ausgeschaltet:** Nichts lauscht, bis Sie auf **MCP-Server starten** klicken.
- **Nur dieser Computer:** Der Server akzeptiert ausschließlich Verbindungen von Ihrem eigenen Rechner (`127.0.0.1`) mit einem bei jedem Start neu erzeugten zufälligen Sicherheitstoken – andere Geräte in Ihrem WLAN können sich nicht verbinden.
- **Optionale Sperre „Nur geöffnete Dokumente“:** Aktivieren Sie **Nur auf aktuell geöffnete Dokumente beschränken**, wenn die KI niemals andere Dateien auf der Festplatte öffnen, erstellen oder beschreiben soll.
- **Kein versehentliches Überschreiben oder verlorene Entwürfe:** Die KI kann kein Dokument mit ungespeicherten Änderungen schließen oder eine bestehende Datei ohne ausdrückliche Anweisung ersetzen; passwortgeschützte Dateien bleiben beim Speichern weiterhin passwortgeschützt.
- **Privates lokales Protokoll:** Aktionsprotokolle bleiben in `~/.atboffice/logs/mcp-history.jsonl` (`%USERPROFILE%\.atboffice\logs\mcp-history.jsonl` unter Windows; nur für Ihr Konto lesbar, auf ~15 MB begrenzt). Passwörter und Tokens werden automatisch durch `"***"` ersetzt.
- **Keine ATBOffice-Cloud:** ATBOffice selbst sendet keinerlei Daten ins Internet. Bedenken Sie jedoch, dass Texte, die Ihr KI-Assistent liest, gemäß den Datenschutzbestimmungen dieses KI-Anbieters an ihn übermittelt werden.

---

## Häufige Fragen & schnelle Lösungen

| Problem / Meldung | Einfache Lösung |
| :--- | :--- |
| `PermissionError: [Errno 13] Permission denied` unter macOS | Ihre Konfiguration verweist auf `.../Contents/MacOS/ATBOffice` statt auf den echten Launcher. Ändern Sie `command` auf `/Applications/ATBOffice.app/Contents/MacOS/atboffice_launcher` (oder klicken Sie in der **Client-Einrichtung** auf **Kopieren**). |
| Windows: JSON-Syntaxfehler oder `atboffice.exe` nicht gefunden | Prüfen Sie, ob Backslashes in JSON verdoppelt sind (`\\`) und dass Sie den portablen Ordner nicht verschoben haben – am einfachsten klicken Sie in der MCP-Konsole erneut auf **Kopieren**. |
| Linux: AppImage verbindet sich nach Update nicht mehr oder Berechtigungs-/FUSE-Fehler | Klicken Sie in der MCP-Konsole erneut auf **Kopieren**, falls sich der versionierte Dateiname geändert hat; prüfen Sie `chmod +x`; fehlt FUSE 2, nutzen Sie `.deb` / `.rpm` oder `.tar.gz`. |
| KI sagt, sie sieht mein geöffnetes Fenster nicht | Stellen Sie sicher, dass Sie in ATBOffice *vor* dem Verbinden auf **MCP-Server starten** geklickt haben, und starten bzw. verbinden Sie Ihre KI-App anschließend vollständig neu. |
| Streamable HTTP funktioniert nach Neustart von ATBOffice nicht mehr | Das Sicherheitstoken erneuert sich bei jedem Start. Klicken Sie im Tab **Client-Einrichtung** erneut auf **Kopieren** und aktualisieren Sie Ihre KI-App – oder wechseln Sie zu **Methode 1**, damit Sie nichts neu kopieren müssen. |
| `The ATBOffice desktop MCP server is no longer reachable` | ATBOffice wurde mitten im Chat geschlossen (oder MCP gestoppt). Zur Sicherheit bricht die KI ab, statt im Hintergrund weiterzuarbeiten. Starten Sie MCP neu und verbinden Sie Ihre KI-App erneut. |
| `MCP did not start` / Port `7345` bereits belegt | Eine andere App nutzt Port `7345`. Wählen Sie im Feld **Port** eine andere Nummer (z. B. `7346`) und klicken Sie erneut auf **MCP-Server starten**. |
| `permission_denied` | **Nur auf aktuell geöffnete Dokumente beschränken** ist aktiv. Öffnen Sie die Datei zuerst in ATBOffice oder entfernen Sie das Häkchen. |
| `file_exists` | Die KI hat versucht, eine vorhandene Datei zu überschreiben. Bitten Sie sie um einen neuen Dateinamen oder bestätigen Sie das Überschreiben ausdrücklich. |
| `password_required` | Die Datei ist mit einem Passwort gesperrt. Öffnen und entsperren Sie sie zuerst in ATBOffice (oder teilen Sie der KI das Passwort für `open_document` mit). |
| `stale_revision` | Sie haben gleichzeitig mit der KI im Dokument getippt. Bitten Sie die KI einfach, das Dokument erneut einzulesen und es noch einmal zu versuchen. |
| `no_gui` bei `show_document` | Die KI läuft im reinen Hintergrundmodus ohne Fenster. Starten Sie zuerst die Desktop-App ATBOffice und schalten Sie MCP ein. |
| `The MCP component is not installed` / `McpUnavailableError` | Tritt nur beim Start aus dem Python-Quellcode auf, wenn das Extra nicht installiert wurde. Führen Sie `python -m pip install -e ".[mcp]"` aus. |
| Weiterhin blockiert? | Starten Sie mit `--mcp --log-level DEBUG` im Terminal für ausführliche Fehlerausgaben: `/Applications/ATBOffice.app/Contents/MacOS/atboffice_launcher --mcp --log-level DEBUG` unter macOS, `atboffice.exe --mcp --log-level DEBUG` unter Windows oder `atboffice --mcp --log-level DEBUG` unter Linux / Quellcode. |

---

## Erweiterte Referenz *(für Fortgeschrittene & Entwickler)*

Alles Obige genügt für den täglichen Einsatz. Dieser Abschnitt führt technische Details für Skripte, Automatisierungspipelines oder eigene MCP-Clients auf.

### Reiner Headless-Modus & CLI-Alias

Um sicherzustellen, dass sich ein KI-Client niemals mit einem geöffneten Desktop-Fenster verbindet (etwa für automatisierte Stapelskripte), übergeben Sie `--headless`:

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

Bei Linux-Paketinstallationen oder Python-Quellcode-Checkouts (bei denen die Befehle im `PATH` liegen) können Sie auch den CLI-Alias `atboffice-mcp` direkt starten und Dateien beim Start vorab öffnen:

```bash
atboffice-mcp report.docx financials.xlsx
```

### Tools, Ressourcen & Befehlserkennung

Statt 271 einzelne Tool-Schemas in den Kontext eines KI-Modells zu laden, stellt ATBOffice **15 generische Tools** und **2 schreibgeschützte Ressourcen** bereit. Ein Assistent entdeckt Editor-Befehle bei Bedarf:

```text
open_document / list_sessions  →  list_commands  →  describe_command  →  execute_command
```

Derzeit sind **271 Control-Layer-Befehle** über die drei Editoren hinweg registriert (**Quire:** 94 · **Ledger:** 93 · **Lectern:** 84).

| Tool | Zweck |
| :--- | :--- |
| `list_sessions` | Alle geöffneten Dokumente (headless oder im Fenster) mit `session_id`, `kind`, `path`, `revision`, `dirty`, `has_window` sowie Rückgängig-/Wiederholen-Status auflisten. |
| `open_document` | Ein Dokument von der Festplatte öffnen (optional mit `password` und `read_only`). Liefert die Live-Sitzung, wenn es bereits in einem Fenster geöffnet ist. |
| `create_document` | Ein leeres Dokument vom Typ `writer`, `spreadsheet` oder `presentation` erstellen (optional mit Speicherpfad oder sofortiger Fensteranzeige per `show=true`). |
| `show_document` | Ein GUI-Fenster an eine geöffnete Headless-Sitzung anhängen, um live zuzusehen und gemeinsam zu bearbeiten. |
| `read_document_overview` | Eine Strukturübersicht (Überschriften/Tabellen, Blätter/genutzte Bereiche oder Folientitel/Formen) samt aktueller Editor-Auswahl abrufen. |
| `save_document` | Ein Dokument unter seinem aktuellen oder einem neuen Pfad speichern (erhält Verschlüsselung und nicht modellierte OOXML-Teile). |
| `export_document` | Eine geöffnete Sitzung in PDF, PNG-Seiten/-Folien oder jedes unterstützte Format (`.docx`, `.rtf`, `.html`, `.md`, `.txt`, `.xlsx`, `.csv`, `.tsv`, `.xml`, `.pptx`) umwandeln bzw. exportieren, ohne das geöffnete Dokument zu verändern. |
| `close_document` | Eine Headless-Sitzung schließen (erfordert `discard=true` bei ungespeicherten Änderungen; schließt keine Fenster-Dokumente). |
| `list_commands` | Verfügbare Befehlsnamen auflisten, optional gefiltert nach `session_id` oder `kind` (`writer`, `spreadsheet`, `presentation`). |
| `describe_command` | Beschreibung und Parameter-JSON-Schema eines Befehls zurückgeben. |
| `execute_command` | Einen registrierten Editor-Befehl ausführen (`origin="agent"`), optional mit optimistischer Nebenläufigkeitsprüfung per `expected_revision`. |
| `undo` | `steps` Aktionen im gemeinsamen Verlauf des Dokuments rückgängig machen. |
| `redo` | `steps` Aktionen im gemeinsamen Verlauf des Dokuments wiederherstellen. |
| `history` | Rückgängig-/Wiederholen-Stapel samt `origin` jedes Schritts (`"ui"`, `"agent"` oder `"script"`) prüfen. |
| `get_runtime_status` | Laufzeitmodus (`live_gui` oder `headless`), Version, geschwärzten Listener-Status und aktive Richtlinieneinstellungen melden. |

| Schreibgeschützte Ressourcen-URI | Zweck |
| :--- | :--- |
| `atboffice://sessions` | Schreibgeschützte JSON-Auflistung geöffneter Sitzungen. |
| `atboffice://session/{session_id}/overview` | Schreibgeschützte JSON-Strukturübersicht für eine Sitzung. |

### Sicherheitsdetails unter der Haube

- **Runtime-Discovery-Datei:** `~/.atboffice/mcp-runtime.json` (`%USERPROFILE%\.atboffice\mcp-runtime.json` unter Windows; `0600`-Berechtigungen nur für den Eigentümer, wird automatisch gelöscht, sobald der Desktop-MCP-Server stoppt).
- **Token-Prüfung:** Frisches kryptografisch zufälliges 32-Byte-Bearer-Token, verglichen mit konstantzeitlichem `secrets.compare_digest`; nicht authentifizierte Anfragen erhalten `401 Unauthorized`.
- **Protokoll-Schwärzung:** Schlüssel, die `password`, `passcode`, `token`, `secret` oder `authorization` entsprechen, werden durch `"***"` ersetzt, und große Base64-Nutzdaten werden auf ihre Bytegröße zusammengefasst.
