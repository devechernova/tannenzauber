# Tannenzauber - Gestalte deinen Weihnachtszauber

*Ein Baum. Deine Kreativität. Ein Geheimnis.*

## 1. Projektbeschreibung

Tannenzauber ist eine interaktive Webanwendung zur individuellen Gestaltung virtueller Weihnachtsbäume.

Die Anwendung ermöglicht Benutzerinnen und Benutzern,

- verschiedene Weihnachtsbaumtypen auszuwählen
- Weihnachtsbäume individuell zu dekorieren
- Dekorationen zu verschieben, zu skalieren und zu drehen
- animierte Lichterketten hinzuzufügen
- eigene Weihnachtsbäume zu speichern, zu öffnen, zu bearbeiten und zu löschen
- den Countdown bis Neujahr zu verfolgen
- eine festliche Lichtshow zu erleben
- ein persönliches Neujahrsgeheimnis zu lüften

Das Projekt wurde mit HTML, CSS, JavaScript, C#, ASP.NET Core Web API, Entity Framework Core und SQLite entwickelt.

---

# 2. Projektziel

Ziel des Projekts ist die Entwicklung einer interaktiven Webanwendung, die die kreative Gestaltung eines Weihnachtsbaums mit festlichen Neujahrsfunktionen verbindet.

Die Besonderheit der Anwendung besteht in der Kombination aus individueller Gestaltung, dauerhafter Datenspeicherung und zeitabhängigen Ereignissen.

Jeder gespeicherte Weihnachtsbaum erhält ein persönliches Neujahrsgeheimnis, das nach Beginn des neuen Jahres gelüftet werden kann.

Aus technischer Sicht dient das Projekt der praktischen Anwendung folgender Konzepte:

- Entwicklung einer interaktiven Benutzeroberfläche
- Trennung von Frontend und Backend
- Entwicklung einer REST API
- Implementierung von CRUD-Operationen
- Arbeit mit einer relationalen Datenbank
- Datenaustausch im JSON-Format
- serverseitige Validierung
- Client-Side Rendering

---

# 3. Verwendete Technologien

| Bereich | Technologie |
|---|---|
| Frontend | HTML5, CSS3, JavaScript |
| Backend | C# |
| Framework | .NET 9, ASP.NET Core Web API |
| Architektur | Client-Server, REST |
| Rendering | Client-Side Rendering (CSR) |
| Datenbank | SQLite |
| ORM | Entity Framework Core 9.0.8 |
| Datenaustausch | JSON |
| Grafik und Animation | CSS, SVG, WebP |
| Entwicklungsumgebung | Visual Studio Code |
| Versionsverwaltung | Git, GitHub |

---

# 4. Softwarearchitektur

Die Anwendung basiert auf einer Client-Server-Architektur.

## Frontend

Das Frontend ist für die Benutzeroberfläche und die Interaktion mit den Benutzerinnen und Benutzern verantwortlich.

Aufgaben:

- Darstellung der Weihnachtsbäume und Dekorationen
- Verarbeitung von Benutzeraktionen
- dynamische Aktualisierung der Benutzeroberfläche
- Darstellung des Countdowns
- Ausführung von Animationen
- Senden von HTTP-Anfragen
- Verarbeitung der Antworten des Backends

## Backend

Das Backend ist für die Datenverarbeitung und die Geschäftslogik verantwortlich.

Aufgaben:

- Bereitstellung einer REST API
- Ausführung von CRUD-Operationen
- Validierung der Eingabedaten
- Kommunikation mit der Datenbank
- zufällige Zuweisung von Neujahrsgeheimnissen
- Kontrolle des Freigabezeitpunkts
- Bereitstellung der Serverzeit

## Datenbank

SQLite ermöglicht die dauerhafte Speicherung von Weihnachtsbäumen, Dekorationen, Neujahrsgeheimnissen und deren Zuweisungen.

## Zusammenspiel der Komponenten

```text
Frontend
HTML / CSS / JavaScript
          |
          | HTTP / REST / JSON
          |
Backend
ASP.NET Core Web API / C#
          |
          | Entity Framework Core
          |
Datenbank
SQLite
```

Frontend und Backend können getrennt gestartet werden.

Die Kommunikation erfolgt über HTTP-Anfragen und Daten im JSON-Format.

---

# 5. Client-Side Rendering

Für die Anwendung wurde Client-Side Rendering (CSR) gewählt, da Tannenzauber viele interaktive Funktionen enthält.

Die Benutzeroberfläche wird direkt im Browser mit JavaScript aktualisiert.

Beim Hinzufügen von Dekorationen, beim Ändern ihrer Position oder bei der Auswahl eines anderen Weihnachtsbaums ist kein vollständiges Neuladen der Seite erforderlich.

