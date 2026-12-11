# Gruselgeschichten Automat – Produktions-Runbook (automatischer Lauf)

Account: TikTok **@gruselgeschichten.automat** (Metricool-Marke blogId **8751731**), Instagram **@gruselgeschichten.automat** (über Windsor, sobald verbunden). Betreiber: Luis. Voll automatisch posten ist freigegeben.

## Format
- Kurze, eigenständige Gruselgeschichte in der Ich-Form, **jedes Mal neue Figuren und neuer Ort**, keine fortlaufende Handlung.
- Schauplätze aus dem deutschen Alltag: Treppenhaus, Altbau, Plattenbau, Dorf, Kleingarten, S-Bahn, Autobahnraststätte, Waschkeller, Ferienwohnung an der Ostsee, Nachtschicht im Supermarkt, Schrebergarten, Kirmes, Schullandheim, Funkloch im Harz …
- Aufbau: **Regel/Merkwürdigkeit im ersten Satz** („In meinem Haus gibt es eine Regel …“) → normale Situation → langsame Eskalation mit 2–3 konkreten, unheimlichen Details → **Twist oder offenes Ende im letzten Satz**, das Theorien in den Kommentaren auslöst.
- Länge: Sprechtext ca. 600–750 Zeichen → **50–65 Sekunden** (die Stimme ist langsam!).
- Grusel durch Andeutung, nicht durch Gewalt: **kein Blut, keine Gewaltdarstellung, keine Selbstverletzung, keine echten Verbrechen, keine echten Personen/Orte mit realen Vorwürfen**. Keine bekannten Creepypastas nacherzählen – immer eigene Ideen.
- Hook: Das erste Bild zeigt den unheimlichsten Moment der Geschichte (Flash-Forward), dazu der erste Satz als großer Text (`.ttl`).
- Ende: Frage an die Zuschauer als Text (`Würdest du …? 👇`, `Was war da im Keller? 👇`).
- Bisherige Geschichten (nicht wiederholen): siehe Liste unten.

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
