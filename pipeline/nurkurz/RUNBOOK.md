# „Nur kurz…“ – Produktions-Runbook (automatischer Lauf)

**Account (umfunktionierter Grusel-Account, Luis 13.12.):** TikTok über Metricool-Marke **blogId 8751731**, Instagram über Windsor **account 17841457009563866**. Die Gruselgeschichten sind eingestellt. Voll automatisch, 1 Folge pro Tag um **18:00 Europe/Berlin**.

## Konzept (Luis: „Alltag, abgespaced, alles geht schief, muss packen“ – KEINE echten Fälle)
- Jede Folge: „**Du willst nur kurz <Alltagsding>. Was soll schon schiefgehen?**“ → **6 nummerierte Katastrophen** („Eins: …“ bis „Sechs: …“), jede krasser als die davor, mit **absurden Zahlen/Preisen** → **fiese Pointe** (Twist, der alles noch schlimmer/dümmer macht) → „**Ab welcher Nummer wärst du wieder ins Bett? Schreib's in die Kommentare.**“
- Humor: abgefuckt, übertrieben, Slapstick, Alltagsfrust den jeder kennt (Nachbarn, Bäcker, DHL, Bahn, Behörde, Tauben, Wetter). Keine echten Personen/Marken, nichts Ekliges, keine Gewalt gegen Menschen (Slapstick-Stürze ok).
- **Versteckte Pointe für den 2. Blick:** ein Detail, das von Anfang an sichtbar ist und die Pointe erklärt (Folge 1: Schlüssel steckt die ganze Zeit außen in der Tür).
- Sprechtext **≤ 600 Zeichen, Ziel 40–48 s**. Kurze Sätze, Präsens, „du“.
- Erzähler „du“, aber **KEINE Ich-/Ego-Kamera** – die Figur „Du“ wird von außen gezeigt.

## Ideen-Pool (der Reihe nach, benutzte in der Liste unten eintragen)
Müll rausbringen · Paket beim Nachbarn abholen · kurz tanken · kurz zum Briefkasten · Pizza bestellen · Handy aufladen · Wäsche aufhängen · Auto waschen · Fahrrad aufpumpen · kurz duschen · Kühlschrank abtauen · Weihnachtsbaum aufstellen · Schnee schippen · Silvester eine Rakete zünden · kurz ins Fitnessstudio · beim Nachbarn Zucker leihen · WLAN neu starten · kurz zur Bank · Pfand wegbringen · kurz den Hund vom Nachbarn Gassi führen · kurz Haare selbst schneiden · Glühbirne wechseln · kurz zum Arzt · Bahn nehmen „nur eine Station“.

## Grafik: 2D-Cartoon (NICHT 3D)
- Kit: `pipeline/cartoon/kit2d.js` (SVG): `chr(x,y,scale,{...})` Figur mit Mimik (`eyes` wide/normal/angry/x/happy/closed, `mouth` smile/grin/smirk/frown/o/scream/teeth, `look`, `armL/armR [Winkel, Beugung]`, `walk` Phase, `tilt`, `shiver`, `icicle`, `blush`, `sweat`, `propR/propL`, `topStyle` tank/shirt/chef/coat, `bottom` boxers/pants, `hairStyle` messy/side/bald, `glasses`, `stache`, `hat:'chef'`), `pigeon()`, `truck()`, `roll()`, `bag41()`, `burst()`, `motionLines()`, `cloud()`, `snowflakes()`, Kamera `camKeys(t,[[t,x,y,zoom],…])`, `shake(t,t0,amp)`. Neue Requisiten als SVG-Funktionen direkt in ep.js bauen (dicke schwarze Umrisse `stroke="#111"` 6–8 px, flache knallige Farben).
- Vorlage komplett: `pipeline/nurkurz/ep01-broetchen-2d/` (ep.js, index.html, script.py, timing.json, mix.py). Seitenaufbau: `web/scene.js = kit2d.js + ../kit/ui.js + ep.js`, `web/index.html` aus der Vorlage (nur Kopfzeile „FOLGE n“ + Titel anpassen), `web/timing.json`, `web/node_modules` → node_modules mit three/fonts (siehe pipeline/RUNBOOK.md Schritt 0).
- Hauptfigur „Du“ immer gleich (Wiedererkennung): `{ skin:'#f2c49b', top:'#ffffff', topStyle:'tank', hairStyle:'messy', shoes:'#2f6fd0' }` + Herzchen-Boxershorts (Standard). Wird im Lauf der Folge zerzauster/dreckiger/blauer.
- Pflicht-Overlays (aus Vorlage übernehmen): Fortschrittsbalken „KATASTROPHE“ (6 Felder) + Badge „n/6“, pro Katastrophe Karte „#n <Emoji> TITEL“, Frame 0 = Vorgriff auf das Endbild + „🔜 x MINUTEN SPÄTER“, dann „⏪ x MINUTEN VORHER“, Zahlen-Overlays für die absurden Zahlen, am Ende Zahlen 1–6 + Pill „Ab welcher Nummer wärst DU wieder ins Bett? 👇“. **Letztes Bild = erstes Bild (Loop).**
- Untertitel stehen unten (top 1120). **Im Caption-Text (3. Feld in script.py) Zahlen als Ziffern schreiben („1.“, „2.“, „41“, „2,3“), sonst passt die Wort-Synchronisation nicht.** Nach timing.py prüfen, dass jedes Wort exakt einem Whisper-Wort zugeordnet ist; Abweichler (z. B. „2,3“) in timing.json von Hand auf die gesprochene Zeit setzen.