Das Backend stellt die benötigten Daten über eine REST API im JSON-Format bereit.

Vorteile:

- direkte Reaktion auf Benutzeraktionen
- dynamische Aktualisierung der Benutzeroberfläche
- einfache Umsetzung von Animationen
- Trennung von Benutzeroberfläche und serverseitiger Logik

---

# 6. Projektstruktur

```text
tannenzauber
│
├── .vscode
│   ├── extensions.json
│   └── settings.json
│
├── backend
│   └── Tannenzauber.Api
│       │
│       ├── Controllers
│       │   ├── NewYearController.cs
│       │   └── TreeDesignsController.cs
│       │
│       ├── Data
│       │   ├── ApplicationDbContext.cs
│       │   └── FortuneSeeder.cs
│       │
│       ├── DTOs
│       │   ├── CreateTreeDesignDto.cs
│       │   ├── UpdateTreeDesignDto.cs
│       │   ├── TreeDesignDto.cs
│       │   ├── DecorationDto.cs
│       │   └── FortuneDto.cs
│       │
│       ├── Migrations
│       │
│       ├── Models
│       │   ├── TreeDesign.cs
│       │   ├── Decoration.cs
│       │   ├── Fortune.cs
│       │   └── FortuneAssignment.cs
│       │
│       ├── Properties
│       ├── Program.cs
│       ├── appsettings.json
│       └── Tannenzauber.Api.csproj
│
├── frontend
│   │
│   ├── assets
│   │   ├── backgrounds
│   │   ├── decorations
│   │   ├── fonts
│   │   └── trees
│   │
│   ├── css
│   │   └── style.css
│   │
│   ├── js
│   │   ├── app.js
│   │   ├── decorations.js
│   │   └── light-chains.js
│   │
│   └── index.html
│
├── .gitignore
├── README.md
└── Tannenzauber.sln
```

---

# 7. Beschreibung des Backends

## Controllers

Die Controller stellen die HTTP-Endpunkte der Anwendung bereit.

### TreeDesignsController.cs

Verantwortlich für die Verwaltung der Weihnachtsbäume und ihrer Neujahrsgeheimnisse.

Aufgaben:

- Weihnachtsbäume erstellen
- gespeicherte Weihnachtsbäume laden
- Weihnachtsbäume bearbeiten
- Weihnachtsbäume löschen
- Neujahrsgeheimnisse zufällig zuweisen
- den Status eines Neujahrsgeheimnisses bereitstellen
- Neujahrsgeheimnisse nach dem Freigabezeitpunkt anzeigen

### NewYearController.cs

Verantwortlich für die Bereitstellung zeitbezogener Informationen.

Bereitgestellte Informationen:

```text
ServerTime
AvailableAt
IsNewYear
```

Diese Informationen werden vom Frontend für den Countdown und die Neujahrsfunktionen verwendet.

---

## Data

### ApplicationDbContext.cs

Stellt die Verbindung zwischen den Models der Anwendung und der SQLite-Datenbank her.

Aufgaben:

- Definition der Datenbanktabellen
- Konfiguration der Beziehungen zwischen den Entitäten
- Verwaltung der Datenbankzugriffe über Entity Framework Core

### FortuneSeeder.cs

Initialisiert die Datenbank mit 25 vorbereiteten Neujahrsgeheimnissen, wenn die entsprechende Tabelle noch leer ist.

Dadurch stehen nach der Initialisierung der Datenbank bereits Neujahrsgeheimnisse zur Verfügung.

---

## DTOs

DTO steht für Data Transfer Object.

DTOs definieren die Datenstrukturen, die zwischen Frontend und Backend übertragen werden.

### CreateTreeDesignDto.cs

Enthält die benötigten Daten zum Erstellen eines neuen Weihnachtsbaums.

### UpdateTreeDesignDto.cs

Enthält die benötigten Daten zum Bearbeiten eines bestehenden Weihnachtsbaums.

### TreeDesignDto.cs

Enthält die Daten eines gespeicherten Weihnachtsbaums für die Ausgabe über die REST API.

### DecorationDto.cs

Enthält die Eigenschaften einer Dekoration oder Lichterkette.

### FortuneDto.cs

Enthält Informationen über die Verfügbarkeit und den Status eines Neujahrsgeheimnisses.

Der Einsatz von DTOs ermöglicht eine Trennung zwischen den internen Datenbankmodellen und den über die API bereitgestellten Daten.

---

## Migrations

Enthält die Migrationen von Entity Framework Core.

Die Migrationen ermöglichen die Erstellung und Weiterentwicklung der Datenbankstruktur.

---

## Program.cs

Zentraler Einstiegspunkt des Backends.

Aufgaben:

- Registrierung der Controller
- Konfiguration von Entity Framework Core
- Einrichtung der SQLite-Datenbankverbindung
- Konfiguration von CORS
- Initialisierung der Neujahrsgeheimnisse
- Start der Web API

---

## appsettings.json

Enthält die Konfiguration der Anwendung.

Dazu gehören:

- die Datenbankverbindung
- der Freigabezeitpunkt der Neujahrsgeheimnisse
- die Logging-Konfiguration

---

# 8. Domänenmodelle

Die Models repräsentieren die zentralen Datenobjekte der Anwendung.

## TreeDesign.cs

Repräsentiert einen gespeicherten Weihnachtsbaum.

Eigenschaften:

```text
Id
Name
TreeType
CreatedAt
Decorations
FortuneAssignment
```

Ein Weihnachtsbaum besitzt einen Namen, einen Baumtyp, ein Erstellungsdatum und eine Sammlung von Dekorationen.

---

## Decoration.cs

Repräsentiert eine einzelne Dekoration oder eine Lichterkette.

Eigenschaften:

```text
Id
Type
Color
PositionX
PositionY
Scale
Rotation
IsEnabled
TreeDesignId
TreeDesign
```

Die Position, Größe, Drehung und der Aktivierungszustand werden zusammen mit dem Weihnachtsbaum gespeichert.

---

## Fortune.cs

Repräsentiert ein Neujahrsgeheimnis.

Eigenschaften:

```text
Id
Text
```

Die Datenbank enthält 25 vorbereitete Neujahrsgeheimnisse.

---

## FortuneAssignment.cs

Verknüpft einen gespeicherten Weihnachtsbaum mit einem zufällig zugewiesenen Neujahrsgeheimnis.

Eigenschaften:

```text
Id
TreeDesignId
TreeDesign
FortuneId
Fortune
AssignedAt
RevealedAt
```

Die Klasse speichert sowohl den Zeitpunkt der Zuweisung als auch den Zeitpunkt der erstmaligen Enthüllung.

---

## Beziehungen zwischen den Models

```text
TreeDesign (1) -------- (n) Decoration

TreeDesign (1) -------- (1) FortuneAssignment

Fortune    (1) -------- (n) FortuneAssignment
```

Ein Weihnachtsbaum kann mehrere Dekorationen besitzen.

Jeder gespeicherte Weihnachtsbaum erhält genau eine Zuweisung eines Neujahrsgeheimnisses.

Dasselbe Neujahrsgeheimnis kann verschiedenen Weihnachtsbäumen zugewiesen werden.

Beim Löschen eines Weihnachtsbaums werden die zugehörigen Dekorationen und die Zuweisung des Neujahrsgeheimnisses automatisch gelöscht.

Das ursprüngliche Neujahrsgeheimnis bleibt in der Datenbank erhalten.

---

# 9. Beschreibung des Frontends

## index.html

Definiert die Struktur der Benutzeroberfläche.

Enthaltene Bereiche:

- Header
- Countdown
- Weihnachtsbaumauswahl
- Arbeitsbereich zur Gestaltung des Weihnachtsbaums
- Dekorationskatalog
- Dekorationseinstellungen
- Verwaltung gespeicherter Weihnachtsbäume
- Neujahrsgeheimnis
- Neujahrsgruß
- Footer

---

## style.css

Verantwortlich für die visuelle Gestaltung der Anwendung.

Das Design kombiniert eine winterliche Waldatmosphäre mit eleganten Weihnachtsmotiven.

Gestaltungselemente:

- dunkle Smaragdgrüntöne
- goldene Akzente
- halbtransparente Bereiche
- winterliche Hintergrundbilder
- lokale Schriftarten
- CSS-Animationen
- Lichteffekte

---

## app.js

Enthält die zentrale clientseitige Logik der Anwendung.

Aufgaben:

- Verwaltung des aktuellen Editorzustands
- Verarbeitung von Benutzeraktionen
- Platzierung und Bearbeitung von Dekorationen
- Kommunikation mit der REST API
- Verwaltung gespeicherter Weihnachtsbäume
- Steuerung des Countdowns
- Start der Neujahrslichtshow
- Anzeige des Neujahrsgrußes
- Enthüllung des Neujahrsgeheimnisses

---

## decorations.js

Enthält den Dekorationskatalog der Anwendung.

Definiert:

- Dekorationskategorien
- Dekorationstypen
- Farbvarianten
- Bildpfade
- Eigenschaften der Lichterketten

---

## light-chains.js

Verantwortlich für die programmatische Erstellung der Lichterketten mit SVG.

Für jeden Weihnachtsbaumtyp wurden individuelle Verläufe der Lichterketten definiert.

Dadurch passen sich die Lichterketten an die Form des ausgewählten Weihnachtsbaums an.

