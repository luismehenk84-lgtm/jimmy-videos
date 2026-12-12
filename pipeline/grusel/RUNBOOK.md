# Gruselgeschichten Automat – Produktions-Runbook (automatischer Lauf)

Account: TikTok **@gruselgeschichten.automat** (Metricool-Marke blogId **8751731**), Instagram **@gruselgeschichten.automat** (über Windsor, sobald verbunden). Betreiber: Luis. Voll automatisch posten ist freigegeben.

## Format
- Kurze, eigenständige Gruselgeschichte in der Ich-Form, **jedes Mal neue Figuren und neuer Ort**, keine fortlaufende Handlung.
- Schauplätze aus dem deutschen Alltag: Treppenhaus, Altbau, Plattenbau, Dorf, Kleingarten, S-Bahn, Autobahnraststätte, Waschkeller, Ferienwohnung an der Ostsee, Nachtschicht im Supermarkt, Schrebergarten, Kirmes, Schullandheim, Funkloch im Harz …
- Aufbau: **Regel/Merkwürdigkeit im ersten Satz** („In meinem Haus gibt es eine Regel …“) → normale Situation → langsame Eskalation mit 2–3 konkreten, unheimlichen Details → **Twist oder offenes Ende im letzten Satz**, das Theorien in den Kommentaren auslöst.
- Länge: siehe Spannungskurve – **45–60 Sekunden**.
- Grusel durch Andeutung, nicht durch Gewalt: **kein Blut, keine Gewaltdarstellung, keine Selbstverletzung, keine echten Verbrechen, keine echten Personen/Orte mit realen Vorwürfen**. Keine bekannten Creepypastas nacherzählen – immer eigene Ideen.
- Hook: Das erste Bild zeigt den unheimlichsten Moment der Geschichte (Flash-Forward), dazu der erste Satz als großer Text (`.ttl`).
- Ende: Frage an die Zuschauer als Text (`Würdest du …? 👇`, `Was war da im Keller? 👇`).
- Bisherige Geschichten (nicht wiederholen): siehe Liste unten.

## 📈 SPANNUNGSKURVE – damit die Leute bis zum Ende bleiben (Luis, 12.12.) – Pflicht
Die Waschmaschinen-Folge lief gut, aber für echte Viralität braucht jede Geschichte einen klaren Bogen, Druck bis zur letzten Sekunde und ein Ende, über das man reden muss.
**Länge: 45–60 Sekunden** (Sprechtext ca. 550–700 Zeichen). Kürzer = mehr Leute bis zum Twist.

**Aufbau (mit Zeitmarken):**
1. **Hook 0–3 s – das seltsamste konkrete Detail sofort:** ein Satz mit Uhrzeit/Zahl/Ort, der eine Frage im Kopf öffnet. Beispiele: „Seit drei Wochen klingelt mein Handy jede Nacht um 3:17. Die Nummer ist meine eigene.“ / „Im Keller unseres Mietshauses gibt es eine Tür mehr als Wohnungen.“ Nicht langsam einleiten, keine Vorrede.
2. **Normalität 3–12 s:** in 2–3 kurzen Sätzen der Alltag – mit genau EINEM Detail, das nicht stimmt.
3. **Eskalation 12–40 s:** drei Vorfälle, jeder schlimmer als der davor. Jeder Vorfall endet mit einem **Mini-Cliffhanger** („Dann hörte ich es. Von innen.“). Die Sätze werden kürzer, je näher das Ende kommt.
4. **Höhepunkt 40–50 s:** direkte Konfrontation. Kurz vorher wird der Ton ganz leise (Stille vor dem Knall).
5. **Twist in den letzten 3–5 s:** EIN Satz, der alles davor umdeutet – überraschend, aber logisch und verständlich (keine vagen Andeutungen). Danach sofort Schluss, keine Erklärung.
   - Bonus: Der letzte Satz führt zurück zum ersten (Loop) → Leute schauen nochmal.
6. **Abschluss-Text:** eine Frage, die Theorien auslöst: „Wer hat da angerufen? 👇“, „Hast du's beim ersten Mal gecheckt? 👇“.