## Ablauf
0. Setup wie pipeline/RUNBOOK.md Schritt 0.
1. Thema = nächstes freies aus dem Ideen-Pool. Skript schreiben (LINES: hook, k1…k6, twist, frage).
2. Stimme: ElevenLabs genau EINMAL, `voice_id JiW03c2Gt43XNUQAumRP`, `model eleven_v3`, `generations_count 1`, nie wiederholen. Zahlen im TTS-Text ausgeschrieben.
3. `tools/voice_prep.sh`, `tools/transcribe.py`, `tools/timing.py` (wie pipeline/RUNBOOK.md 3–5), Sync prüfen.
4. ep.js nach Vorlage bauen, EINE Testbild-Runde (`tools/shoot.py`, ~12 Zeitpunkte, Kontaktbogen ansehen), Fehler fixen, dann voll rendern (`tools/render.py`, 3 Prozesse parallel mit verschiedenen PORTs), `mix.py` nach Vorlage (Trauer-Posaune je Katastrophe, Knall/RUMS, keine Rausch-Teppiche), `tools/finish.sh`.
5. Video als `nkNN-<slug>.mp4` ins Repo-Root, Quellen nach `pipeline/nurkurz/epNN-<slug>/`, Folgenliste unten ergänzen, commit, `git pull --rebase`, `git -c push.negotiate=true push`. URL: `https://raw.githubusercontent.com/luismehenk84-lgtm/jimmy-videos/main/nkNN-<slug>.mp4`.
6. Posten 18:00: TikTok Metricool `createScheduledPost` (blogId 8751731, providers tiktok, timezone Europe/Berlin, tiktokData.title Pflicht, isAigc true). Instagram Windsor `execute_action` connector instagram, account 17841457009563866, `create_video_post`, `video_url`, `caption`, `is_ai_generated: true`, `share_to_feed: true` – postet sofort, also erst zur Slot-Zeit.
7. Beschreibung: 1. Zeile Such-Hook („Du willst nur kurz Brötchen holen 🥖😩“), 2. Zeile „Ab welcher Nummer wärst du wieder ins Bett? 👇“, dann „(Animiert · Stimme KI-generiert)“, **max. 5 Hashtags**: #nurkurz #alltag #comedy #fail + 1 Thema. Kein #fyp.

## Folgenliste
| Nr | Datei | Thema | gepostet |
|---|---|---|---|
| 01 | nk01-broetchen.mp4 | Brötchen holen: Tür zu, Unterhose −7 °C, Nachbar filmt 2,3 Mio., Karte ab 10 € → 41 Brötchen, Taube klaut alle, Müllabfuhr; Pointe: Schlüssel steckte außen | 13.12.2026 19:20 (TikTok + Instagram) |
| 02 | nk02-muell.mp4 | Müll rausbringen: Beutel reißt, Spaghetti von vor 9 Tagen auf Socken, in volle Tonne 9 gesprungen, Hausmeister 85 €, 11 Waschbären auf dem Kopf, Tonne rollt bergab mit 48; Pointe: eigene Tonne 7 stand leer neben der Tür | 14.12.2026 18:00 (TikTok + Instagram) |
| 03 | nk03-paket.mp4 | Paket beim Nachbarn holen: Nachbar im Bademantel 40 Min. Hüft-Vortrag, Dackel beißt sich in Unterhose fest, Paket weitergegeben 5. Stock, Aufzug steckt 2 Std. mit Fahrstuhlmusik, Nachbarin will Ausweis + 17 Unterschriften, 62 kg Paket 5 Stockwerke runter → Rücken knackt; Pointe: eigenes Paket lag die ganze Zeit auf der Fußmatte, das große ist Katzenstreu (Pfote auf dem Karton) | 15.12.2026 18:00 (TikTok + Instagram) |