---

## assets

Enthält die grafischen Ressourcen und lokalen Schriftarten der Anwendung.

```text
backgrounds
decorations
fonts
trees
```

---

# 10. Implementierte Funktionen

## Weihnachtsbaumauswahl

Die Anwendung bietet vier verschiedene Weihnachtsbaumtypen.

| Weihnachtsbaumtyp | Beschreibung |
|---|---|
| Die Kugelige | Runder und voller Weihnachtsbaum |
| Die Elegante | Hoher und schlanker Weihnachtsbaum |
| Die Wilde | Natürlich geformter, asymmetrischer Weihnachtsbaum |
| Die Verschneite | Mit Schnee bedeckter Weihnachtsbaum |

Die Benutzerinnen und Benutzer können zwischen den vier Baumtypen wechseln.

---

## Dekorationskatalog

Die Anwendung enthält neun Dekorationskategorien:

- Weihnachtskugeln
- Sterne
- Glocken
- Schneeflocken
- Schleifen
- Zuckerstangen
- Figuren und Anhänger
- Baumspitzen
- Lichterketten

Der Katalog enthält 35 grafische Dekorationsvarianten sowie vier Farbvarianten der programmatisch erstellten Lichterketten.

---

## Bearbeitung von Dekorationen

Implementierte Funktionen:

- Dekorationen hinzufügen
- Dekorationen auswählen
- Dekorationen mit der Maus verschieben
- Größe verändern
- Dekorationen drehen
- Dekorationen entfernen

Die Positionen der Dekorationen werden als relative Koordinaten gespeichert.

---

## Baumspitzen

Baumspitzen werden automatisch im oberen Bereich des ausgewählten Weihnachtsbaums platziert.

Es kann jeweils nur eine Baumspitze verwendet werden.

Eine vorhandene Baumspitze kann bearbeitet, ersetzt oder entfernt werden.

---

## Lichterketten

Die Anwendung bietet vier Farbvarianten:

```text
Warmweiß
Kaltweiß
Amethyst
Saphirblau
```

Implementierte Funktionen:

- Lichterkette hinzufügen
- Farbvariante wechseln
- Lichterkette einschalten
- Lichterkette ausschalten
- Lichterkette entfernen
- Zustand der Lichterkette speichern

Die Lichterketten werden mit SVG erstellt und durch CSS-Animationen animiert.

---

## Verwaltung gespeicherter Weihnachtsbäume

Implementierte Funktionen:

- neuen Weihnachtsbaum erstellen
- Namen vergeben
- Weihnachtsbaum speichern
- gespeicherte Weihnachtsbäume anzeigen
- Weihnachtsbaum öffnen
- Weihnachtsbaum bearbeiten
- Änderungen speichern
- Weihnachtsbaum löschen

---

# 11. CRUD-Implementierung

Für die Verwaltung der Weihnachtsbäume wurden vollständige CRUD-Operationen umgesetzt.

## Create

Neue Weihnachtsbäume erstellen und in der Datenbank speichern.

HTTP-Methode:

```text
POST
```

## Read

Gespeicherte Weihnachtsbäume anzeigen und laden.

HTTP-Methode:

```text
GET
```

## Update

Bestehende Weihnachtsbäume bearbeiten und Änderungen speichern.

HTTP-Methode:

```text
PUT
```

## Delete

Gespeicherte Weihnachtsbäume löschen.

HTTP-Methode:

```text
DELETE
```

Beim Bearbeiten eines bestehenden Weihnachtsbaums bleibt das ursprünglich zugewiesene Neujahrsgeheimnis erhalten.

---

# 12. REST API

Das Backend stellt acht API-Endpunkte bereit.

| HTTP-Methode | Endpunkt | Beschreibung |
|---|---|---|
| GET | `/api/tree-designs` | Alle gespeicherten Weihnachtsbäume abrufen |
| GET | `/api/tree-designs/{id}` | Einen bestimmten Weihnachtsbaum abrufen |
| POST | `/api/tree-designs` | Neuen Weihnachtsbaum erstellen |
| PUT | `/api/tree-designs/{id}` | Bestehenden Weihnachtsbaum bearbeiten |
| DELETE | `/api/tree-designs/{id}` | Weihnachtsbaum löschen |
| GET | `/api/tree-designs/{id}/fortune` | Status des Neujahrsgeheimnisses abrufen |
| POST | `/api/tree-designs/{id}/fortune/reveal` | Neujahrsgeheimnis lüften |
| GET | `/api/new-year` | Serverzeit und Neujahrszeitpunkt abrufen |

## HTTP-Statuscodes

Je nach Ergebnis der Anfrage werden entsprechende HTTP-Statuscodes verwendet.

