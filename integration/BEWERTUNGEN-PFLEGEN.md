# Thermofis – Bewertungen und Website manuell pflegen

Vereinbarung vom 17.10.2026: Harun pflegt die Google-Bewertungen und prüft die Website alle drei Monate. Diese Anleitung ersetzt die bisherige Anleitung zur automatischen Google-Anbindung.

## 1. Pflegeplan

Nächster regulärer Termin: **17.01.2027**, danach jeweils drei Monate später. Bei jeder Pflege neue Rezensionen ergänzen und die bestehenden Angaben überprüfen. Bekannte wesentliche Änderungen zeitnah berücksichtigen. Eine automatische Erinnerung wurde nicht eingerichtet.

Die Website zeigt aktuell 18 Google-Rezensionen als datierte Auswahl (letzter Abgleich mit dem Unternehmensprofil: 06.12.2026). Mario steht zuerst, Harun Polat zuletzt. Die Texte stehen direkt in der Startseite; für ihre Anzeige werden keine Google-Zugangsdaten oder APIs benötigt.

## 2. Rezensionen vorbereiten

- Das echte Google-Unternehmensprofil öffnen und neue sowie bestehende Rezensionen abgleichen.
- Angezeigten Namen, Sternezahl und vollständigen Text übernehmen. Änderungen oder Löschungen bereits eingebundener Rezensionen berücksichtigen.
- Wenn nur ein Ausschnitt vorliegt, diesen weiterhin als „Auszug“ kennzeichnen. Fehlende Texte nicht ergänzen und MyHammer-Bewertungen nicht als Google-Rezensionen ausgeben.
- Für jede Übernahme Quelle und Prüfdatum intern festhalten. Relative Angaben wie „vor zwei Wochen“ nicht dauerhaft auf die Website schreiben.
- Haruns Bewertung weiterhin am Ende der gezeigten Auswahl einordnen. Texte und Sterne nicht wegen einer anderen Bewertung verändern.

## 3. Auf der Website einpflegen

Vor der Bearbeitung eine Sicherung der Website anlegen. Die Datei `index.html` öffnen und nach `reviewsTrack` suchen. Jede Rezension ist ein zusammengehöriger Block von `<article class="review-card" ...>` bis `</article>`.

Für einen neuen Eintrag einen vollständigen Kartenblock kopieren und vor Haruns Karte einfügen. Den Namen sowohl in `data-review-author` als auch im sichtbaren Namen ändern; die Initialen im Avatar ebenfalls anpassen. Sternezahl, zugehöriges `aria-label` und Rezensionstext müssen mit der Quelle übereinstimmen. Den Text als Text einfügen: `&`, `<` und `>` in HTML als `&amp;`, `&lt;` und `&gt;` schreiben. Keine Formatierungen oder Skripte aus fremden Seiten kopieren.

Danach diese beiden Stellen in derselben Datei anpassen:

- `reviewsCount`: die Anzahl der tatsächlich auf der Website gezeigten Karten. Die Formulierung „ausgewählte Google-Rezensionen“ beibehalten; sie bezeichnet nicht die Gesamtzahl auf Google.
- `reviewsStatus`: den Stand erst nach dem tatsächlichen Abgleich aktualisieren. Die Kennzeichnung „Manuell übertragen“ beibehalten.

Der große Sternbalken `reviewsStars` bezieht sich derzeit auf die 18 gezeigten Fünf-Sterne-Rezensionen. Sobald die Auswahl andere Sternebewertungen enthält, auch diesen Balken und seine Beschreibung anpassen oder den zusammenfassenden Balken entfernen; die Sterne jeder einzelnen Karte bleiben erhalten. Keinen ungeprüften Google-Gesamtdurchschnitt eintragen.

Der Link `reviewsGoogleLink` führt seit 06.12.2026 auf den Teilen-Link des Unternehmensprofils (https://share.google/fqZyDHqovycRotDBQ). Neue Rezensionen vor den Karten ohne Text (K.Z, Valdrin Shabani) einfügen, damit Karten mit Text vorne bleiben; Haruns Karte bleibt zuletzt.

## 4. Zahlen, Daten und Fakten prüfen

- Förderbedingungen, Prozentsätze, Höchstbeträge, Fristen und Voraussetzungen mit den zuständigen offiziellen Stellen abgleichen. Die vorhandenen Quellen und betroffenen Seiten stehen in `INHALTE-PRUEFEN.md`.
- Angaben gemeinsam aktualisieren: Startseiten-FAQ, Leistungen, Heizungsbau, Modernisierung, Wärmepumpe und gegebenenfalls Badsanierung. Auch Überschriften und hervorgehobene Kennzahlen berücksichtigen.
- Telefonnummer, E-Mail, Anschrift, Öffnungszeiten, Leistungen und betriebliche Zusagen mit dem Inhaber abgleichen.
- Neue Projektbilder, Bildbeschreibungen und die Kontaktmöglichkeiten prüfen.
- Das Prüfdatum nur dort ändern, wo die Inhalte tatsächlich kontrolliert wurden. Geplante Folgetermine sind kein neuer Prüfstand.

## 5. Hochladen und prüfen

Die aktualisierten Dateien in das `public_html` der richtigen Domain hochladen. Die Ordnerstruktur beibehalten. Die Website anschließend auf der echten Testadresse beziehungsweise Domain öffnen und nach dem Neuladen kontrollieren: Rezensionen, horizontales Wischen, Weiter-Pfeil, Projektfotos, Navigation und Kontaktlinks auf Handy und Computer.

Für diese Lieferung ist `Thermofis-Hostinger-Vorschau.zip` das Upload-Paket. Die ZIP `Thermofis-Mehrseiten-Vorschau.zip` ist nur zum vollständigen Entpacken und lokalen Durchklicken gedacht. Der Ordner `integration` enthält interne Hinweise und ist auf dem Hosting über `.htaccess` gesperrt.

Falls bereits eine frühere ZIP mit automatischer Anbindung hochgeladen wurde: Beim bloßen Überschreiben verschwinden alte Dateien nicht. Deshalb dort gezielt `api/google-reviews.php`, `assets/js/google-reviews.js`, `integration/google-reviews-config.example.php` und `integration/GOOGLE-VERBINDEN.md` entfernen. Andere Dateien oder fremde API-Ordner nicht löschen. Die mitgelieferte `.htaccess` sperrt zusätzlich den früheren Bewertungsendpunkt.

Nur falls die frühere Anbindung tatsächlich eingerichtet wurde: den zugehörigen Cronjob deaktivieren, den ausschließlich dafür verwendeten Google-Zugriff widerrufen und die zugehörige private Konfiguration samt Cache entfernen. Eine solche Einrichtung war für diese Lieferung nicht erfolgt.

## 6. Pflege dokumentieren

Pro Termin kurz festhalten: Datum, geprüfte Quellen, neue/geänderte/entfernte Rezensionen, korrigierte Seiten, neue Fotos und offene Rückfragen. Anschließend den nächsten Termin drei Monate später vorsehen.

Der aktuelle Lieferstand enthält 15 Seiten und 15 Projektfotos. Die Bewertungsleiste und die Rezensionstexte wurden bei der Entfernung der automatischen Anbindung beibehalten. Datei- und Linkprüfungen sind erfolgt; ein Geräte-/Browsertest war in der Bearbeitungsumgebung nicht möglich.
