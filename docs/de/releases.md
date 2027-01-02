# Versionshinweise

ATBOffice entwickelt sich kontinuierlich durch häufige, gezielte Releases in **Quire**, **Ledger** und **Lectern** weiter — mit Feinschliff bei Office-Dateitreue, Editor-Komfort und plattformübergreifender Stabilität. Alle veröffentlichten Versionen sind unten absteigend nach Datum aufgelistet; klicken Sie auf eine ältere Version, um die Details aufzuklappen.

<div id="atb-releases-summary" class="atb-releases-summary" data-releases-api="https://api.github.com/repos/aitobox/ATBOffice/releases?per_page=10" data-releases-prefix="https://github.com/aitobox/ATBOffice/releases/" data-latest-static-tag="v1.9.0" data-static-count="18" data-lang="de">
  <div class="atb-releases-metrics">
    <div class="atb-releases-metric">
      <span class="atb-releases-metric-value" data-metric="total">18</span>
      <span class="atb-releases-metric-label">Veröffentlichte Versionen</span>
    </div>
    <div class="atb-releases-metric">
      <span class="atb-releases-metric-value" data-metric="latest">v1.9.0</span>
      <span class="atb-releases-metric-label">Neueste Version · <span data-metric="latest-date">2027-01-01</span></span>
    </div>
    <div class="atb-releases-metric">
      <span class="atb-releases-metric-value" data-metric="recent">13 Releases</span>
      <span class="atb-releases-metric-label">Letzte 30 Tage</span>
    </div>
  </div>
  <a class="atb-releases-cta" href="https://github.com/aitobox/ATBOffice/releases" target="_blank" rel="noopener noreferrer">GitHub Releases ↗</a>
</div>

<div id="atb-releases-live-slot" class="atb-releases-live-slot" aria-live="polite"></div>

## Neueste Version

<a id="release-v1-9-0"></a>