| Statuscode | Bedeutung |
|---|---|
| 200 OK | Anfrage erfolgreich |
| 201 Created | Neuer Datensatz erfolgreich erstellt |
| 204 No Content | Aktion erfolgreich abgeschlossen |
| 400 Bad Request | Ungültige Eingabedaten |
| 404 Not Found | Datensatz nicht gefunden |
| 409 Conflict | Neujahrsgeheimnis noch nicht verfügbar |

---

# 13. Datenpersistenz

Alle relevanten Anwendungsdaten werden dauerhaft in einer relationalen SQLite-Datenbank gespeichert.

Verwendete Datenbankdatei:

```text
backend/Tannenzauber.Api/tannenzauber.db
```

Verwendete Tabellen:

```text
TreeDesigns
Decorations
Fortunes
FortuneAssignments
```

Entity Framework Core ermöglicht die Kommunikation zwischen den C#-Objekten und der Datenbank.

Vorteile:

- dauerhafte Datenspeicherung
- relationale Datenstruktur
- Verwaltung von Beziehungen zwischen Entitäten
- einfache lokale Einrichtung
- Weiterentwicklung der Datenbankstruktur durch Migrationen

JSON wird für den Datenaustausch zwischen Frontend und Backend verwendet.

Die dauerhafte Speicherung erfolgt dagegen in SQLite.

Lokale Datenbankdateien werden über die `.gitignore` von der Versionsverwaltung ausgeschlossen.

Die Datenbankstruktur kann mit Hilfe der Migrationen erneut erstellt werden.

---

# 14. Neujahrsfunktionen

## Countdown

Der Countdown zeigt die verbleibende Zeit bis zum Beginn des neuen Jahres an.

Angezeigte Zeiteinheiten:

```text
Tage
Stunden
Minuten
Sekunden
```

Der Neujahrszeitpunkt und die aktuelle Serverzeit werden vom Backend bereitgestellt.

Das Frontend berechnet die verbleibende Zeit unter Berücksichtigung der Differenz zwischen Serverzeit und lokaler Zeit.

Dadurch wird die Abhängigkeit von der lokalen Systemzeit reduziert.

---

## Neujahrslichtshow

Nach Ablauf des Countdowns startet automatisch eine festliche Lichtshow.

Die Lichtshow enthält:

- wechselnde Farben
- animierte Lichteffekte
- pulsierende Lichter
- zusätzliche Beleuchtung einer vorhandenen Baumspitze

Die Lichtshow dauert 30 Sekunden.

Anschließend wird der ursprüngliche Zustand der Lichterkette im Editor wiederhergestellt.

---

## Neujahrsgruß

Nach Beginn des neuen Jahres wird ein festlicher Neujahrsgruß angezeigt.

> **Frohes neues Jahr 2027!**
>
> Möge das neue Jahr voller Glück, Liebe,
> Gesundheit und magischer Momente sein.
>
> Dein Weihnachtszauber geht weiter!

Der Neujahrsgruß bleibt auch nach dem Ende der Lichtshow sichtbar.

---

## Persönliches Neujahrsgeheimnis

Beim erstmaligen Speichern eines Weihnachtsbaums wählt das Backend zufällig eines von 25 vorbereiteten Neujahrsgeheimnissen aus.

Die Zuweisung wird dauerhaft in der Datenbank gespeichert.

### Vor Neujahr

Das Neujahrsgeheimnis bleibt verborgen.

Der Text wird nicht an das Frontend übertragen.

Die Schaltfläche „Geheimnis lüften“ ist deaktiviert.

### Nach Beginn des neuen Jahres

Das Neujahrsgeheimnis kann über die Schaltfläche „Geheimnis lüften“ geöffnet werden.

Der Zeitpunkt der erstmaligen Enthüllung wird in der Datenbank gespeichert.

### Erneutes Öffnen

Beim erneuten Öffnen eines gespeicherten Weihnachtsbaums wird dasselbe Neujahrsgeheimnis angezeigt, sofern es bereits gelüftet wurde.

Es wird kein neues Neujahrsgeheimnis generiert.

### Geschäftsregeln

- Jeder gespeicherte Weihnachtsbaum erhält genau eine Zuweisung.
- Die Zuweisung erfolgt beim erstmaligen Speichern.
- Vor dem Freigabezeitpunkt bleibt der Text verborgen.
- Beim Bearbeiten eines Weihnachtsbaums bleibt die Zuweisung unverändert.
- Bereits gelüftete Neujahrsgeheimnisse bleiben verfügbar.
- Ein neues Neujahrsgeheimnis wird nur beim Erstellen und Speichern eines neuen Weihnachtsbaums zugewiesen.
- Dasselbe Neujahrsgeheimnis kann unterschiedlichen Weihnachtsbäumen zugewiesen werden.

