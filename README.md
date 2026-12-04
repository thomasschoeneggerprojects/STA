# STA Software — GitHub Pages Website

Statische, responsive Website ohne Framework, Buildprozess oder Server.

## Veröffentlichen

1. Repository auf GitHub anlegen (z. B. `sta-website`).
2. Alle Dateien **aus diesem Verzeichnis** direkt in das Repository-Root hochladen.
3. GitHub → **Settings → Pages → Build and deployment → Deploy from a branch**.
4. Branch `main`, Ordner `/(root)` auswählen und speichern.
5. Website öffnen unter `https://DEIN-BENUTZERNAME.github.io/sta-website/`.

Für eine persönliche oder Organisationsseite kann das Repository `DEIN-BENUTZERNAME.github.io` heißen.

## Anpassen

- **Spiele:** `index.html` und einzelne Unterseiten in `games/*/index.html`
- **Design:** `assets/css/style.css`
- **Kontaktadresse:** `assets/js/main.js` → `STA_CONFIG.contactEmail` (leerer Wert zeigt einen Konfigurationshinweis)
- **DartTA-Downloads:** `assets/js/main.js` → `STA_CONFIG.downloads.dartta` (Google Play, Windows und App Store werden durch Eintragen der jeweiligen URL aktiviert)
- **BikeTA-Downloads:** `assets/js/main.js` → `STA_CONFIG.downloads.biketa` (gleiches Prinzip). Die Android-App verlinkt `games/biketa/{en,de,es}/`, `…/privacy-policy.html` und `…/terms-of-use.html` – diese Pfade nicht umbenennen.
- **FitTA-Downloads:** `assets/js/main.js` → `STA_CONFIG.downloads.fitta` (gleiches Prinzip). Seite: `games/fitta/index.html` mit `fitta.css` und `fitta.js` (Zähler der animierten Hero-Figur); Bilder unter `assets/img/fitta/` stammen aus `PlayStore/Graphics` des FitTA-Repositorys.
- **Support-Optionen:** `assets/data/support-options.js` steuert die deutsch/englischen Bezeichnungen für Anwendungen, Plattformen, Statusangaben und allgemeine, anwendungs- oder plattformspezifische Funding-Kategorien ohne Änderung der Support-UI. Die JavaScript-Konfiguration funktioniert auch beim direkten Offline-Aufruf der HTML-Datei.
- **Logo:** `assets/img/sta-mark.png` (aus der zuletzt ausgewählten mittleren STA-Logo-Variante freigestellt und eingefärbt)
- **Business:** Im Menü bewusst nicht sichtbar; kann später ergänzt werden.

Alle Links sind relative Pfade und funktionieren auch in GitHub-Pages-Projekt-Repositories.

Hinweis: Impressum und Datenschutzhinweise müssen vor öffentlichem Launch nach der tatsächlich geltenden Rechtslage ergänzt werden.
