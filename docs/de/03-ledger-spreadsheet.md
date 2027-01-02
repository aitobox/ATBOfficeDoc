# Kapitel 3: Ledger — Tabellenkalkulationen & Daten

**Ledger** ist die Tabellenkalkulation von ATBOffice – reaktionsschnell, übersichtlich und gemacht für echte Zahlen, egal ob Sie ein Haushaltsbudget ausgleichen oder einen 60-monatigen Tilgungsplan prüfen.

![Ledger Tabellenkalkulation mit geöffneter Vorlage Tilgungsplan](/guide/assets/images/ledger-overview.png)
*Ledger mit der Vorlage Tilgungsplan samt Live-PMT-Berechnungen, Währungsformatierung und klaren Zeilen- und Spaltenköpfen.*

---

## Orientierung in Ledger

- **Bearbeitungsleiste**: Zeigt den Rohtext oder die Formel der ausgewählten Zelle (wie `=PMT(...)`), während die Tabelle das berechnete Ergebnis anzeigt.
- **Formatierungssymbolleiste**: Ein-Klick-Schaltflächen für Währung (`$`), Prozent (`%`), Tausendertrennzeichen, Dezimalstellen, Ausrichtung, Rahmen und Zellfüllfarben.
- **Tabellenblatt-Register**: Wechseln Sie unten links zwischen Arbeitsblättern oder fügen Sie Blätter für verschiedene Monate oder Kategorien hinzu und benennen Sie sie um.
- **Statusleiste**: Zeigt Modusanzeigen (`Bereit`, `CAPS`, `NUM`, `SCRL`) und sorgt für einen ruhigen Überblick.

---

## Formeln & alltägliche Berechnungen

- **Mit `=` beginnen**: Tippen Sie `=SUM(B2:B10)` oder `=AVERAGE(C2:C10)` direkt in eine Zelle ein oder klicken Sie auf **AutoSumme (`Σ`)** bzw. den **Funktionsassistenten**, falls Sie sich bei den genauen Argumenten einer Funktion nicht sicher sind.
- **Blattübergreifende Berechnungen**: Verweisen Sie auf Summen aus einem anderen Register (`=Summary!B4`), und Ledger aktualisiert abhängige Zellen automatisch, sobald sich die Ausgangswerte ändern.
- **Intelligentes AutoAusfüllen**: Ziehen Sie das kleine Kästchen unten rechts an einer markierten Zelle, um Daten, Wochentage, Zahlenreihen fortzusetzen oder Formeln in einem Zug über eine ganze Spalte zu kopieren.
- **Formatierter Text in Zellen**: Heben Sie wichtige Gesamtergebnisse mit eigenen Schriftarten, Buchhaltungs-/Währungsformaten, Prozentangaben und Datumsformaten hervor.

![Ledger Formel-Engine mit Live-Bezugsverschiebung, F4-Unterstützung und Live-Diagrammen](/guide/assets/images/showcase-ledger-formulas.jpg)
*Angetrieben von über 520 Tabellenfunktionen mit dynamischer Bezugsverschiebung, `F4`-Hilfe zum Umschalten von Zellbezügen, Live-Diagrammen und Blattschutz.*

---

## Organisieren, visualisieren & analysieren

- **Sortieren & benutzerdefinierter Filter**: Ordnen Sie Tabellen von A–Z oder absteigend nach Wert oder blenden Sie Zeilen aus, die Ihren Filterkriterien nicht entsprechen.
- **Fenster fixieren**: Sperren Sie die oberste Überschriftenzeile oder die linke Beschriftungsspalte, damit Sie beim Scrollen durch große Tabellen nie den Überblick verlieren.
- **Bedingte Formatierung**: Heben Sie überfällige Termine, höchste Ausgaben oder negative Salden automatisch mit Farbregeln hervor.
- **Datenüberprüfung**: Verwandeln Sie Zellen in saubere Dropdown-Auswahllisten (z. B. `Ausstehend` / `In Arbeit` / `Erledigt`), um Tippfehler zu vermeiden.
- **Diagramme & Pivot-Tabellen**: Machen Sie aus rohen Spalten aussagekräftige Diagramme oder fassen Sie Tausende Zeilen in Sekunden mit **Pivot-Tabellen** zusammen.

---

## Formate & Kompatibilität

- **Verlustfreies `.xlsx`-Round-Tripping**: Öffnen und speichern Sie moderne Excel-Arbeitsmappen, wobei unangetastete XML-Teile vollständig erhalten bleiben.
- **Unterstützung für älteres `.xls`**: Haben Sie noch ältere `.xls`-Dateien von früher? Ledger öffnet sie problemlos, damit Sie sie bearbeiten und im neuen Format weiter speichern können.
- **Verschlüsselte Arbeitsmappen**: Unterstützt passwortgeschützte Tabellen für sensible Budgets und Gehaltsabrechnungen.

---

## 8 integrierte Ledger-Vorlagen

Alle diese Vorlagen finden Sie im **Startcenter → Vorlagengalerie**:

- **Finanzen & Abrechnung**: *Tilgungsplan*, *Persönliches Monatsbudget*, *Reisekostenabrechnung*, *Verkaufsrechnung*
- **Arbeit & Planung**: *Zeiterfassung*, *Projekt-Aufgabenliste*, *Einkaufsliste*, *Wochenplan*

![ATBOffice Startcenter Vorlagengalerie mit integrierten Ledger-Vorlagen](/guide/assets/images/start-center-ledger-templates.jpg)
*Durchstöbern Sie die Ledger-Vorlagen direkt in der Vorlagengalerie des Startcenters – von leeren Arbeitsmappen bis zu Tilgungsplänen, Reisekosten, Monatsbudgets und Aufgabenlisten.*