???+ info "v1.9.0 · 2027-01-01 · Aktuell · 3 neu · 4 behoben"

    [Diese Version auf GitHub ansehen ↗](https://github.com/aitobox/ATBOffice/releases/tag/v1.9.0)

    **Hinzugefügt**

    - **Einbettung**: Andere PySide6-Anwendungen können Word-, Excel- und PowerPoint-Dateien über `atboffice.embed` in eigenen Fenstern anzeigen und bearbeiten und dabei Shell, Dialoge, MCP-Server sowie große Ressourcenordner aus ihrem Build ausschließen. Siehe `docs/guide/embedding.md`.
    - **Alle Editoren**: Die Dokumentansichten bieten einen schreibgeschützten Modus, in dem man auswählen, kopieren, scrollen und zoomen, aber nichts ändern kann.
    - **Paketierung**: Paketierung als Windows-Installer (`.exe`) mit Inno Setup hinzugefügt.

    **Behoben**

    - **Ledger (Tabellenkalkulation)**: Das Überschreiben einer Zelle, Einfügen, Ändern einer Schriftart, Anpassen von Spaltenbreiten und Ausblenden von Zeilen in einer geöffneten `.xlsx`-Arbeitsmappe wird nun gespeichert; zuvor gingen solche Änderungen verloren, wenn sie die einzige Bearbeitungsart waren.
    - **Ledger (Tabellenkalkulation)**: Ein aus der Auswahlliste der Spalteneinträge (Alt+Pfeil nach unten) gewählter Wert kann rückgängig gemacht werden.
    - **Lectern (Präsentationen)**: Rückgängig unmittelbar nach dem Öffnen einer Tabellenzelle zur Texteingabe leert die Zelle nicht mehr.
    - **Plattformübergreifende Tests**: Tests angepasst, sodass sie unter Windows und macOS erfolgreich durchlaufen.

## Versionsverlauf

<a id="release-v1-8-0"></a>

??? note "v1.8.0 · 2026-12-31 · 1 neu · 106 behoben"

    [Diese Version auf GitHub ansehen ↗](https://github.com/aitobox/ATBOffice/releases/tag/v1.8.0)

    **Hinzugefügt**

    - **Quire (Textverarbeitung)**: WordArt aus Word 2010 oder neuer wird entsprechend seiner Transform-Vorgabe gebogen dargestellt: Wellen, Bögen, Kreise und die weiteren aus Lectern bekannten Formen.

    **Behoben**

    - **Ledger (Tabellenkalkulation)**: Ein Diagrammblatt bleibt beim Speichern der Arbeitsmappe ein Diagrammblatt; bisher ging es in Excel verloren. Es wird ohne Zeilen-/Spaltenköpfe und Gitternetzlinien angezeigt und lehnt Zellbearbeitungen ab.
    - **Ledger (Tabellenkalkulation)**: Arbeitsmappen, deren interne Teile in einer anderen Groß-/Kleinschreibung benannt sind als in den Beziehungen angegeben, öffnen sich mit sämtlichen Diagrammen und Texten; Diagramme ohne gespeicherte Zahlen lesen diese aus den Zellen.
    - **Diagramme (alle Editoren)**: Datenreihen verwenden unabhängig von ihrer Reihenfolge in der Datei die automatischen Office-Farben, und Größenachsen zeigen ihre Werte im Format des Diagramms an, etwa als Grad, Prozent oder Währung.
    - **Ledger (Tabellenkalkulation)**: Zeilen mit umgebrochenen Zahlen sind nur so hoch, wie es die angezeigte Zahl erfordert, und nicht mehr bis zu dreimal so hoch.
    - **Ledger (Tabellenkalkulation)**: Kopf- und Fußzeilen zeigen und drucken ihre Schriftarten, Größen sowie Fett, Kursiv, Unterstrichen und Durchgestrichen. Die Seitenlayout-Ansicht blendet Lineale und Seitenränder aus, wenn die Datei dies vorgibt.
    - **Quire (Textverarbeitung)**: Linien und Polygone aus älteren Word-Dateien (VML) sitzen an der in der Datei festgelegten Position samt umfließendem Text und bleiben dort beim Speichern erhalten. Polygone zeigen ihre Füllung.
    - **Quire (Textverarbeitung)**: Der Bundsteg eines Abschnitts mit Schreibrichtung von rechts nach links liegt auf der rechten Seite.
    - **Quire (Textverarbeitung)**: Verteilt ausgerichteter Text verteilt seine Buchstaben über jede Zeile, einschließlich der letzten.
    - **Quire (Textverarbeitung)**: Automatische Textfarbe wird erst bei so dunkler Schattierung weiß, wie Word es verlangt; auf mittleren Farbtönen bleibt sie schwarz.
    - **Lectern (Präsentationen)**: Eine Folie mit eigener Farbzuordnung, etwa eine schwarze Folie in einer weißen Präsentation, behält diese beim Speichern bei. Hintergründe mit Farbverlauf nutzen die vom Folienmaster zugewiesenen Farben.
    - **Lectern (Präsentationen)**: Aufzählungszeichen tragen die in der Datei definierte Farbe, und ein leerer Absatz zeigt kein Aufzählungszeichen an.
    - **Lectern (Präsentationen)**: Innerhalb seiner Form gedrehter Text wird entsprechend angezeigt und gespeichert; Text in einem rechtwinkligen Dreieck bleibt innerhalb der Form.
    - **Lectern (Präsentationen)**: Formen in einer Gruppe behalten beim Speichern ihre exakte Position und Größe, auch in Gruppen mit sehr kleinen inneren Koordinaten.
    - **Lectern (Präsentationen)**: 3D-Formen mit Drahtgittermaterial zeigen ausschließlich ihre Kanten an.
    - **Lectern (Präsentationen)**: Schatten behalten beim Speichern der Folie ihre Neigung, Ausrichtung und weiteren Einstellungen.
    - **Lectern (Präsentationen)**: Um die Zeilen des gerade bearbeiteten Textes erscheint kein zweiter gestrichelter Rahmen mehr.
    - **Quire (Textverarbeitung)**: Eine mit „Änderungen nachverfolgen“ hinzugefügte oder gelöschte Tabellenzeile behält ihre Markierung beim Speichern. Eine gelöschte Zeile ist rosa eingefärbt; Annehmen oder Ablehnen entfernt bzw. behält die gesamte Zeile.
    - **Quire (Textverarbeitung)**: Formen in Gruppen älterer Word-Dateien (VML), bei denen eine Koordinate fehlt, erscheinen wieder auf der Seite.
    - **Quire (Textverarbeitung)**: Mehrere aufeinanderfolgende Tabulatoren zu einem Tabstopp am rechten Seitenrand füllen nicht mehr Zeile um Zeile mit Unterstrichen.
    - **Quire (Textverarbeitung)**: Eine frei positionierbare Tabelle in einer Kopf- oder Fußzeile steht an der in der Datei vorgegebenen Position, schiebt den Seitentext nicht mehr nach unten und wird vom Text umflossen.
    - **Quire (Textverarbeitung)**: Text beginnt neben einer frei positionierbaren Tabelle, die von einer anderen Tabelle nach unten verschoben wurde, statt darüber.
    - **Lectern (Präsentationen)**: Text behält und zeigt runde und rechteckige Farbverläufe, transparente Verlaufsfarben sowie transparente oder gepunktete Konturen; Text ohne Kontur behält diese Einstellung.
    - **Lectern (Präsentationen)**: Eine Form, deren Leuchteffekt keinen Radius hat, erhält beim Anzeigen oder Speichern keinen Lichtschein mehr.
    - **Lectern (Präsentationen)**: Beschriftungen in den gedrehten Teilen einer SmartArt-Matrix stehen aufrecht.
    - **Lectern (Präsentationen)**: Zentrierter Text in einem zu niedrigen Kasten ragt oben und unten gleichermaßen hinaus statt nur nach unten.
    - **Lectern (Präsentationen)**: Leere Absätze haben genau die Höhe der in der Datei festgelegten Schriftgröße.
    - **Lectern (Präsentationen)**: Eine Tabelle, deren Formatvorlage in der Datei nicht beschrieben ist, zeigt schlichte Linien statt der Füllungen der Standardvorlage; „Mittel – Formatvorlage 1“ sieht wie in PowerPoint aus. Die Außenlinie einer Tabelle verläuft an den Kanten auch entlang verbundener Zellen.
    - **Lectern (Präsentationen)**: Text in Pyramiden und anderem SmartArt, das Form und Text trennt, hat die von PowerPoint vorgesehene Farbe statt Weiß.
    - **Lectern (Präsentationen)**: Diagramme zeigen das Hintergrundbild oder die Textur sowie die Umrandung in ihrer eigenen Breite an und behalten beides beim Bearbeiten des Diagramms.
    - **Lectern (Präsentationen)**: Gedrehter und gestapelter Text in Tabellenzellen wird entsprechend dargestellt.
    - **Zeichnen (alle Editoren)**: Die Trichterform wird wie in Office als Becher mit hohlem Rand dargestellt.
    - **Lectern (Präsentationen)**: Textspalten werden wie in PowerPoint nacheinander gefüllt statt gleichmäßig verteilt.
    - **Quire (Textverarbeitung)**: Diagramme und SmartArt innerhalb einer Formengruppe werden mit ihr zusammen angezeigt und bleiben beim Aufheben der Gruppierung erhalten.
    - **Quire (Textverarbeitung)**: Ein in der Datei nur deklarierter Formtyp erscheint nicht mehr als graues „Picture“-Kästchen, das den Text verdrängt.
    - **Bilder (alle Editoren)**: Symbole in WMF- und EMF-Bildern, etwa Optionsfelder eines Formulars, sind rund um ihre Form transparent statt mit schwarzen Ecken versehen.
    - **Quire (Textverarbeitung)**: SmartArt-Text zeigt seine Aufzählungszeichen und Nummerierungen an.
    - **Quire (Textverarbeitung)**: Text in Formeln behält seine Farbe, und eine Formel mit angrenzendem Leerzeichen bleibt im Fließtext statt zentriert zu werden.
    - **Quire (Textverarbeitung)**: Akut-, Gravis-, Ring- und Punktakzente in Formeln stehen so nahe am Buchstaben wie die übrigen Akzente.
    - **Ledger (Tabellenkalkulation)**: Datenbalken in Bereichen mit negativen Zahlen beginnen an einer gestrichelten Nulllinie: Negative Balken laufen in eigener Farbe nach links, und für 0 wird kein Balken gezeichnet.
    - **Diagramme (alle Editoren)**: Ein Ringdiagramm mit mehreren Datenreihen zeigt für jede Reihe einen eigenen Ring samt Beschriftungen, und sein Loch entspricht der in der Datei festgelegten Größe.
    - **Diagramme (alle Editoren)**: Hinter Diagrammtiteln und Legenden definierte Hintergrundkästen werden gezeichnet und gespeichert, sodass weißer Text darauf lesbar bleibt.
    - **Ledger (Tabellenkalkulation)**: Beschriftungen von Kontrollkästchen und Optionsfeldern stehen rechts, mittig, oben oder unten, genau wie es die Datei vorgibt.
    - **Diagramme (alle Editoren)**: Auf einem Diagramm gezeichnete Textfelder und Pfeile werden angezeigt und bleiben beim Bearbeiten des Diagramms erhalten.
    - **Diagramme (alle Editoren)**: Balken und Säulen zeigen die in der Datei festgelegte Kontur samt Farbe, Breite und Strichart, auch in der Legende. Diagramme in Quire übernehmen ihre Farben aus dem Dokumentdesign.
    - **Quire (Textverarbeitung)**: Der Schatten einer Form dunkelt eine transparente Füllung nicht mehr ab; er ist ebenso schwach wie die Füllung.
    - **Quire (Textverarbeitung)**: Blockbögen mit dicker Kontur haben keine Spitze mehr an der Ecke, und der Leuchteffekt um eine Form ist so stark und breit wie in Word.
    - **Quire (Textverarbeitung)**: Textfelder mit vertikalem Text, die sich an den Inhalt anpassen, zeigen sämtliche Zeilen an.
    - **Quire (Textverarbeitung)**: SmartArt-Text nutzt die Schriftart des Dokumentdesigns und wird nicht mehr abgeschnitten.
    - **Quire (Textverarbeitung)**: Begrenzungszeichen wie ∥ und 〈 〉 in Formeln berühren den eingeschlossenen Inhalt nicht mehr.
    - **Lectern (Präsentationen)**: Mit einem Bild gefüllte Formen behalten und zeigen dessen Umfärbung (z. B. Graustufen oder Schwarzweiß) sowie den Zuschnitt.
    - **Lectern (Präsentationen)**: Diagramme aus Office 2016, wie Wasserfalldiagramme, bleiben nach dem Speichern der Folie Diagramme; zuvor blieb nur das Vorschaubild erhalten.
    - **Lectern (Präsentationen)**: Eine SmartArt-Kreismatrix ohne gespeicherte Zeichnung wird wie in PowerPoint mit vier Quadranten und je einer Karte mit Aufzählungspunkten angeordnet.
    - **Lectern und Quire**: Jeder Absatz von WordArt entlang eines Kreises erhält seinen eigenen Kreis.
    - **Lectern (Präsentationen)**: Ein Absatz ohne Aufzählungszeichen erbt keines mehr, auch nicht nach der Bearbeitung seines Textes.
    - **Lectern (Präsentationen)**: Weiche Kanten blenden auch Linien und deren Pfeilspitzen aus; eine dünne Linie mit breiter weicher Kante ist wie in PowerPoint nicht mehr sichtbar.
    - **Ledger (Tabellenkalkulation)**: Datenbalken mit Farbverlauf enden wie in Excel in einem hellen Ton ihrer eigenen Farbe statt in Weiß.
    - **Ledger (Tabellenkalkulation)**: Der Text einer Kopfzeile endet an der Filterschaltfläche statt dahinter weiterzulaufen. Zellen in Tw Cen MT oder Futura Lt BT erhalten bei fehlender Schriftart eine schmale Ersatzschrift, damit der Text in die Spalte passt.
    - **Diagramme (alle Editoren)**: Manuell verschobene Titel oder Legenden werden an dieser Position angezeigt und bleiben dort beim Speichern erhalten.
    - **Ledger (Tabellenkalkulation)**: Auf einem Blatt mit Daten fordert die Seitenlayout-Ansicht nur auf der leeren Seite unter dem Mauszeiger oder mit der aktiven Zelle zur Dateneingabe auf.
    - **Diagramme (alle Editoren)**: Diagramme mit abgerundeten Ecken zeigen diese an, und die Kästen von Titeln und Legenden zeigen ihre Schatten; beides bleibt beim Speichern erhalten.
    - **Quire (Textverarbeitung)**: Textfelder mit vertikalem mongolischem Text stellen ihn von oben nach unten in von links nach rechts aufeinanderfolgenden Zeilen dar.
    - **Quire (Textverarbeitung)**: Text und Tabellen in Dreiecken, Ellipsen und Rauten bleiben innerhalb der Form.
    - **Quire (Textverarbeitung)**: Ein durch einen Absatz gelöschter Tabstopp einer Formatvorlage verschiebt dessen Text nicht mehr.
    - **Quire (Textverarbeitung)**: Formen mit 3D-Drehung, Tiefe, Kontur, Abschrägung oder Drahtgitter wirken wie massive Körper.
    - **Quire (Textverarbeitung)**: Mit einem Bild gefülltes WordArt aus älteren Word-Dateien (VML) zeigt das Bild anstatt weiß auf weiß zu erscheinen.
    - **Diagramme (alle Editoren)**: Die Umrandungen von Diagrammbereich und Zeichnungsfläche tragen Breite, Farbe und Strichart aus der Datei. Datenbeschriftungen zeigen die gefüllten und schattierten Kästen hinter ihnen an.
    - **SmartArt (alle Editoren)**: Ohne gespeicherte Zeichnung abgelegte Gleichungs- und divergierende Radialdiagramme verwenden ihre eigenen Formen statt einer Balkenliste; in Quire und Ledger gilt dies auch für vertikale Blocklisten.
    - **Quire (Textverarbeitung)**: Text im 3D-Format zeigt seine Kontur und Abschrägung an.
    - **Quire (Textverarbeitung)**: Ein im Dokument festgelegter Fußnotentrennzeichen-Text wird zwischen Seite und Fußnoten angezeigt.
    - **Ledger (Tabellenkalkulation)**: Textfelder und Formen zeigen die Unterstreichungen ihres Textes (doppelt, fett, gestrichelt, gewellt u. a.) in der Farbe aus der Datei an und behalten sie beim Speichern.
    - **Ledger (Tabellenkalkulation)**: Buchstaben in Textfeldern und Formen stehen enger oder weiter auseinander, wenn die Datei dies vorgibt.
    - **Ledger (Tabellenkalkulation)**: Eine PivotTable im kompakten Format mit der Vorlage „Hell 22“ zeigt wie in Excel fette Überschriften und Zeilenbeschriftungen in einem grauen Raster.
    - **Ledger (Tabellenkalkulation)**: PivotTable-Kopfzeilen zeigen einen Trichter bei gefiltertem Feld und einen Pfeil bei sortiertem Feld. Die Schaltfläche `[-]` bei Zahlen oder Datumswerten steht direkt daneben, und ein solcher Eintrag ist rechtsbündig in der Zelle ausgerichtet.
    - **Diagramme (alle Editoren)**: Manuell verschobene Datenbeschriftungen von Liniendiagrammen halten Abstand zum Diagrammrahmen; breite Beschriftungen werden wie in Excel umgebrochen.
    - **Quire (Textverarbeitung)**: Ein Seitenhintergrund mit zweifarbigem Muster übernimmt die Farben der Datei und wiederholt sich in Originalgröße statt als über die Seite gestrecktes Schwarzweißbild.
    - **Diagramme (alle Editoren)**: Flächendiagramme zeigen ihre Datenbeschriftungen an, und die Größenachse von gestapelten Diagrammen (100 %) endet bei 100 %.
    - **Quire (Textverarbeitung)**: Leuchteffekt und Schatten einer Formengruppe werden angezeigt, und ein der Gruppe zugewiesener Schatten wird gespeichert.
    - **Quire (Textverarbeitung)**: Von der Tabelle festgelegte Rahmenlinien werden auch dort gezeichnet, wo eine Zellseite ohne Breitenangabe auf „none“ steht – genau wie in Word.
    - **Quire (Textverarbeitung)**: Horizontale Linien aus älteren Word-Dateien (VML) sind so breit wie der Text oder nehmen den in der Datei angegebenen Anteil ein.
    - **Quire (Textverarbeitung)**: Hohe Klammern in Formeln berühren das nachfolgende Element nicht mehr, und die Grenzen von Summenzeichen halten Abstand zu den Zeilen darüber und darunter.
    - **Lectern (Präsentationen)**: Konturen mit Farbverlauf werden angezeigt und gespeichert, und transparenter Text bleibt transparent.
    - **Lectern (Präsentationen)**: Text, der aufrecht bleiben soll, steht in einer gedrehten Form waagerecht – auch während der Bearbeitung –, und Text in Pfeillegenden bleibt in seinem Rahmen.
    - **Lectern (Präsentationen)**: 3D-Formen unter einer isometrischen Kamera werden wie in PowerPoint geneigt und beleuchtet; die Seitenflächen einer 3D-Form erhalten die Farbe ihrer Kontur.
    - **Lectern (Präsentationen)**: Die SmartArt-Layouts „Akzentprozess“ und „Durchgehender Blockprozess“ entsprechen PowerPoint.
    - **Diagramme (alle Editoren)**: Die Legende neben gestapelten Säulen führt die Datenreihen von oben nach unten auf, und Diagrammtitel behalten ihre Zeilenumbrüche.
    - **Ledger (Tabellenkalkulation)**: Entspricht der Mittelpunkt einer dreifarbigen Farbskala dem niedrigsten oder höchsten Wert, erhalten die Zellen wie in Excel die Farbe dieses Endes.
    - **Diagramme (alle Editoren)**: 3D-Balken und -Säulen auf einer Datumsachse stehen an ihren jeweiligen Daten mit Platz für die Monate dazwischen; leere Punkte hinterlassen keinen flachen Kasten mehr.
    - **Diagramme (alle Editoren)**: Einzelne Balken eines gedrehten 3D-Balkendiagramms behalten ihre eigene Farbe, und transparente Farben einzelner Balken und Säulen werden angezeigt und beibehalten.
    - **Quire (Textverarbeitung)**: Strict-Open-XML-Dokumente bleiben beim Speichern in jedem Teil Strict; zuvor lehnte Word sie als beschädigt ab. Bereits auf diese Weise gespeicherte Dateien werden durch erneutes Speichern repariert.
    - **Quire (Textverarbeitung)**: Bei gemusterten Seitenhintergründen stimmen die beiden Farben nun in der richtigen Reihenfolge.
    - **Quire (Textverarbeitung)**: Formen und Textfelder aus älteren Word-Dateien (VML) zeigen ihre Farbverläufe sowie ihre schrägen, doppelten und geprägten Schatten.
    - **Quire (Textverarbeitung)**: Ein leeres Textfeld, das sich an seinen Text anpasst, verdeckt nicht mehr den dahinterliegenden Inhalt.
    - **Diagramme (alle Editoren)**: Gestapelte 3D-Flächendiagramme werden perspektivisch dargestellt und bleiben 3D; die Legende daneben führt die Datenreihen von oben nach unten auf.
    - **Quire (Textverarbeitung)**: Eine Tabellenspalte ist breit genug für eine darin verschachtelte Tabelle.
    - **Lectern (Präsentationen)**: Bild-Aufzählungszeichen werden angezeigt und beim Speichern beibehalten; zuvor wurden sie zu Punkten.
    - **Lectern (Präsentationen)**: Die SmartArt-Layouts „Bildakzentblöcke“ und „Tabellenliste“ entsprechen PowerPoint.
    - **Zeichnen (alle Editoren)**: 3D-Formen unter einer achsenversetzten isometrischen Kamera sind korrekt geneigt und zeigen die richtigen Seitenflächen, auch durch Öffnungen hindurch.
    - **Lectern (Präsentationen)**: 3D-Formen erhalten unter gedrehtem hartem Licht und in nach links gerichteter Perspektive die gleiche Beleuchtung wie in PowerPoint.
    - **Lectern (Präsentationen)**: WordArt wird ohne in der Datei fehlende Einstellungen gespeichert, nachfolgende Leerzeichen nehmen wie in PowerPoint Platz ein, und Text in fehlendem Arial Black besitzt die richtige Breite.
    - **Diagramme (alle Editoren)**: Nebeneinanderliegende Balken eines horizontalen Balkendiagramms sowie die zugehörige Legende verlaufen wie in Excel von unten nach oben. Große oder fette Beschriftungen stehen hinter dem Balkenende statt darauf.
    - **Diagramme (alle Editoren)**: Eine Legende mit eigener Größe setzt ihre Zeilen enger zusammen, bevor Einträge weggelassen werden.
    - **Ledger (Tabellenkalkulation)**: Eine leere Tabellenüberschrift zeigt den Namen ihrer Spalte an.
    - **Ledger (Tabellenkalkulation)**: Als Text formatierte Zahlen stehen linksbündig in ihrer Zelle.
    - **Alle Editoren**: Das Öffnen einer Datei in einem bereits geöffneten Fenster aktiviert dieses Fenster und übergibt dem Dokument den Tastaturfokus, sodass der blinkende Textcursor dort erscheint, wo zuvor eine Symbolleiste oder ein anderes Fenster den Fokus hatte. Quire zeigt den Anfang des geöffneten Dokuments statt der Scroll-Position des vorherigen.
    - **macOS**: Der blinkende Textcursor nach dem Öffnen von Dateien unter macOS wurde wiederhergestellt.
    - **Werkzeuge & Dokumentation**: CDN-Asset-Links, interaktive GUI-CRUD-Prüfungen und der Skill `atb-office-anything-diff` wurden hinzugefügt; zudem wurden der plattformübergreifende Download-/Installationsleitfaden und die Dokumentation aktualisiert.

<a id="release-v1-7-0"></a>

??? note "v1.7.0 · 2026-12-27 · 4 neu · 57 behoben"

    [Diese Version auf GitHub ansehen ↗](https://github.com/aitobox/ATBOffice/releases/tag/v1.7.0)

    **Hinzugefügt**

    - **KI-Assistenten (MCP)**: Die Downloads enthalten jetzt den MCP-Server, und `atboffice --mcp` ist der einzige Befehl, den ein Client benötigt: Er arbeitet im laufenden ATBOffice, sofern dies erlaubt ist, und andernfalls direkt auf Dateien; `--headless` arbeitet stets auf Dateien.
    - **KI-Assistenten (MCP)**: **Extras > KI-Assistent (MCP-Konsole)** startet und stoppt den Server, protokolliert jeden Aufruf eines Assistenten und kann dessen letzten Schritt rückgängig machen, bietet sofort kopierbare Einstellungen für Claude Desktop, Cursor, Antigravity und Claude Code samt Verbindungstest und listet alle geöffneten Dokumente auf. Ein Feld in der Statusleiste jedes Fensters zeigt den Serverstatus und den laufenden Aufruf an.
    - **KI-Assistenten (MCP)**: Assistenten können Dokumente erstellen, als PDF, PNG oder in jedem vom Editor unterstützten Speicherformat exportieren sowie Gliederung und Auswahl eines Dokuments in einem einzigen Aufruf auslesen. Von einem Assistenten geöffnete Word- und PowerPoint-Dokumente lassen sich wie Arbeitsmappen in einem Fenster anzeigen.
    - **KI-Assistenten (MCP)**: Eine Einstellung beschränkt Assistenten auf die aktuell geöffneten Dokumente. Ein Assistent überschreibt niemals eine andere Datei ohne ausdrücklichen Hinweis.

    **Behoben**

    - **Lectern (Präsentationen)**: Bilder, die einen Folienhintergrund oder eine Form füllen, behalten ihre Transparenz und Kachelung auf der Folie wie in der gespeicherten Datei; zuvor wurden sie undurchsichtig und gestreckt.
    - **Lectern (Präsentationen)**: Mit einem Bild gefüllter Text zeigt und behält das Bild statt eines Farbverlaufs, und WordArt mit dem Effekt „Transformieren“ füllt seine Form wie in PowerPoint.
    - **Lectern (Präsentationen)**: Gedrehte Formen in einer ungleichmäßig gestreckten Gruppe haben die korrekte Größe und Position.
    - **Lectern (Präsentationen)**: Tabellenzeilen sind hoch genug für umgebrochenen Text, die eigene Füllung der Tabelle wird gespeichert, und nicht fett gesetzter Überschriftentext bleibt unverändert.
    - **Lectern (Präsentationen)**: Absätze mit Schreibrichtung von rechts nach links zeigen ihr Aufzählungszeichen rechts und behalten ihre Richtung beim Speichern.
    - **Lectern (Präsentationen)**: Gekrümmte Verbindungslinien mit drei oder vier Biegungen werden als Kurven statt als Kästen gezeichnet.
    - **Lectern (Präsentationen)**: Das SmartArt-Layout „Multidirektionaler Zyklus“ zeigt abgerundete Kästen und Pfeile, die in beide Richtungen zeigen.
    - **Quire, Ledger und Lectern**: Diagramme, die Flächen, Säulen und Linien mischen, zeigen alle Datenreihen auf der jeweils in der Datei angegebenen Achse. In Ledger ersetzt das Bearbeiten einer Zelle ein solches Diagramm beim Speichern nicht mehr durch ein Flächendiagramm.
    - **Quire, Ledger und Lectern**: Linien in kombinierten Diagrammen haben die Markierungen und Breite aus der Datei (oder keine), und die rechte Achse beschriftet jede Stufe.
    - **Ledger (Tabellenkalkulation)**: Ein Blatt, das mit einer weit rechts ausgewählten Zelle gespeichert wurde, öffnet sich wie in Excel bei Spalte A.
    - **Ledger (Tabellenkalkulation)**: Die Gliederung blendet Schaltflächen für Gruppen innerhalb einer eingeklappten Gruppe aus.
    - **Ledger (Tabellenkalkulation)**: Beschriftungen von Kontrollkästchen, Schaltflächen und anderen Formularsteuerelementen verwenden Schriftart, Größe, Farbe und Stil aus der Datei.
    - **Ledger (Tabellenkalkulation)**: Bei aktivem AutoFilter werden die verbleibenden Zeilennummern wie in Excel blau dargestellt.
    - **Quire (Textverarbeitung)**: Tabellen von rechts nach links zeigen ihre erste Spalte rechts, und Lineal, Spaltenziehen sowie „Spalte einfügen“ folgen der dargestellten Reihenfolge.
    - **Quire (Textverarbeitung)**: Endnoten werden mit `i, ii, iii` nummeriert, sofern die Datei nichts anderes vorgibt, und der Text einer Fuß- oder Endnote beginnt mit ihrer Nummer.
    - **Quire (Textverarbeitung)**: Spalten mit der Option „Zwischenlinie“ zeigen die Trennlinie auch auf der Seite und nicht nur in der Dialogvorschau.
    - **Quire (Textverarbeitung)**: Absatzrahmen mit Schatten zeigen diesen nun an.
    - **Quire und Lectern**: Das traurige Gesicht, das neutrale Gesicht und die erhobene Hand aus Wingdings werden korrekt dargestellt; das traurige Gesicht erschien zuvor als Aufzählungspunkt.
    - **Quire (Textverarbeitung)**: Seitenhintergründe mit einem Verlauf „von der Mitte“ wiederholen sich wie in Word über die gesamte Seite.
    - **Lectern (Präsentationen)**: Präsentationen mit eingebettetem WAV-Ton öffnen sich nach dem Speichern wieder in PowerPoint; zuvor wurde der Ton als einfaches Bild gespeichert.
    - **Lectern (Präsentationen)**: Leuchteffekte und Schatten in einer Designfarbe werden in dieser Farbe gezeichnet und beim Speichern beibehalten, statt schwarz zu werden.
    - **Lectern (Präsentationen)**: Diagramme mit eigenem Design nutzen dessen Farben.
    - **Quire, Ledger und Lectern**: Datumsangaben und formatierte Zahlen auf der Kategorieachse eines Diagramms erscheinen als solche statt als fortlaufende Zahlen, werden bei Platzmangel gedreht, und Flächendiagramme sind deckend, sofern die Datei keine Transparenz festlegt.
    - **Quire, Ledger und Lectern**: Netzdiagramme beschriften ihre Größenachse, halten Kategoriebeschriftungen vom Netz fern, zeigen geschlossene Ringe und stellen in der Legende eine Linie dar.
    - **Lectern (Präsentationen)**: Rückgängig macht einen Befehl wie „Neue Folie“ in einem einzigen Schritt rückgängig; zuvor schob sich ein zusätzlicher „Edit“-Schritt davor.
    - **KI-Assistenten (MCP)**: Das Speichern eines passwortgeschützten Dokuments durch einen Assistenten erhält den Schutz, und ein Dokument wird in seinem Fenster gefunden, selbst bevor der erste Befehl darin ausgeführt wurde.
    - **Quire (Textverarbeitung)**: Farbig gestaltete Unterstreichungen werden in ihrer Farbe gezeichnet, und beim Speichern bleiben Farbe und Designfarbe erhalten.
    - **Quire (Textverarbeitung)**: Absätze von rechts nach links stehen auf der Seite, die Word vorsieht, wenn Ausrichtung und Schreibrichtung aus unterschiedlichen Quellen (etwa Formatvorlage und Absatz) stammen.
    - **Quire (Textverarbeitung)**: Text in Tabellenzellen kann von oben nach unten oder von unten nach oben verlaufen, wobei Textcursor, Klicks und Markierung folgen; Zeilen leerer Zellen sind so niedrig wie in Word.
    - **Quire (Textverarbeitung)**: Vertikal verbundene Zellen zeigen die Rahmenlinien aller überspannten Zeilen.
    - **Quire (Textverarbeitung)**: Ein Dokument, das auf einer geraden Seite beginnt, startet auf Seite 2 – ohne leere Seite oder später vertauschte Kopf- und Fußzeilen.
    - **Quire, Ledger und Lectern**: Diagramme in Strict-OOXML-Dateien zeigen ihre eigenen Daten statt eines Beispieldiagramms.
    - **Ledger (Tabellenkalkulation)**: Um etwa 45 Grad oder mehr gedrehte Formen und Bilder behalten ihre Größe aus der Datei, sowohl beim Drehen als auch nach dem Speichern. Die Anfasser eines gedrehten Objekts sitzen an seinen eigenen Ecken und Seiten, und es wird auch gedreht gedruckt.
    - **Ledger (Tabellenkalkulation)**: Farben, die manche Programme mit einem Alpha-Byte von 0 schreiben, sind nicht mehr unsichtbar, und „An Zellgröße anpassen“ verkleinert den Text, statt ihn abzuschneiden.
    - **Ledger (Tabellenkalkulation)**: Senkrecht nach unten laufender Text steht rechts in seiner Zelle, sofern nicht anders ausgerichtet; gedrehter Text wird umgebrochen und behält seine Zeilenumbrüche.
    - **Ledger (Tabellenkalkulation)**: Die rote Kommentarmarkierung sitzt in der Ecke einer verbundenen Zelle, wobei jeder Teil der Zelle den Kommentar anzeigt. Formeln in Formen werden gezeichnet und bleiben beim Ändern einer Zeichnung in der Datei erhalten.
    - **Lectern (Präsentationen)**: Auf seine Form skaliertes WordArt behält beim Speichern seine Größe statt auf 18 Punkt zu schrumpfen, und gebogener Text setzt jede Zeile samt Farbverlauf und Kontur auf einen eigenen Bogen. Das Bearbeiten des Textes entfernt den Effekt „Transformieren“ nicht mehr.
    - **Lectern (Präsentationen)**: Schwarzweißbilder verwenden und behalten den Schwellenwert der Datei; zuvor lag er stets bei 50 %.
    - **Lectern (Präsentationen)**: SmartArt-Organigramme zeigen ihre Ebenen und Assistenten wie in PowerPoint, und die Verbindungslinien von SmartArt-Diagrammen werden gezeichnet.
    - **Lectern (Präsentationen)**: Formen mit weichen Kanten blenden zu ihren Rändern hin sanft aus.
    - **Lectern (Präsentationen)**: Leuchteffekte sind so breit wie in PowerPoint; zuvor breiteten sie sich etwa dreimal so weit aus.
    - **Ledger (Tabellenkalkulation)**: Arbeitsmappen ohne Angabe, welches Programm sie berechnet hat, werden beim Öffnen neu berechnet, statt Platzhalterwerte wie 0,00 anzuzeigen; Ergebnisse aus verknüpften Arbeitsmappen bleiben erhalten.
    - **Ledger (Tabellenkalkulation)**: Beim Speichern bleiben geteilte Fenster, die erste Zelle fixierter Fensterbereiche sowie die Auswahl in jedem Teilbereich erhalten.
    - **Quire, Ledger und Lectern**: 3D-Liniendiagramme ohne Kontur für ihre Datenreihen zeigen ihre Linien statt eines leeren Rasters.
    - **Quire, Ledger und Lectern**: Vertikale Achsentitel aus gestapelten Buchstaben werden entsprechend dargestellt, und 3D-Diagramme zeigen den Titel ihrer Tiefenachse.
    - **Ledger (Tabellenkalkulation)**: Bedingte Formatierungen zeichnen und behalten ihre Rahmenlinien; Kopf- und Fußzeilen tragen in der Seitenlayout-Ansicht und im Druck die Farben aus der Datei.
    - **Quire (Textverarbeitung)**: Dokumente mit gruppierten Formen aus älteren Word-Versionen werden mit genau einer Kopie der Gruppe gespeichert; zuvor fügte jeder Speichervorgang weitere Kopien mit falschen Größen hinzu.
    - **Quire (Textverarbeitung)**: Gewinkelte Verbindungslinien aus älteren Word-Versionen erscheinen als Linien samt Pfeilspitzen statt als weiße Kästen, und Formen erhalten Füllung, Kontur und Gestalt entsprechend ihrem Typ.
    - **Quire (Textverarbeitung)**: Textkonturen können Farbverläufe, Doppellinien und gestrichelte Linien sein und lassen die Buchstaben klar erkennbar.
    - **Quire (Textverarbeitung)**: Leuchteffekte bleiben nahe an den Buchstaben, schräge Textschatten werden gezeichnet, und Textspiegelungen blenden wie in Word aus. Auch Textleuchteffekte in Ledger fallen enger aus.
    - **Quire (Textverarbeitung)**: Doppelte, dreifache, dick-dünne und dünn-dicke Rahmenlinien von Tabellen, Absätzen und Seiten werden als getrennte Linien gezeichnet.
    - **Lectern (Präsentationen)**: WordArt behält beim Speichern seinen 3D-Look und wird gedreht, extrudiert, umrandet und abgeschrägt dargestellt. Die „Curve“-Transformationen nutzen – auch in Quire – die Kurven aus PowerPoint.
    - **Lectern (Präsentationen)**: Text ohne eigene Schriftgröße übernimmt die PowerPoint-Standardgröße und wird ohne explizite Größe gespeichert, sodass er nicht mehr schrumpft. Vertikaler Text mit zentrierten Spalten steht in der Mitte seiner Form.
    - **Lectern (Präsentationen)**: SmartArt-Layouts vom Typ „Vertikale Kastenliste“ zeigen Balken an den Rahmen, und „Einfache Blockliste“ zeigt Unterpunkte als Aufzählungszeichen. Die untersten Kästen eines Organigramms hängen in einer Spalte.
    - **Quire, Ledger und Lectern**: Gleichheits- und Ungleichheitsformen folgen ihren Anpassungen, und Wolken zeigen den Umriss aus PowerPoint.
    - **Lectern (Präsentationen)**: Tabellen zeigen ihren äußeren Schatten. Abgeschrägte Formen besitzen beleuchtete Kanten, und Text in einer Wolke wird innerhalb der Form umgebrochen.
    - **CI & Dokumentation**: Begrenzte `zypper`-Wiederholungsversuche und Überspringen von `publish-release` bei abgebrochenen Jobs in der Release-CI; außerdem wurde die MCP-Benutzerdokumentation hinzugefügt bzw. aktualisiert.

<a id="release-v1-6-0"></a>

??? note "v1.6.0 · 2026-12-26 · 3 neu · 8 geändert · 30 behoben"

    [Diese Version auf GitHub ansehen ↗](https://github.com/aitobox/ATBOffice/releases/tag/v1.6.0)

    **Hinzugefügt**

    - **Quire (Textverarbeitung)**: Formeln zeigen Akzente, Überstriche, Klammern, Grenzwerte und Gleichungsarrays an, die zuvor unsichtbar blieben.
    - **Lectern (Präsentationen)**: Spiegelungen und Leuchteffekte von Formen, Bildern und Text werden jetzt angezeigt; zuvor blieben sie nur in der Datei gespeichert.
    - **Quire (Textverarbeitung)**: WordArt aus älteren Word-Dokumenten wird in seiner eigentlichen Form – etwa als Bogen, Welle oder Dreieck – statt als einfacher Text dargestellt.

    **Geändert**

    - **Quire (Textverarbeitung)**: Lange Dokumente mit vielen Abschnitten öffnen deutlich schneller; ein 338-seitiges Buch benötigt 4 Sekunden statt 30.
    - **Quire (Textverarbeitung)**: Kommentarblasen stehen auf einem hellen Streifen neben der Seite. Lange Kommentare werden gekürzt, damit alle Platz finden, mit `...` an den ausgelassenen Stellen.
    - **Quire, Ledger und Lectern**: Flache Balken- und Säulendiagramme behalten Abstandsbreite und Überlappung aus der Datei.
    - **Ledger (Tabellenkalkulation)**: Große Arbeitsmappen voller Formeln reagieren sofort. Die erste Bearbeitung nach dem Öffnen sowie Rückgängig, Wiederholen, Einfügen und Ausfüllen berechnen nur noch die von den geänderten Zellen abhängigen Formeln neu. In einer Arbeitsmappe mit 118.000 Formeln dauert eine Änderung unter 0,1 Sekunden statt Minuten. In der Datei gespeicherte Ergebnisse bleiben sichtbar, bis sich eine Abhängigkeit ändert, sofern die Datei keine vollständige Neuberechnung verlangt.
    - **Ledger (Tabellenkalkulation)**: Auf einem geschützten Blatt nicht erlaubte Befehle sind entsprechend den festgelegten Schutzberechtigungen ausgegraut.
    - **Quire, Ledger und Lectern**: Diagrammtitel und Legenden ohne eigene Farbe werden schwarz dargestellt, und perspektivische 3D-Balkendiagramme füllen ihren Diagrammbereich wie in Excel aus.
    - **Quire, Ledger und Lectern**: Ribbon-Gruppen rücken enger zusammen, bevor eine davon eingeklappt wird. In Ledger zeigen die Schaltflächen „Einfügen“, „AutoSumme“, „Ausfüllen“ und „Löschen“ auf der Registerkarte „Start“ ihre Namen an.
    - **Lectern (Präsentationen)**: Präsentationen mit großen eingebetteten Schriftarten öffnen sich um ein Vielfaches schneller; die Schriften werden erst entpackt, sobald die Folien auf dem Bildschirm erscheinen.

    **Behoben**

    - **Updates**: Das Update-Fenster bringt die Anwendung nicht mehr gelegentlich zum Absturz, wenn ein Update fehlschlägt oder abgebrochen wird oder während eines Downloads `Esc` gedrückt wird; `Esc` bricht den Download ab. Das Schließen des Fensters während eines Downloads friert es nicht mehr fünf Sekunden lang ein.
    - **Ledger (Tabellenkalkulation)**: Formeln, die einen definierten Namen, eine Tabellenspalte oder einen Blattnamen in abweichender Groß-/Kleinschreibung verwenden, folgen nun jeder Bearbeitung und nicht nur der ersten.
    - **Ledger (Tabellenkalkulation)**: Beim Tippen in eine geschützte Zelle erscheint die Warnung nur noch einmal statt pro Tastendruck; im Ribbon verweist sie auf „Überprüfen > Blattschutz aufheben“.
    - **Ledger (Tabellenkalkulation)**: Das vertikale Lineal der Seitenlayout-Ansicht bleibt nicht mehr leer, wenn die ausgewählte Zelle auf einer Seite außerhalb des Sichtbereichs liegt.
    - **Ledger (Tabellenkalkulation)**: Text in einer nicht installierten chinesischen Schriftart wird wie in Excel in einer Serifenschrift dargestellt.
    - **Quire (Textverarbeitung)**: `Tab` und `Umschalt+Tab` springen wieder zwischen Tabellenzellen, statt das Dokument zu verlassen – auch in verschachtelten Tabellen.
    - **Quire und Lectern**: SmartArt-Text auf seitlich liegenden Formen ist waagerecht lesbar und bleibt innerhalb der Form.
    - **Quire (Textverarbeitung)**: Der Abstand zwischen chinesischen Zeichen und lateinischem Text bzw. Ziffern wird angezeigt, Füllpunkte richten sich sauber aus, dünne Zeichenrahmen sind grau, und Beschriftungen im Dialog „Seite einrichten“ zeigen kein `&` mehr.
    - **Quire, Ledger und Lectern**: Wolken, Wolkenlegenden, Abschrägungen, Sonnen, Mehrdokument-Symbole und doppelte Pfeillegenden werden vollflächig gefüllt statt weiße Löcher zu zeigen.
    - **Lectern (Präsentationen)**: Typografische Anführungszeichen in vertikalem chinesischem Text liegen seitlich und belegen ein halbes Zeichen, sodass Spalten genau dort umbrechen wie in PowerPoint.
    - **Lectern (Präsentationen)**: Eine neue Folie zeigt die Platzhalterhinweise ihres Layouts im eigenen Stil des Layouts, damit sie auf dunklen Designs lesbar bleiben, und die Eingabe startet in diesem Stil. Ein Objekt, das den Hinweis eines leeren Platzhalters nur berührt, blendet ihn nicht mehr aus.
    - **Lectern (Präsentationen)**: Die Statusleiste zeigt den Namen des Designs statt „Master slideMaster1“.
    - **Lectern (Präsentationen)**: Präsentationen mit Video oder Ton öffnen sich nach dem Speichern wieder in PowerPoint. Zuschnitt des Vorschaubildes sowie Wiedergabe- und Pause-Aktionen bleiben erhalten.
    - **Lectern (Präsentationen)**: Bilder in einem Platzhalter übernehmen Position, Größe und Form aus dem Layout und bleiben beim Speichern im Platzhalter.
    - **Lectern (Präsentationen)**: Beim Speichern bleiben diagonale Rahmenlinien, Liniendetails und Designfarben von Tabellenzellen erhalten. Das Ändern eines einzelnen Rahmens oder der Schattierung lässt den Rest unverändert.
    - **Lectern (Präsentationen)**: Nummerierte Listen laufen nach einem eingerückten Absatz ohne Nummer weiter. Das Speichern schreibt die Designschrift nicht mehr in Text, der dem Design folgt, und behält die Schriftarten von Aufzählungszeichen.
    - **Lectern (Präsentationen)**: Ein Aufzählungszeichen bleibt auf der Zeile seines Textes, wenn das erste Wort breiter als die Zeile ist, und Datumsfelder mit eigenem Format zeigen den Text aus der Datei an.
    - **Quire, Ledger und Lectern**: 3D-Säulendiagramme mit Tiefenachse werden wie in PowerPoint perspektivisch gezeichnet: schmalere Säulen, die hintere Reihen sichtbar lassen, Reihennamen entlang der Tiefenachse und weniger Schritte auf der Größenachse.
    - **Quire (Textverarbeitung)**: Seitenränder mit Schatten zeigen diesen an und behalten ihn beim Speichern des Dokuments.
    - **Quire (Textverarbeitung)**: Initialen sind so breit wie ihre Buchstaben und stehen neben dem Text oder am Rand, statt ihn zu überlagern.
    - **Quire (Textverarbeitung)**: Als Feld gespeicherte phonetische Hinweise aus Word werden zusammen mit ihrem zuvor fehlenden Bezugstext angezeigt; der Abstand des Hinweises über dem Text wird eingehalten.
    - **Quire (Textverarbeitung)**: Textwasserzeichen aus Word füllen ihre Form in einer Zeile; bei chinesischen Wasserzeichen wurde zuvor nur das erste Zeichen angezeigt.
    - **Ledger (Tabellenkalkulation)**: Arbeitsmappen mit Matrixformeln öffnen sich nach einer Bearbeitung wieder in Excel; Ledger verwechselt die Ergebnisse solcher Formeln nicht mehr mit anderen Daten und zeigt kein `#SPILL!` mehr.
    - **Ledger (Tabellenkalkulation)**: SmartArt auf einem Blatt wird angezeigt statt als Beispieldiagramm und bleibt beim Verschieben SmartArt.
    - **Ledger (Tabellenkalkulation)**: Farbverlaufs- und schraffierte Zellfüllungen sowie diagonale Rahmenlinien werden angezeigt und beim Bearbeiten der Zelle beibehalten. Excel behält die von Ledger gespeicherte Rich-Text-Formatierung, und Farbcodes erscheinen nicht mehr in Seitenkopfzeilen.
    - **Quire, Ledger und Lectern**: 3D-Kreisdiagramme werden in 3D mit herausgezogenen Segmenten dargestellt und zeigen manuell eingegebene oder verschobene Beschriftungen. Schmale Segmente platzieren ihre Beschriftung neben dem Kreis.
    - **Ledger (Tabellenkalkulation)**: Datenbalken mit automatischen Grenzen beginnen bei Null, sodass auch der kleinste Wert einen Balken erhält. Arbeitsmappen mit geänderter bedingter Formatierung lassen sich wieder speichern.
    - **Ledger (Tabellenkalkulation)**: Dauerhaft sichtbare Kommentare stehen dort, wo Excel sie platziert hat, statt benachbarte Zellen zu verdecken.
    - **Quire, Ledger und Lectern**: Punkt- und Blasendiagramme zeigen aufrechte Gitternetzlinien.
    - **Updater & Paketierung**
      - Der Thread des Update-Dialogs hat nun einen eindeutigen Eigentümer.
      - Gebündelte Schriftarten und Paketdateien sind für die Validierung im macOS App Store (`ITMS-90255`) allgemein lesbar; außerdem werden versteckte Artefaktdateien eingeschlossen und optionale Release-Uploads in der CI abgesichert.

<a id="release-v1-5-0"></a>

??? note "v1.5.0 · 2026-12-25 · 8 neu · 19 behoben"

    [Diese Version auf GitHub ansehen ↗](https://github.com/aitobox/ATBOffice/releases/tag/v1.5.0)

    **Hinzugefügt**

    - **Ledger (Tabellenkalkulation)**: Excel-97–2003-Arbeitsmappen (`.xls`) öffnen mit deutlich mehr Inhalt
      - Formeln, sämtliche definierten Namen und Blattschutz. Gespeicherte Ergebnisse bleiben sichtbar, bis sich eine Abhängigkeit ändert. Formeln mit Verweisen auf andere Arbeitsmappen, DDE-Verknüpfungen und Datentabellen werden als Werte beibehalten.
      - Bedingte Formatierungen, Datenüberprüfung und AutoFilter.
      - Bilder, Grundformen, Textfelder, Gruppen, Diagramme und Diagrammblätter. PivotTables bleiben als Werte erhalten, und Freihandformen werden ausgelassen.
    - **Korpus-Audit**: `scripts/run_corpus_audit.py --compare-libreoffice` meldet, welche Dateiinhalte LibreOffice beibehält und ATBOffice verwirft.
    - **Quire (Textverarbeitung)**: Word-Parität, Runde 7
      - Verweise: „Zitat einfügen“, „Quellen verwalten“ und „Literaturverzeichnis“ im APA-Stil. Die Quellen werden dort gespeichert, wo Word sie ablegt. Dokumente mit einem anderen Zitierstil behalten den Text ihrer Zitate.
      - Verweise: „Eintrag festlegen“ (Alt+Umschalt+X) mit Untereinträgen, Querverweisen und „Alle festlegen“ sowie „Index aktualisieren“. „Einfügen > Index“ füllt Einträge und Seitenzahlen nun automatisch aus.
      - Sendungen: ein Datensatzfeld zum Wechseln zu einem Empfänger, „Etiketten aktualisieren“ und „Fehlerprüfung“.
      - Datei > Symbolleiste anpassen: Befehle und Reihenfolge der Symbolleiste für den Schnellzugriff frei festlegen.
    - **Lectern (Präsentationen)**: In eine Präsentation eingebettete Schriftarten werden beim Öffnen genutzt – auch solche, die PowerPoint komprimiert hat. Eine installierte Schriftart gleichen Namens hat Vorrang.
    - **Ledger (Tabellenkalkulation)**: Excel-Parität, Runde 6
      - Einfügen > Sparklines: Linien-, Säulen- und Gewinn/Verlust-Diagramme direkt in Zellen. Sparklines geöffneter Dateien werden jetzt angezeigt, gedruckt und mit ihren Zellen verschoben.
      - Überprüfen: „Traditionell zu Vereinfacht“, „Vereinfacht zu Traditionell“ und „Chinesisch konvertieren“ für markierte Zellen oder das gesamte Blatt. Formeln bleiben unverändert.
      - „Texteffekte formatieren“ (Kontur, Schatten, Leuchten und Spiegelung) für Text in Formen und für Diagrammtitel.
      - Datei > Symbolleiste anpassen: Befehle und Reihenfolge der Symbolleiste für den Schnellzugriff frei festlegen.
    - **Quire (Textverarbeitung)**: Word-Parität, Runde 6
      - Datei > Dokument schützen: „Als abgeschlossen kennzeichnen“, „Mit Kennwort verschlüsseln“ und „Bearbeitung einschränken“ (nur Lesen). Ein geschütztes Dokument lehnt Änderungen durch Personen und KI-Assistenten ab, bis der Schutz aufgehoben wird. Eine Einschränkung mit Kennwort bleibt in der Datei erhalten, sperrt das Dokument aber nicht.
      - Einfügen: Deckblatt mit drei Designs, Schnellbausteine (Dokumenteigenschaften und gespeicherter Text) sowie eine Signaturzeile zum handschriftlichen Unterschreiben.
      - Überprüfen: „Übersetzen“ öffnet nach vorherigem Hinweis die Auswahl oder das gesamte Dokument auf der Google-Übersetzer-Website und fügt die eingefügte Übersetzung in den Text ein.
      - Sendungen: „Seriendruckfelder hervorheben“, „Regeln“ (Wenn...Dann...Sonst, Nächster Datensatz, Fragen), „Übereinstimmende Felder“ und „Empfänger suchen“.
    - **Quire (Textverarbeitung)**: Tabellen und Textumbruch wie in Word 2010
      - „Rahmenpunkte bearbeiten“: Punkte, um die der Text fließt, ziehen, hinzufügen und löschen. Bei „Transparent“ fließt Text auch in offene Bereiche eines Bildes.
      - Tabelleneigenschaften: Textumbruch und ein Positionierungsdialog für umflossene Tabellen.
      - Objekt formatieren: „Objekt mit Text verschieben“, „Verankern“, „Überlappen zulassen“ und „Layout in Tabellenzelle“. „Layoutoptionen“ bietet „Mit Text verschieben“, „Position auf Seite fixieren“ und „Weitere anzeigen“.
      - Start: „Phonetischer Hinweis“, „Zeichen einschließen“ sowie „Asiatisches Layout“ mit „Zeichen kombinieren“, „Zwei Zeilen in einer“ und „Text anpassen“. Dateien mit diesen Funktionen zeigen sie nun an.
      - Überprüfen: „Traditionell zu Vereinfacht“, „Vereinfacht zu Traditionell“ und „Chinesisch konvertieren“ für die Auswahl oder das gesamte Dokument.
      - Überprüfen: „Vergleichen“ zeigt Unterschiede zwischen zwei Dateien als nachverfolgte Änderungen in einem neuen Dokument. Verglichen werden Text und Tabellenzellen; Formatierungen, Kopf-/Fußzeilen und Notizen bleiben unberücksichtigt.
      - Zeichentools: Textfüllung, Textkontur und „Texteffekte formatieren“ (Schatten, Leuchten und Spiegelung) für Text in Formen.
    - **Ledger (Tabellenkalkulation)**: Textfüllung, Textkontur und Texteffekte für Formen und Textfelder. „Arbeitsmappe freigeben“ weist darauf hin, dass eine Arbeitsmappe jeweils einen Bearbeiter zulässt, und bietet stattdessen „Änderungen nachverfolgen“ an.

    **Behoben**

    - **Quire (Textverarbeitung)**: Word-Dateien behalten beim Speichern mehr Inhalt
      - Seitenverweise und Inhaltsverzeichnisse behalten die Seitenzahlen der Datei, bis Felder aktualisiert werden. Zuvor machte eine fehlende Textmarke daraus einen Fehlertext. `\* roman`-Seitenzahlen werden in Kleinbuchstaben ausgegeben.
      - Tabellen von rechts nach links, vertikaler Text in Zellen, Betonungszeichen, Kontur-, Schatten-, Präge- und ähnliche Zeichenformatierungen sowie Einstellungen, die Formatierungen einer Vorlage abschalten.
      - Bilder innerhalb von Textfeldern bleiben im Fließtext und behalten ihre Größe.
      - Nachverfolgte Absatzformatierungen können angenommen oder abgelehnt werden, in einem geschützten Dokument bearbeitbare Bereiche bleiben erhalten, und eine Tabelle innerhalb eines Absatzes geht nicht mehr verloren.
    - **Ledger (Tabellenkalkulation)**: Bedingte Formatierungen für ganze Spalten verlangsamen ein Blatt nicht mehr, und große `.xls`-Dateien öffnen sich rund dreimal schneller. Datumsangaben aus `.xls`-Dateien sind Zahlen mit eigenem Format. Ein Druckbereich aus mehreren Bereichen sowie ein deaktiviertes „Leere Zellen ignorieren“ bei der Datenüberprüfung überstehen das Speichern.
    - **Ledger (Tabellenkalkulation)**: Ein Leerzeichen zwischen zwei Bereichen liefert wie in Excel die gemeinsamen Zellen (`B:B 3:3`); zuvor hängte sich Ledger bei ganzen Spalten und Zeilen auf. Anleihefunktionen ohne Abrechnungsdatum rechnen nicht mehr endlos, und eine Formel, die nun leeren Text liefert, zeigt nicht mehr das alte Ergebnis aus der Datei.
    - Dateien mit falscher Erweiterung werden anhand ihres Inhalts geöffnet (etwa eine als `.xls` benannte `.xlsx`-Arbeitsmappe), und „Speichern unter“ schlägt den passenden Namen vor. OpenDocument-Dateien zeigen eine Meldung, die ihr Format nennt. Arbeitsmappen mit einem eingebetteten Word-Objekt werden nicht mehr fälschlich als Word-Dokumente abgewiesen.
    - Das wöchentliche Korpus-Audit prüft seine Dateien wieder; zuvor hatte es keine gefunden und erfolgreich abgeschlossen.
    - **Ledger (Tabellenkalkulation)**: Excel-Parität, Runde 7
      - Nach dem Wechsel auf ein anderes Blatt und anschließendem Speichern ist nur noch dessen Registerkarte ausgewählt. Zuvor konnte Excel die Datei mit beiden Blättern als Gruppe öffnen und gemeinsam bearbeiten.
      - Auf Bildschirmen mit 200 % Skalierung haben Zeilen in 宋体, 新細明體, 微软雅黑 und Times New Roman sowie die Zeilenköpfe genau die Excel-Größe. In der Datei festgelegte Höhen bleiben beim Speichern unverändert.
      - Eine umgebrochene Zelle, deren Text in eine Zeile passt, erhält keine zweizeilige Zeilenhöhe mehr.
      - Die Seitenlayout-Ansicht besitzt ein vertikales Lineal; beide Lineale folgen der Seite der aktiven Zelle und markieren die ausgewählten Zellen. Leere Seiten zeigen „Klicken, um Daten hinzuzufügen“.
      - Eine Seiteneinrichtung ohne Papierformat verwendet wie in Excel Letter statt A4.
      - Die Ebenen einer kompakten PivotTable rücken samt ihrer `[-]`-Schaltflächen gemeinsam nach rechts ein.
      - Perspektivische horizontale 3D-Balkendiagramme nutzen die Abstandsbreite aus der Datei und haben helle Seitenflächen.
    - **Quire (Textverarbeitung)**: Der Abstand vor einem Absatz am Seitenanfang bleibt dort erhalten, wo Word ihn beibehält: am Dokumentanfang, nach einem Abschnittsumbruch auf die nächste Seite sowie in Dokumenten aus Word 2010 und älter bei „Seitenumbruch oberhalb“. Nach den letzten beiden wird der Abstand nach dem vorherigen Absatz davon abgezogen.
    - **Quire (Textverarbeitung)**: Word-Parität, Runde 7
      - Beim Speichern bleiben Seitennummerierung, Art des Abschnittsumbruchs, Formularschutz, Textrichtung, vertikale Ausrichtung und der Papiercode eines Abschnitts erhalten.
      - Beim Speichern bleiben Designschriften und Designfarben, „Rechtschreibung nicht prüfen“, Fett/Kursiv für komplexe Schriften, Rechts-nach-links-Markierungen sowie eine eine Formatvorlage überschreibende linksbündige Ausrichtung erhalten. Es wird nicht mehr in jeden Textlauf eine Sprache oder in jede Tabelle ein Zellenrand geschrieben.
      - Die Trennlinien über Fuß- und Endnoten behalten ihre Formatierung.
      - Umgebrochene Listenzeilen richten sich am ersten Wort aus, wenn die Datei einen Erstzeileneinzug in Zeichen aufhebt.
      - Blasen für Formatierungsänderungen tragen die Farbe der übrigen Änderungen des Autors, und Randmarkierungen halten Abstand zu einer umrahmten Überschrift.
      - „Seriendruck in neues Dokument“ und „An Drucker“ lieferten zuvor ein leeres Dokument. Zusammengeführte Briefe behalten nun Tabellen, Bilder und Notizen.
      - Ein unter „Einfügen > Seitenzahlen“ gewähltes Format wird jetzt verwendet und gespeichert.
      - Von Quire zu einer geöffneten Datei hinzugefügte Formatvorlagen – etwa für ein Abbildungsverzeichnis – werden mitgespeichert.
    - **Lectern (Präsentationen)**: PowerPoint-Parität, Runde 7
      - Eingebettete und verknüpfte Dateien (OLE-Objekte) bleiben beim Bearbeiten ihrer Folie in der Präsentation erhalten und zeigen ihr Vorschaubild.
      - Spiegelungen, innere Schatten, weiche Kanten, Weichzeichner und Textleuchteffekte bleiben beim Bearbeiten einer Folie erhalten (sie werden noch nicht gezeichnet).
      - Gerade und benutzerdefinierte Verbindungslinien bleiben beim Bearbeiten einer Folie Verbindungslinien und behalten ihren Designeffekt.
      - EMF-Bilder mit einem Rahmen aus Linien und Kurven werden nicht mehr von ihm verdeckt, und die Oberlängen hoher Buchstaben werden nicht mehr abgeschnitten.
    - **Ledger (Tabellenkalkulation)**: Excel-Parität, Runde 6
      - Beim Speichern bleiben ein leeres Arbeitsmappenschutz-Element, der Zoom jeder Ansicht, Rechts-nach-links-Blätter und die Gitternetzlinienfarbe erhalten. Ein neu geschütztes Blatt gibt nur Abweichungen von den Standardwerten an, und ein geschütztes Blatt ohne Angabe zu Objekten erlaubt wie in Excel deren Bearbeitung.
      - Auf Bildschirmen mit 200 % Skalierung haben Spalten von Arbeitsmappen in DengXian sowie automatische Zeilen in Microsoft YaHei und Trebuchet MS die gleiche Größe wie in Excel.
      - Runde Symbole von Symbolsätzen sind schattiert, Beschriftungen von 3D-Balkendiagrammen halten den Excel-Abstand ein, und ein bearbeitetes Diagramm behält Farbe und Schatten seines Titels.
    - **Quire (Textverarbeitung)**: Word-Parität, Runde 6
      - Beim Speichern bleiben automatische Tabellenbreiten, „Kein Zeilenumbruch“ und „Zellenendemarke ausblenden“ bei Zellen sowie Zellschattierungen erhalten, die nur die Vorlagenschattierung entfernen.
      - Beim Speichern bleiben die exakten Schriftarten eines Textlaufs erhalten. SimSun und Times New Roman werden nicht mehr Textläufen hinzugefügt, die sie nicht nannten. Für das Web ausgeblendeter Text sowie Textmarken zwischen Absätzen, Zeilen und Zellen bleiben ebenfalls erhalten.
      - Fuß- und Endnoten behalten beim Öffnen der Datei in Word die Nummer vor ihrem Text.
      - Kommentarschattierungen decken genau den kommentierten Text ohne Lücken zwischen Wörtern ab und lassen Listennummern aus.
      - Zwischen den Zeilen einer Kopfzeile erscheint kein Bruchstück einer Randmarkierung mehr.
      - Große Dokumente öffnen und speichern sich in etwa der halben Zeit.
      - Ein Seriendruck mit ausgeschlossenen Empfängern verwendet nicht mehr die Daten falscher Empfänger, und ein IF-Feld behält das verglichene Seriendruckfeld bei.
    - **Lectern (Präsentationen)**: PowerPoint-Parität, Runde 6
      - ActiveX-Steuerelemente bleiben beim Bearbeiten ihrer Folie aktive Steuerelemente – auch nach Verschieben, Größenänderung oder Umbenennung. Zuvor wurden sie als Bilder gespeichert.
      - Unveränderte Bilder, Videos und Audiodateien werden beim Speichern nicht mehr doppelt geschrieben.
      - Farbverläufe werden bei gespiegelten Formen mitgespiegelt.
      - Zeichen von verteilt ausgerichtetem vertikalem Text werden nicht mehr abgeschnitten, und eine mit kleinem Text beginnende Zeile ist so hoch wie ihr größter Text.
      - Tw Cen MT wird bei fehlender Schriftart in Arial dargestellt, auch unter Windows.
    - **Quire (Textverarbeitung)**: Textcursor unter Tabellen, frei positionierbare Tabellen und Textumbruch in Zellen
      - Eine vor einem Seitenumbruch oder am Abschnittsende eingefügte Tabelle erhält auf derselben Seite einen Absatz darunter. Ein Doppelklick unter einer Tabelle am Seitenende startet dort einen neuen Absatz.
      - Klicks neben und unter einer umflossenen Tabelle landen im Text statt in der Tabelle.
      - Die Pfeiltasten Nach oben/unten durchqueren Tabellen in Kopf-, Fußzeilen, Fußnoten und Textfeldern sowie Tabellen über drei oder mehr Seiten Zeile für Zeile. Tabellen in Fußnoten werden jetzt angezeigt.
      - Text in einer Zelle umfließt ein darin vom Rand aus platziertes Bild, und ein Bild in einer Zelle bleibt an Ort und Stelle, wenn es Textumbruch erhält.
      - Text oberhalb einer frei positionierbaren Tabelle oder einer Tabelle mit höher hinausragendem Bild umfließt diese.
      - Objekte, die sich nicht überlappen dürfen, werden auch vor und hinter dem Text getrennt gehalten – selbst dann, wenn nur eines von beiden Überlappung verbietet, und anhand der nach dem Drehen bedeckten Fläche.
    - **Quire (Textverarbeitung)**: Tabellen und Textumbruch wie in Word 2010
      - Nach einer Tabelle folgt stets ein Absatz, damit darunter weitergeschrieben werden kann. Eine mitten im Text eingefügte Tabelle teilt den Text; eine in einer Zelle eingefügte wird darin verschachtelt.
      - Nach oben und Nach unten laufen Zeile für Zeile durch hohe und zentrierte Zellen und wieder aus der Tabelle hinaus; sie stoppen nicht mehr am Anfang einer umgebrochenen Zeile.
      - `Eingabetaste` am Anfang einer Tabelle zu Dokumentbeginn schafft darüber Platz, und `Strg+Umschalt+Eingabetaste` teilt die Tabelle.
      - Klicks in verschachtelte Tabellen sowie rechts neben einem beidseitig umflossenen Bild landen an der richtigen Stelle.
      - Text über dem Anker eines Bildes umfließt das Bild ebenfalls, und ein auf die nächste Seite verschobener Absatz umfließt sein Bild dort.
      - Text in Tabellenzellen umfließt Bilder innerhalb der Zelle. Nicht überlappende Bilder werden auseinandergehalten, und Positionen relativ zu einem Zeichen, einer Zeile oder dem Innenrand werden beachtet.
      - Spalten einer automatischen Tabelle ohne Breitenangabe sind so breit wie ihr Inhalt.
    - **Quire (Textverarbeitung)**: Word-Parität, Runde 5
      - Beim Speichern bleibt das Dokumentraster erhalten, sodass Zeilenabstände und Tabellenzeilen beim Öffnen in Word nicht mehr schrumpfen.
      - Ein auf 0 gesetzter Absatzabstand bleibt 0 statt auf die Formatvorlage zurückzufallen.
      - Weiter eingerückte oder früher endende Tabellenzeilen behalten ihren Versatz, und automatische Zellenbreiten bleiben erhalten.
      - Zeichenrahmen werden als ein geschlossenes Kästchen gezeichnet, auch um Text ohne sonstige Formatierung.
      - Schattierte Tabellenzellen und schattierter Text zeigen keine blassen hellen Linien mehr.
      - Texteffekte aus Word 2010 überstehen das Speichern.
      - Ein phonetischer Hinweis, der breiter als sein Text ist, überlappt den benachbarten Text nicht mehr.
      - Das Ablehnen eines eingefügten Absatzes überträgt dessen Formatierung nicht mehr auf den nächsten.
    - **Ledger (Tabellenkalkulation)**: Excel-Parität, Runde 5
      - Excel 2010 öffnet ursprünglich designlose Arbeitsmappen nach dem Speichern durch Ledger wieder, und neue Arbeitsmappen enthalten ein gültiges Design.
      - Nicht in der Größe geänderte Spalten behalten ihre exakte Breite in der Datei, und ausgeblendete Spalten behalten die Breite, mit der sie wieder angezeigt werden.
      - Zeilenhöhen auf hochauflösenden Bildschirmen und die Höhe der Spaltenköpfe entsprechen Excel, sodass Blätter nicht mehr nach oben oder unten verrutschen.
      - Gitternetzlinien und die Schattierung ausgewählter Zellen tragen die Farben aus Excel. Gedruckte Gitternetzlinien bleiben unverändert.
      - PivotTables: Berichtsfilter zeigen Schattierung und Schaltfläche, Gesamtergebnisspalten sind in den hellen Vorlagen 15–21 nicht fett, und Kopfzeilentext neben einer leeren Zelle wird nicht mehr abgeschnitten.
      - Für ein ungeschütztes Blatt gespeicherte Berechtigungen bleiben beim Bearbeiten erhalten.
    - **Lectern (Präsentationen)**: PowerPoint-Parität, Runde 5
      - Nicht bearbeitete Diagramme und SmartArt behalten ihre Teile unverändert, wenn ein anderes Objekt auf der Folie bearbeitet wird. Kopien auf derselben oder einer anderen Folie behalten ebenfalls ihren vollen Inhalt.
      - Bearbeitete Punkt- und Blasendiagramme behalten eine Farbe pro Reihe, eine numerische X-Achse und feste Achsenlimits.
      - Deutlich verkleinert dargestellte Bilder, etwa Vorschauen von ActiveX-Steuerelementen, verlieren keine dünnen Striche mehr.
      - Ein leerer Platzhalter mit dem Layout-eigenen Hinweis trägt einen dünnen durchgezogenen Rahmen, und Text in Tw Cen MT wird bei fehlender Schriftart wie in PowerPoint in Arial angezeigt.
    - **Gebündelte CJK-Schriften**: Open-Source-CJK-Schriften unter SIL OFL wurden über ein verifiziertes Abruf-Manifest gebündelt.
    - **Build, Paketierung & Dokumentation**
      - Linux-Paketierung für mehrere Distributionen, Smoke-Tests und Repository-Veröffentlichung wurden zum Release-Workflow hinzugefügt; die Linux-/AUR-Betreuer- und Kontakt-E-Mail-Adresse wurde aktualisiert und ein plattformübergreifender Download- und Installationsleitfaden ergänzt.
      - Regeln für risikoarme Änderungen, Editor-übergreifende Wiederverwendung und Layout wurden in `AGENTS.md` aufgenommen; die Token-Berechtigungen des Korpus-Audit-Workflows wurden eingeschränkt.

<a id="release-v1-4-0"></a>

??? note "v1.4.0 · 2026-12-24 · 3 neu · 10 behoben"

    [Diese Version auf GitHub ansehen ↗](https://github.com/aitobox/ATBOffice/releases/tag/v1.4.0)

    **Hinzugefügt**

    - **Quire, Ledger und Lectern**: Gemeinsam genutzte Funktionen der Editoren sehen nun in jedem Editor gleich aus und funktionieren einheitlich
      - Tabelle einfügen: Lectern nutzt den Dialog von Quire samt AutoAnpassen und gemerkter Größe und öffnet die erste Zelle direkt zur Eingabe.
      - Tabellentools: dieselben Formatvorlagenoptionen, Löschen, AutoAnpassen, Zellen teilen und neun Zellausrichtungen in Quire und Lectern.
      - Zoom: ein einheitlicher Dialog mit Vorgaben, frei eingebbarem Prozentwert und den zum jeweiligen Editor passenden Einpassungsmodi.
      - Formen: eine gemeinsame Galerie mit denselben Formen, Verbindungslinien und Pfeilen.
      - Zeichen- und Bildtools: dieselben Menüs für Füllung, Kontur, Stricharten, Effekte, Schnellformatvorlagen, Korrekturen, Drehung, Anordnung und Bilder komprimieren.
      - Auswahlbereich: ein Bereich mit Kontrollkästchen, „Alle einblenden“, „Alle ausblenden“, Umbenennen und gemeinsamem Verschieben mehrerer Objekte. Ledger kann Objekte nun ausblenden und speichert dies sowie Namen und Reihenfolge in der Datei.
      - Symbolleiste Zeichnen: dieselbe Auswahl an Linien, Stricharten, Pfeilen und Schatten wie im Ribbon, jeweils mit Häkchen am aktuellen Wert. Pfeile stehen auch im Menü „Formkontur“ zur Verfügung, und die Symbolleiste von Ledger besitzt eine Schaltfläche für die Linienfarbe.
      - Hyperlink: Quire kann Links bearbeiten und entfernen; Lectern kann auf eine Folie verlinken.
      - Lectern: Schriftart-Dialog und Zeilenabstandsmenü aus Quire, „Inhalte einfügen“, „Alle Kommentare löschen“ und „Alle ablehnen“.
      - Quire: Löschen, Vorheriger und Nächster für Kommentare.
    - **Ledger (Tabellenkalkulation)**: Excel-Parität, Runde 4
      - Diagrammtools: Bezugslinien, Spannweitenlinien, Pos./Neg.-Abweichungen sowie Diagrammvorlagen (`.crtx`) zum Speichern und Anwenden.
      - Überprüfen: „Benutzern das Bearbeiten von Bereichen erlauben“ mit Kennwörtern sowie „Änderungen nachverfolgen“ für die geöffnete Arbeitsmappe.
      - Daten: „Verbindungen“ und „Verknüpfungen bearbeiten“ (Quelle ändern, Verknüpfung aufheben).
      - Zeichentools: „Form bearbeiten“. Seitenlayout: „Designeffekte“.
    - **Quire (Dokumente)**: Word-Parität, Runde 4
      - Verweise: „Text hinzufügen“, „Nächste Fußnote“, „Notizen anzeigen“, „Abbildungsverzeichnis einfügen“ und „Tabelle aktualisieren“.
      - Bildtools: „Korrekturen“, „Künstlerische Effekte“, „Freistellen“ und „Bildlayout“.
      - Zeichentools: „Verknüpfung erstellen“ lässt Text von einem Textfeld in ein anderes weiterfließen.
      - Ein Menü „Ausrichten“ auf den Registerkarten „Seitenlayout“, „Bildtools“ und „Zeichentools“ einschließlich „Verteilen“.

    **Behoben**

    - **Lectern (Präsentationen)**: `Tab` springt zur nächsten Tabellenzelle statt ein Tabulatorzeichen einzufügen; Tabellenrahmen bleiben am Bildschirm auf der Tabelle; das Betreten einer Zelle hinterlässt keinen Rückgängig-Eintrag.
    - **Quire (Dokumente)**: QuickInfos von Hyperlinks werden gelesen und gespeichert; neu hinzugefügte Links erscheinen in der Linkfarbe.
    - **Quire (Dokumente)**: Stricharten und Pfeilspitzen von Linien aus älteren Word-Dokumenten (VML) werden angezeigt, und geänderte Pfeilspitzen werden gespeichert.
    - **Quire, Ledger und Lectern**: Jede neue Form erhält einen eigenen Namen, etwa „Rechteck 2“.
    - **Ledger (Tabellenkalkulation)**: Neu gezeichnete Formen zeigen Schatten, Leuchteffekt und gestrichelte Konturen schon vor dem erneuten Öffnen der Arbeitsmappe.
    - **Ledger (Tabellenkalkulation)**: Excel-Parität, Runde 4
      - Kommentare behalten beim Speichern der Arbeitsmappe Position, Größe und Rich Text; neue erscheinen neben ihrer Zelle.
      - Die PivotTable-Vorlagen „Hell 15–28“ sehen wie in Excel 2010 aus, und Kopfzeilentext hält Abstand zur Filterschaltfläche.
      - Die Seitenlayout-Ansicht zeigt getrennte Papierblätter und blendet Seiten ohne druckbaren Inhalt abgedimmt ein.
      - Auf skalierten Bildschirmen sind Spalten so breit wie in Excel, sodass Diagramme und Formen dieselben Zellen abdecken.
      - Änderungen an einem aus der Datei stammenden Diagramm – etwa Typ, Legende oder Farben – werden gespeichert.
      - Kommentare werden in Dateien aus anderen Programmen sowie auf Blättern mit Kopf- oder Fußzeilenbild korrekt gespeichert.
      - Datenschnitt-Schaltflächen verwenden das Zahlenformat des Feldes; Formate wie `.0` behalten die Ziffern vor dem Punkt.
    - **Quire (Dokumente)**: Word-Parität, Runde 4
      - Kommentare, die zwischen Tabellenzeilen, Zellen oder Absätzen enden, behalten beim Speichern ihren Bereich.
      - Dokumente mit verknüpften Textfeldern öffnen sich wieder, und der Text füllt jedes Feld.
      - Mit aktivierter Änderungsnachverfolgung verschobener Text wird als Verschiebung gespeichert statt als Löschung und Einfügung.
      - Nicht in ein Textfeld passender Text wird an den Innenrändern abgeschnitten; Schnittmarken bleiben hinter Kopfzeilen.
      - Nicht installierte Schriftarten fallen auf eine Serifenschrift zurück, wenn das Dokument eine solche angibt.
      - Beschriftungen enthalten ein Nummernfeld, sodass Word daraus Abbildungsverzeichnisse erstellen und aktualisieren kann.
    - **Lectern (Präsentationen)**: PowerPoint-Parität, Runde 4
      - WordArt-Bögen, -Kreise und -Schaltflächen folgen dem in der Datei eingestellten Winkel und behalten ihre Textgröße.
      - Absatz-Tabstopps werden gelesen, gesetzt und gespeichert; Text nach einem Aufzählungszeichen richtet sich auf jeder Gliederungsebene an seinen umgebrochenen Zeilen aus.
      - Ohne Zeichnung gespeicherte Diagramme bemessen ihren Text anhand ihrer Layoutdefinition.
      - Diagrammtitel, Achsen und Legenden verwenden die für das gesamte Diagramm festgelegte Textgröße oder die Office-Standardgrößen 18 pt und 10 pt.
      - Schräg betrachtete extrudierte Formen werden wie in PowerPoint 2010 beleuchtet.
    - **Quire und Ledger**: Diagramme verwenden dieselben Textgrößen; Diagramme in Quire messen Text in Punkt.
    - **Paritäts- und Speicherbehebungen R1–R3 für die gesamte Suite**
      - **Quire (Dokumente)**: Word-Paritätsrunden 1–3 zu Layout, Seitenumbruch und DOCX-Speicherung.
      - **Ledger (Tabellenkalkulation)**: Excel-Paritätsrunden 1–3 zu Darstellung, Berechnung und XLSX-Speicherung.
      - **Lectern (Präsentationen)**: PowerPoint-Paritätsrunden 1–3 zu benutzerdefinierten Folienlayouts/Platzhaltern, Darstellung und PPTX-Speicherung.

<a id="release-v1-3-0"></a>

??? note "v1.3.0 · 2026-12-22 · 4 behoben · 1 Wartung"

    [Diese Version auf GitHub ansehen ↗](https://github.com/aitobox/ATBOffice/releases/tag/v1.3.0)

    **Behoben**

    - **Quire (Dokumente)**: Korrekturen an Darstellungs- und Layoutparität mit Word im Craft-Diff.
    - **Ledger (Tabellenkalkulation)**: Korrekturen an Darstellungs- und Funktionsparität mit Excel im Craft-Diff sowie nachgelagerte Restpunkte.
    - **Lectern (Präsentationen)**: Korrekturen an Darstellungs- und Funktionsparität mit PowerPoint im Craft-Diff sowie fette, doppelte und zusammengesetzte Unterstreichungen beim Bearbeiten von Text.
    - **Plattformübergreifende CI**: Tests behoben, die unter macOS und Windows in der Release-CI fehlschlugen.

    **Wartung**

    - `.gitignore` aktualisiert.

<a id="release-v1-2-0"></a>

??? note "v1.2.0 · 2026-12-20 · 1 neu · 1 Leistung · 1 behoben · 1 Doku"

    [Diese Version auf GitHub ansehen ↗](https://github.com/aitobox/ATBOffice/releases/tag/v1.2.0)

    **Hinzugefügt**

    - **MVC-Architektur & MCP-Agenten-Schnittstelle**
      - Gemeinsames Model/Control-Fundament, Dokumentsitzung, Befehlsbus sowie MCP-Agenten-Schnittstelle über stdio/localhost.
      - Befehle von Ledger, Quire und Lectern in die Control-Schicht migriert.

    **Leistung**

    - **Ledger (Tabellenkalkulation)**: Formel-Neuberechnung beschleunigt und Absturz bei langen laufenden Summen behoben.

    **Behoben**

    - **Tests & CI**: Sporadisch fehlschlagende Widget- und Timing-Prüfungen auf `main` behoben.

    **Dokumentation**

    - Architektur-Designdokumente für MVC hinzugefügt.

<a id="release-v1-1-0"></a>

??? note "v1.1.0 · 2026-12-17 · 1 neu · 3 behoben"

    [Diese Version auf GitHub ansehen ↗](https://github.com/aitobox/ATBOffice/releases/tag/v1.1.0)

    **Hinzugefügt**

    - **MS-Office-2010-UI- und Symbolleisten-Parität**: Lücken bei Benutzeroberfläche, Symbolleisten-Aktionen und Schlüsselelementen gegenüber MS Office 2010 geschlossen.

    **Behoben**

    - **MS-Office-2010-Darstellungsparität (Runde 2)**: Probleme der zweiten Runde zur Darstellungsparität in Quire, Ledger und Lectern behoben.
    - **Überlaufmenü der Symbolleiste**: Dropdown-Überlaufmenü für ausgeblendete Symbolleistenschaltflächen wird angezeigt.
    - **Statusleisten-Layout**: Ansichtenwechsler und Zoom-Steuerelement der Statusleiste bleiben rechts verankert.

<a id="release-v1-0-0"></a>

??? note "v1.0.0 · 2026-12-14 · 3 neu · 1 Leistung · 5 behoben · 1 Wartung"

    [Diese Version auf GitHub ansehen ↗](https://github.com/aitobox/ATBOffice/releases/tag/v1.0.0)

    Erstes 1.0.0-Release von ATBOffice mit Abschluss von Phase 14: vollständige Suite-Parität, Lokalisierung, Auto-Update und Leistungsoptimierungen für Quire, Ledger und Lectern.

    **Hinzugefügt**

    - **Auto-Update**: Plattformübergreifende Unterstützung für automatische Updates über GitHub Releases `latest.json`.
    - **Lokalisierung (i18n)**
      - Systemsprache als Standardoption.
      - Spanische (`es`) und russische (`ru`) Sprachkataloge vervollständigt sowie Qt-Standardschaltflächen, Aktionsbeschriftungen und bislang unübersetzte UI-Texte lokalisiert.
    - **Format übertragen und Schriftarten**: Ein Doppelklick auf „Format übertragen“ hält das Werkzeug in Quire, Ledger und Lectern bis `Esc` oder einen weiteren Klick aktiv; die Schriftart-Auswahlfelder listen die installierten Schriften auf.

    **Leistung**

    - **Quire (Textverarbeitung)**: Inkrementelle Tail-Splice-Seitenaufteilung und zwischengespeicherte aufgelöste Absatzeigenschaften.

    **Behoben**

    - **Shell & Benutzeroberfläche**
      - Einheitlicher Dialog `Hilfe -> Über ATBOffice` in allen Fenstern.
      - Ein fehlgeschlagenes Öffnen hinterlässt kein leeres Fenster, und bereits geöffnete Dateien werden in den Vordergrund geholt; Autosave-Entwürfe werden außerhalb des UI-Threads serialisiert und atomar ersetzt; jedes Tastenkürzel hat pro Editor genau eine Bedeutung, und Ledger erhält Excels Ausfüll-/Einfüge-/Einblendetasten; jede abgefangene Ausnahme wird protokolliert oder erklärt; hineingezogene Dateien öffnen im passenden Editor, und der Öffnen-Dialog listet alle Dateitypen auf; Dialoge folgen dem Design, ein Designwechsel wirkt auf alle Fenster, jeder Editor hat sein eigenes Standard-Speicherformat, und Öffnungsfehler werden übersetzt; Update-Prüfungen laufen nacheinander, Versionen können übersprungen werden, und kein vorhandenes Release gilt nicht als Fehler.
    - **Quire (Dokumente)**
      - Gemischtes Text-Bild-Layout und Objektinteraktion.
      - DOCX-Zeichnungstreue und formatierte Zwischenablage.
      - Formatierungsbefehle, Symbolleistenstatus und Navigation.
    - **Ledger (Tabellenkalkulation)**
      - Datenkorrektheit, Rückgängig und Datei-Round-Trip.
      - Bearbeitung, Navigation, Blätter und Befehle.
    - **Lectern (Präsentationen)**
      - Datensicherheit, Ansichts-Routing und Befehlskorrektheit.
      - Parität bei Folien-, Formen- und Textbearbeitung.
    - **Suite-übergreifende Darstellungsparität**
      - MS-Office-2010-Darstellungsparität in Quire, Ledger und Lectern.

    **Dokumentation & Wartung**

    - Phase-14-Audit der UI-Einstiegspunkte sowie Projektübersichtskarte hinzugefügt und den `.claude`-Cache ignoriert.

<a id="release-v0-9-0"></a>

??? note "v0.9.0 · 2026-12-09 · 7 geändert"

    [Diese Version auf GitHub ansehen ↗](https://github.com/aitobox/ATBOffice/releases/tag/v0.9.0)

    **Geändert**

    - feat(ui): Design „Apple Modern HIG“, HiDPI-Symbole und Layout-Refaktorierung gegen Überläufe hinzugefügt
    - Phase 0: Absturzbehebungen, Datenintegrität und Härtung des gemeinsamen Kerns
    - Quire Phase 1: tiefgreifende Bearbeitungs-, Umbruch-, Tabellen-, Überprüfungs- und Layoutparität
    - Quire Phase 1 (Restpunkte) — Tabellen-AutoFormat, Endnoten, HTML-Einfügen, Serienbriefblöcke
    - Ledger Phase 2 — Formelintegrität, Bearbeitung, Diagramme, Objekte, Datenwerkzeuge, Schutz und Rückgängig
    - Phase 3: Lectern (PowerPoint) – Parität auf Industrieniveau
    - Phase 4: DrawingML-/EMF-Treue, globale Einstellungsanbindung und transparente UI-Zustände

<a id="release-v0-8-0"></a>

??? note "v0.8.0 · 2026-12-06 · 2 neu · 1 behoben · 1 Doku · 1 Wartung"

    [Diese Version auf GitHub ansehen ↗](https://github.com/aitobox/ATBOffice/releases/tag/v0.8.0)

    **Hinzugefügt**

    - **Design- & UI-Einstellungen**
      - Die Design-Dialoge für Luna und Suite wurden in einem einzigen Einstellungsdialog zusammengeführt.
      - Die Design-Farbpalette wurde vom UI-Layoutstil entkoppelt.
    - **QA- & Visual-Diff-Werkzeuge**
      - QA-Suites für DOCX-/XLSX-/PPTX-Bearbeitungsaktionen hinzugefügt und gefundene Funktions- sowie Round-Trip-Lücken behoben.
      - `big_files`-Visual-Diff-Runner sowie Skript zur Aufnahme englischer UI-Screenshots samt Vorschaubildern hinzugefügt.

    **Behoben**

    - **Darstellung & Parität**
      - Ungehintete Zeichenmetriken und Helvetica-Fallback unter Windows in Quire vereinheitlicht.
      - PPTX-/DOCX-/XLSX-Darstellungsparität angeglichen.
      - Englische UI-Darstellung für Screenshots verfeinert und Aufnahme-Isolation gehärtet.

    **Dokumentation**

    - README in englisches Standard-README und vereinfachtes Chinesisch aufgeteilt, zweisprachige Dateien `CONTRIBUTING` und `LICENSE-COMMERCIAL` (Englisch/Chinesisch) ergänzt und sekundäre zweisprachige Dokumente samt aktualisierter relativer Links nach `docs/` verschoben.

    **Wartung**

    - Entfernte Alt-Dokumente durch generierte Fixtures ersetzt und `expectations.json` synchronisiert, den Menü-Sichtbarkeitstest für `pageSetup` aktualisiert sowie ungültige Dokument-Fixtures ignoriert.

<a id="release-v0-7-0"></a>

??? note "v0.7.0 · 2026-12-02 · 4 geändert"

    [Diese Version auf GitHub ansehen ↗](https://github.com/aitobox/ATBOffice/releases/tag/v0.7.0)

    **Geändert**

    - Quire: Vereinheitlichung von Textcursor, Bildschirm-DPI und visueller Zeilengeometrie
    - Quire: Parität bei Kopf-/Fußzeilen, Formatvorlagenvererbung und Absatzdekorationen
    - Quire: Tabellendarstellungstreue und mehrabschnittige Seitenumbruch-Parität
    - Quire: erweitertes OOXML-Layout und visueller Feinschliff

<a id="release-v0-6-0"></a>

??? note "v0.6.0 · 2026-11-30 · Wartung & schrittweise Verbesserungen"

    [Diese Version auf GitHub ansehen ↗](https://github.com/aitobox/ATBOffice/releases/tag/v0.6.0)

    Wartung und schrittweise Verbesserungen. [Vollständigen Commit-Diff auf GitHub ansehen](https://github.com/aitobox/ATBOffice/compare/v0.5.0...v0.6.0).

<a id="release-v0-5-0"></a>

??? note "v0.5.0 · 2026-11-29 · Wartung & schrittweise Verbesserungen"

    [Diese Version auf GitHub ansehen ↗](https://github.com/aitobox/ATBOffice/releases/tag/v0.5.0)

    Wartung und schrittweise Verbesserungen. [Vollständigen Commit-Diff auf GitHub ansehen](https://github.com/aitobox/ATBOffice/compare/v0.4.0...v0.5.0).

<a id="release-v0-4-0"></a>

??? note "v0.4.0 · 2026-11-29 · Wartung & schrittweise Verbesserungen"

    [Diese Version auf GitHub ansehen ↗](https://github.com/aitobox/ATBOffice/releases/tag/v0.4.0)

    Wartung und schrittweise Verbesserungen. [Vollständigen Commit-Diff auf GitHub ansehen](https://github.com/aitobox/ATBOffice/compare/v0.3.0...v0.4.0).

<a id="release-v0-3-0"></a>

??? note "v0.3.0 · 2026-11-28 · Wartung & schrittweise Verbesserungen"

    [Diese Version auf GitHub ansehen ↗](https://github.com/aitobox/ATBOffice/releases/tag/v0.3.0)

    Wartung und schrittweise Verbesserungen. [Vollständigen Commit-Diff auf GitHub ansehen](https://github.com/aitobox/ATBOffice/compare/v0.2.0...v0.3.0).

<a id="release-v0-2-0"></a>

??? note "v0.2.0 · 2026-11-26 · Erste öffentliche Version"

    [Diese Version auf GitHub ansehen ↗](https://github.com/aitobox/ATBOffice/releases/tag/v0.2.0)

    Erste öffentliche Veröffentlichung von ATBOffice – der plattformübergreifenden Desktop-Office-Suite auf Basis von Python 3.12 / PySide6 mit **Quire**, **Ledger** und **Lectern**.

    **Höhepunkte**

    - **Suite-Fundament**: Plattformübergreifendes PySide6-Grundgerüst für Windows, macOS und Linux mit einheitlicher ActionRegistry, nativer macOS-Menüleistenanbindung, „Office 2003 Luna“-Farbpalette und Start-Center-Vorschauen.
    - **Verlustfreies OOXML & Verschlüsselung**: Inkrementelle, verlustfreie OPC-Paketierungs-Engine mit strikter XML-Schema-Reihenfolge (`lxml`), ECMA-376 Agile- und Standard-AES-Ver- und Entschlüsselung (`msoffcrypto-tool`) sowie gehärtetem atomarem Speichern.
    - **Ledger (Tabellenkalkulation)**: Formel-Lexer, AST-Parser mit Pratt-Präzedenz, topologische DAG-Neuberechnung samt Zykluserkennung und iterativer Berechnung, zentrale Tabellenfunktionsbibliothek, dynamische Arrays, strukturierte Verweise, virtualisierte Rasteransicht, Gliederung, geteilte Fensterbereiche sowie Unterstützung für ältere `.xls`-Dateien.
    - **Quire (Textverarbeitung)**: Dokumentlayout- und Seitenumbruch-Engine, Ansichtsmodi, „Änderungen nachverfolgen“, Bearbeitung frei positionierbarer Objekte, Darstellung von Kopf-/Fußzeilen sowie angebundene Formatierungsdialoge.
    - **Lectern (Präsentationen)**: Folieneditor, gehärteter Szenen-Lebenszyklus, Live-Vorschauen, Zeitnahme für Probeläufe sowie hohe visuelle Treue bei 3D-Diagrammen und SmartArt.
    - **Gemeinsame Produktivitätsfunktionen**: Begrenzter Verlauf für Rückgängig/Wiederholen pro Dokument samt Dropdown-Listen, einheitliche Druckvorschau (`QPrinter`), gemeinsames Einfügen von Clipart/WordArt sowie Multi-Eintrag-Zwischenablage mit Bildeinfügen.

    Die vollständige Commit- und PR-Historie dieser Erstveröffentlichung finden Sie auf der [GitHub-Release-Seite zu v0.2.0](https://github.com/aitobox/ATBOffice/releases/tag/v0.2.0).

---

Suchen Sie Installationspakete oder den vollständigen Commit-Verlauf? Besuchen Sie [GitHub Releases](https://github.com/aitobox/ATBOffice/releases) oder lesen Sie unter [Download & Installation](download.md), wie Sie auf Ihrer Plattform aktualisieren.