**Regeln für maximale Bindung:**
- Konkrete deutsche Details statt Allgemeinplätze: Kehrwoche-Plan, Rundfunkbeitrag-Brief, Pfandflaschen im Flur, Ortsdurchfahrt um 3 Uhr, DHL-Zettel „Nachbar hat angenommen“ – für einen Nachbarn, der seit Jahren tot ist.
- Alle 2–3 Sekunden ein Schnitt bzw. neues Bild. Das Bild der Auflösung wird NIE im Hook gezeigt (Hook = das Rätsel, nicht die Lösung).
- **Jede 3. Geschichte als Zweiteiler:** Teil 1 endet auf dem stärksten Cliffhanger, Text „Teil 2 morgen 18 Uhr 🔻“. Teil 2 beginnt mit 3 s Rückblick. (Das bringt Follower.)
- Qualitätscheck vor der Stimme: 3 Twist-Varianten aufschreiben, die überraschendste logische nehmen. Fragen: Würde jemand eine Theorie kommentieren? Würde jemand das mit „schau bis zum Ende“ weiterschicken? Wenn nicht: Twist schärfen.
- Ton: Grund-Drone, der langsam lauter wird; vor dem Twist 0,5–1 s komplette Stille; beim Twist ein harter, tiefer Akzent.

## Technik
- Stimme: ElevenLabs `eleven_v3`, voice_id **18X2yBovneA0q06wd8E9** (Vincent Crowe – Dark & Haunting), **generations_count 1**, nie wiederholen. `[whispering]` für Anfang/Schluss, `[pause]` vor Pointen.
- Ablauf wie im Jimmy-Runbook (`pipeline/RUNBOOK.md`, Schritte 0 und 3–8), aber:
  - `script.py` + `ep.js` + `mix.py` nach Vorlage `pipeline/grusel/stories/g01-aufzug/`.
  - Bauen mit `pipeline/grusel/build.sh $EP` (Grusel-HTML-Vorlage mit `.ttl` und `.paper`).
  - Look: dunkel, Nebel, flackerndes Licht (`flick()`), Filmkorn; Untertitel weiß, rote Akzentwörter.
  - Ton: tonaler Drone (keine Rausch-Geräusche!), einzelne Effekte (Gong, Herzschlag, dumpfer Schlag), dissonanter Schlussakkord.
  - Eine Testbild-Runde (12–14 Frames), Kamera-Kollisionen prüfen, dann voll rendern.
- Upload: `grusel/gNN-<slug>.mp4` ins Repo, Quellen nach `pipeline/grusel/stories/gNN-<slug>/`, Liste unten ergänzen, commit (Attributionszeilen der Sitzung) + `git -c push.negotiate=true push` (vorher `git pull --rebase`).

## Posten
- Beschreibung: 1–2 Hook-Sätze + 🔻 + Frage 👇, Leerzeile, `(Fiktion · Stimme KI-generiert)`, Hashtags: #gruselgeschichten #horror #creepy #gruselig #mystery #fyp #deutsch + 1–2 themenspezifische.
- TikTok: Metricool `createScheduledPost`, blogId **8751731**, providers tiktok, `tiktokData.title` (Pflicht), `isAigc: true`, zur Slot-Zeit.
- Instagram: Windsor `get_connectors` → wenn ein Instagram-Konto mit „grusel“ im Namen verbunden ist, `execute_action` instagram `create_video_post` (video_url raw-URL, caption, is_ai_generated true, share_to_feed true) zur Slot-Zeit. Sonst Instagram auslassen und das in der Nachricht an Luis kurz erwähnen.

## Geschichten-Liste
| Nr | Datei | Thema / Twist |
|---|---|---|
| 01 | grusel/g01-aufzug.mp4 | Aufzug fährt nach Mitternacht auf −7, Flur mit eigenem Namen an jeder Tür; Hausverwaltung begrüßt „neuen Mieter“ |
| 02 | grusel/g02-maschine-vier.mp4 | Waschkeller im Altbau: Maschine 4 („Nein“ im Waschplan) piept dreimal ohne Lautsprecher, statt Jeans liegt die rote Kinderjacke drin, die der Erzähler mit sieben verloren hat (Name „JONAS“); Zettel in Kinderschrift: „Das ist meine Jacke. Mir ist kalt.“ |
| 03 | grusel/g03-saeule-sieben.mp4 | Autobahnraststätte an der A7, Nachtschicht: weißer Kombi hält jede Nacht um 3:17 an Säule 7, tankt nie, fährt ohne Licht; jede Nacht ein Mitfahrer mehr, die winken; zuletzt nur der Beifahrersitz frei; „Wir warten seit neun Tagen auf dich“ – Holzkreuz an der Leitplanke mit dem Namen des Erzählers (er ist tot, darum grüßen die Kunden nie zurück). Stimme 74 s (zu lang – nächstes Mal ≤ 600 Zeichen). Bewusst kein Zweiteiler: Lauf-Auftrag verlangt eigenständige Geschichten. |