---

## Konfiguration des Neujahrszeitpunkts

Der Neujahrszeitpunkt wird in der Datei `appsettings.json` definiert.

```json
"NewYear": {
    "FortuneAvailableAt": "2027-01-01T00:00:00+01:00"
}
```

Der konfigurierte Zeitpunkt entspricht dem 1. Januar 2027 um 00:00 Uhr deutscher Winterzeit.

Für Test- und Präsentationszwecke kann der Zeitpunkt vorübergehend geändert werden.

Dadurch können der Countdown, die Lichtshow, der Neujahrsgruß und die Freigabe des Neujahrsgeheimnisses demonstriert werden.

Nach einer Änderung des Zeitpunkts muss die Frontend-Seite neu geladen werden.

Für eine erneute Demonstration der erstmaligen Enthüllung sollte ein Weihnachtsbaum mit einem noch nicht gelüfteten Neujahrsgeheimnis verwendet werden.

---

# 15. Validierung und Fehlerbehandlung

## Validierung des Weihnachtsbaumnamens

Der Name eines Weihnachtsbaums ist ein Pflichtfeld.

Regeln:

- Der Name darf nicht leer sein.
- Der Name darf maximal 100 Zeichen enthalten.

Die Validierung erfolgt sowohl im Frontend als auch im Backend.

## Validierung des Weihnachtsbaumtyps

Das Backend überprüft, ob der übergebene Weihnachtsbaumtyp einem der vier erlaubten Werte entspricht.

Erlaubte Werte:

```text
Kugelige
Elegante
Wilde
Verschneite
```

## Validierung des Freigabezeitpunkts

Das Backend überprüft, ob das Neujahrsgeheimnis bereits gelüftet werden darf.

Ein vorzeitiger Versuch wird mit dem HTTP-Statuscode `409 Conflict` abgelehnt.

Dadurch wird die Freigabe nicht ausschließlich durch das Frontend kontrolliert.

## Fehlerbehandlung

Das Frontend überprüft die Antworten der HTTP-Anfragen.

Bei fehlgeschlagenen Anfragen werden entsprechende Fehlermeldungen angezeigt und technische Informationen in der Browserkonsole ausgegeben.

---

# 16. Besondere technische Merkmale

## Trennung von Frontend und Backend

Die Benutzeroberfläche und die serverseitige Geschäftslogik sind voneinander getrennt.

Die Kommunikation erfolgt über eine REST API.

---

## Relative Koordinaten

Die Positionen der Dekorationen werden relativ zum Arbeitsbereich gespeichert.

```text
PositionX: 0 bis 1
PositionY: 0 bis 1
```

Dadurch werden die Positionen unabhängig von festen Pixelkoordinaten gespeichert.

---

## SVG-Lichterketten

Die Lichterketten werden programmatisch mit SVG erstellt.

Für jeden Weihnachtsbaumtyp existieren individuelle Verläufe.

Die Animationen werden mit CSS umgesetzt.

---

## Dauerhafte Zuweisung von Neujahrsgeheimnissen

Ein Neujahrsgeheimnis wird beim erstmaligen Speichern eines Weihnachtsbaums zugewiesen.

Die Zuweisung bleibt beim Bearbeiten und erneuten Öffnen des Weihnachtsbaums erhalten.

---

## Serverseitige Zeitsteuerung

Das Backend bestimmt den Zeitpunkt, ab dem Neujahrsgeheimnisse gelüftet werden dürfen.

Das Frontend verwendet die bereitgestellte Serverzeit für den Countdown.

---

## Lokale Ressourcen

Grafische Ressourcen und Schriftarten werden lokal innerhalb des Projekts gespeichert.

Verwendete Schriftarten:

```text
Cormorant Garamond
Montserrat
```

Die zugehörigen Lizenzdateien befinden sich in den jeweiligen Schriftartenordnern.

---

## CORS

CORS steht für Cross-Origin Resource Sharing.

Da Frontend und Backend auf unterschiedlichen lokalen Ports ausgeführt werden, wurde eine CORS-Konfiguration im Backend eingerichtet.

Erlaubte Frontend-Adressen:

```text
http://localhost:5500
http://127.0.0.1:5500
```

Dadurch kann das Frontend über Live Server mit der REST API kommunizieren.

---

# 17. Installation und Start der Anwendung

## Voraussetzungen

Für die lokale Ausführung werden folgende Komponenten benötigt:

- .NET 9 SDK
- Git
- Visual Studio Code
- Live Server
- ein moderner Webbrowser

## Empfohlene Visual-Studio-Code-Erweiterungen

Die empfohlenen Erweiterungen sind in folgender Datei definiert:

```text
.vscode/extensions.json
```

