# Fricke Dienstleistungen

Internet-Visitenkarte von Christoph Fricke, Aerzen: https://fricke-dienstleistungen.uniroot.de/

Reines HTML und CSS ohne Build-Schritt. Jeder Push auf `main` geht über GitHub Pages direkt online.

| Datei | Inhalt |
|---|---|
| `index.html` | Startseite mit Kontakt und Leistungen |
| `js/main.js` | Telefonnummer, sie steht absichtlich nicht im HTML |
| `impressum.html`, `datenschutz.html` | Pflichtseiten. Bei Änderungen an Hosting oder Technik den Datenschutztext anpassen |
| `images/vorschau.png` | Vorschaubild beim Teilen des Links |

Nach Änderungen an `css/styles.css` oder `js/main.js` die Nummer hinter `?v=` in allen drei HTML-Seiten erhöhen, sonst zeigen Browser noch die alte Datei.

Lokal ansehen: `python3 -m http.server 8137`, dann http://localhost:8137