| Erweiterung | Verwendung |
|---|---|
| C# | Entwicklung und Unterstützung von C# |
| SQLite Viewer | Anzeige der SQLite-Datenbank |
| Live Server | Lokale Ausführung des Frontends |

---

## 1. Repository klonen

```powershell
git clone https://github.com/devechernova/tannenzauber.git
cd tannenzauber
```

Alle folgenden Terminalbefehle werden im Hauptverzeichnis des Projekts ausgeführt.

---

## 2. Abhängigkeiten wiederherstellen

```powershell
dotnet restore
```

---

## 3. Entity Framework Core CLI installieren

Falls das Tool noch nicht installiert ist:

```powershell
dotnet tool install --global dotnet-ef --version 9.0.8
```

---

## 4. Datenbank erstellen

```powershell
dotnet ef database update --project backend/Tannenzauber.Api
```

Durch diesen Befehl wird die SQLite-Datenbank mit Hilfe der vorhandenen Migrationen erstellt.

Dieser Schritt muss vor dem ersten Start des Backends ausgeführt werden.

---

## 5. Backend starten

```powershell
dotnet run --project backend/Tannenzauber.Api
```

Das Backend ist unter folgender Adresse erreichbar:

```text
http://localhost:5271
```

Beim ersten Start nach der Erstellung der Datenbank werden die 25 vorbereiteten Neujahrsgeheimnisse automatisch hinzugefügt.

Das Terminal mit dem laufenden Backend muss geöffnet bleiben.

---

## 6. Frontend starten

Die Datei

```text
frontend/index.html
```

in Visual Studio Code öffnen und über Live Server starten.

Dazu kann die Funktion „Open with Live Server“ verwendet werden.

Die Anwendung ist anschließend unter folgender Adresse erreichbar:

```text
http://127.0.0.1:5500/frontend/index.html
```

Für die vollständige Funktionalität müssen Frontend und Backend gleichzeitig ausgeführt werden.

---

# 18. Testing

Während der Entwicklung wurden manuelle Tests des Backends und des Frontends durchgeführt.

## Backend-Tests

Getestet wurden:

- erfolgreiche Kompilierung des Backends
- REST API
- HTTP-Statuscodes
- CRUD-Operationen
- Datenbankzugriffe
- Validierung des Weihnachtsbaumnamens
- Validierung des Weihnachtsbaumtyps
- zufällige Zuweisung von Neujahrsgeheimnissen
- dauerhafte Speicherung der Zuweisungen
- Schutz vor vorzeitiger Enthüllung

Die Kompilierung wurde mit folgendem Befehl überprüft:

```powershell
dotnet build
```

## Frontend-Tests

Getestet wurden:

- Auswahl aller vier Weihnachtsbaumtypen
- Auswahl verschiedener Dekorationsvarianten
- Platzierung von Dekorationen
- Verschieben, Skalieren und Drehen von Dekorationen
- automatische Platzierung von Baumspitzen
- Ein- und Ausschalten von Lichterketten
- Speichern neuer Weihnachtsbäume
- Öffnen gespeicherter Weihnachtsbäume
- Bearbeiten und Speichern von Änderungen
- Löschen gespeicherter Weihnachtsbäume
- Wiederherstellung gespeicherter Dekorationen
- Wiederherstellung des Zustands der Lichterketten

## Test der Neujahrsfunktionen

Für die Überprüfung der Neujahrsfunktionen wurde der konfigurierte Freigabezeitpunkt vorübergehend geändert.

Getestet wurden:

- Countdown
- Neujahrslichtshow
- Neujahrsgruß
- Verfügbarkeit des Neujahrsgeheimnisses
- Enthüllung des Neujahrsgeheimnisses
- erneutes Öffnen eines bereits gelüfteten Neujahrsgeheimnisses

Nach Abschluss der Tests wurde der ursprüngliche Neujahrszeitpunkt wiederhergestellt.

---

# 19. Probleme und Lösungen

Während der Entwicklung des Projekts traten verschiedene technische Probleme auf.

Die Fehler wurden mit Hilfe der Terminalausgaben, der Browserkonsole und der Entwicklungswerkzeuge von Visual Studio Code analysiert.

---

## Problem 1 - Kompatibilität von Entity Framework Core

### Problem

Die zunächst installierte Version von Entity Framework Core war nicht mit der verwendeten Zielplattform .NET 9 kompatibel.

### Lösung

Installation der kompatiblen Version:

```text
Microsoft.EntityFrameworkCore.Sqlite 9.0.8
Microsoft.EntityFrameworkCore.Design 9.0.8
```

Auch das Entity Framework Core CLI wurde auf die passende Version aktualisiert.

---

## Problem 2 - Gesperrte Programmdatei

### Problem

Beim erneuten Kompilieren des Backends traten Fehler auf, da die ausführbare Datei noch von einem laufenden Prozess verwendet wurde.

### Fehlermeldungen

```text
MSB3027
MSB3021
```

### Lösung

Das laufende Backend wurde vor der erneuten Kompilierung beendet.

Anschließend konnte das Projekt erfolgreich kompiliert und erneut gestartet werden.

---

## Problem 3 - Automatisches Neuladen durch Live Server

### Problem

Beim Öffnen gespeicherter Weihnachtsbäume wurde das Frontend teilweise automatisch neu geladen.

Dadurch wurde der aktuelle Zustand des Editors zurückgesetzt.

### Analyse

In der Browserkonsole konnte eine erneute Navigation zur Frontend-Seite festgestellt werden.

Die Ursache lag vermutlich in der automatischen Überwachung von Dateien durch Live Server.

### Lösung

In der Datei

```text
.vscode/settings.json
```

wurden die Backend-Dateien und SQLite-Datenbankdateien von der automatischen Dateiüberwachung ausgeschlossen.

Verwendete zusätzliche Ausnahmen:

```json
"**/backend/**",
"**/*.db",
"**/*.db-shm",
"**/*.db-wal",
"**/*.db-journal"
```

Nach der Anpassung der Konfiguration und einem Neustart von Live Server trat das Problem bei den anschließenden Tests nicht mehr auf.

---

## Problem 4 - C#-Diagnose in Visual Studio Code

### Problem

Visual Studio Code zeigte C#-Fehlermeldungen an, obwohl das Projekt erfolgreich kompiliert werden konnte.

### Umgang mit dem Problem

Zur Überprüfung der tatsächlichen Kompilierbarkeit wurde die .NET CLI verwendet.

```powershell
dotnet build
```

Die Kompilierung des Projekts war erfolgreich.

Die Ursache der fehlerhaften Editor-Diagnose konnte bisher nicht vollständig behoben werden.

---

# 20. Aktueller Projektstatus

## Abgeschlossen

- [x] Interaktiver Weihnachtsbaumeditor
- [x] Vier verschiedene Weihnachtsbaumtypen
- [x] Dekorationskatalog
- [x] Platzierung von Dekorationen
- [x] Verschieben, Skalieren und Drehen von Dekorationen
- [x] Automatische Platzierung von Baumspitzen
- [x] Animierte Lichterketten
- [x] REST API
- [x] CRUD-Funktionalität
- [x] SQLite-Datenbank
- [x] Entity Framework Core
- [x] Datenbankmigrationen
- [x] Serverseitige Validierung von Name und Baumtyp
- [x] Client-Side Rendering
- [x] Neujahrscountdown
- [x] Neujahrslichtshow
- [x] Neujahrsgruß
- [x] Persönliches Neujahrsgeheimnis
- [x] Empfohlene Visual-Studio-Code-Erweiterungen
- [x] Manuelle Funktionstests

Die zentralen geplanten Funktionen der Anwendung wurden umgesetzt.

---

# 21. Ausblick und mögliche Erweiterungen

Die Anwendung kann in Zukunft durch weitere Funktionen und technische Verbesserungen erweitert werden.

Mögliche Erweiterungen:

- Optimierung des responsiven Designs für unterschiedliche Bildschirmgrößen
- Verbesserung der Darstellung bei einer Browser-Skalierung von 100 %
- erweiterte serverseitige Validierung von Dekorationen
- Verbesserung der Fehlerbehandlung
- individuelle Benachrichtigungen anstelle der Standarddialoge des Browsers
- automatische Wiederherstellung des zuletzt geöffneten Weihnachtsbaums nach dem Neuladen der Seite
- weiteres Refactoring des JavaScript-Codes
- Erstellung eines individuellen Favicons
- Implementierung automatisierter Tests
- zusätzliche Überprüfung der Installation aus einem neu geklonten Repository
- Erstellung eines UML-Klassendiagramms

Diese Erweiterungen sind nicht Bestandteil der aktuellen Implementierung.

---

# 22. Fazit

Tannenzauber verbindet die kreative Gestaltung eines virtuellen Weihnachtsbaums mit modernen Technologien der Webentwicklung.

Im Rahmen des Projekts wurde eine vollständige Kommunikation zwischen einem interaktiven Frontend, einer REST API und einer relationalen Datenbank umgesetzt.

Besonderer Wert wurde auf die individuelle Gestaltung, die dauerhafte Datenspeicherung und die serverseitig gesteuerten Neujahrsfunktionen gelegt.

Das Projekt demonstriert die praktische Anwendung von HTML, CSS, JavaScript, C#, ASP.NET Core Web API, Entity Framework Core und SQLite.

---

*Ein Baum. Deine Kreativität. Ein Geheimnis.*