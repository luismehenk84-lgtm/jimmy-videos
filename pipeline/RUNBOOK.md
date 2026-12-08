# Jimmy – Prüfungsfrage: Produktions-Runbook (automatischer Lauf)

Dieser Lauf produziert **eine** neue Folge komplett selbstständig und veröffentlicht sie auf TikTok und Instagram.
Der Kanalbetreiber (Luis) hat am 08.12.2026 entschieden: **voll automatisch, ohne Rückfrage**, 3 Videos pro Tag um 10, 13 und 18 Uhr (Europe/Berlin). Danach nur eine kurze Nachricht mit Video + Link.

## Serien-Bibel
- Format: satirische „Fahrschul-Prüfungsfrage“. Low-Poly-3D, trockene „Sie“-Erzählstimme, Wort-für-Wort-Untertitel mit roten Akzentwörtern, Chips/Stempel/§-Karten, Quiz A–D am Ende, CTA „Nur den Buchstaben in die Kommentare.“
- Ort: Dorf **Unterwamberg**. Figuren (alle im Kit, `kit/cast.js`):
  - **Jimmy** (`makeJimmy`) – Dorf-Assi, Hauptfigur: roter Trainingsanzug, Badelatschen mit weißen Socken, Bauchtasche, Buzzcut, Ziegenbart.
  - **Heinz-Dieter** (`makeHeinz`) – Ortsvorsteher, Glatze mit grauem Haarkranz, Brille, Schnauzer, Weste. Ordnungsfanatiker mit Halteverbotsschild (`hvSign`).
  - **Jimmys Mama** (`makeMama`) – rosa Schürze, Lockenwickler, fährt den rosa Panzer mit Laubbläser (`makeTank`). Der Corsa ist tot.
  - **Herr Kaltenbach** – Prüfer (Polizist/Prüfer: `makeCop`).
- Bisherige Folgen (nicht wiederholen): 1 Prüfungsfrage/Prüfung, 2 Kreisverkehr, 3 Rakete, 4 U-Boot („Unterwasserbeförderungseinheit“), 5 Panzer/Altglas (blaues Glas → Grünglas, Container im Orbit), 6 Weihnachtsbaum (Ladung § 22 StVO, Heinz als Stern, Mama macht neue Tür), 7 Winterreifen (§ 2 Abs. 3a StVO, Heinz als Schneemann). **Neue Folgen unten in „Episodenliste“ eintragen.**
- Humor: alltäglicher Anlass („Jimmy will nur …“) → absurde Eskalation in 3–4 Stufen → echte Rechtsnorm mit bürokratischer Bezeichnung. Running Gags dürfen wiederkehren (Panzer, Heinz-Dieter fliegt, Ordnung muss sein).
- **Fakten:** Jede genannte Rechtsnorm muss stimmen. Vor dem Skript per WebSearch prüfen (Paragraf, Zahl). Formulierung „(sinngemäß)“ auf §-Karten.
- **Keine echten Personen**, keine Marken-Figuren. Saisonal passend (Datum beachten).

## Lehren aus den Zahlen (nicht verhandelbar)
- Hook in Sekunde 0: Satz „Jimmy will nur …“ + Flash-Forward-Bild vom absurdesten Moment + Titelkarte + Chip „👀 QUIZ AM ENDE“.
- Länge **60–80 s** (Sprechtext ~800–900 Zeichen).
- Quiz-Frage gern als echte Wissensfrage, deren Antwort im Video vorkam.
- Stimme **nie schneiden oder beschleunigen** – unbearbeitete Aufnahme, das Video wird an die Stimme angepasst (`tools/timing.py`).
- Kein Motor-/Hintergrundrauschen. Nur leise Whooshes, Pops, ein Effekt pro Gag.
- Sparsam testen: **eine** Testbild-Runde (ca. 12–18 Frames, Kontaktabzug ansehen), Kamera/Sichtbarkeit fixen, dann direkt voll rendern.

## Ablauf
0. Setup (frische Sitzung): Repo `luismehenk84-lgtm/jimmy-videos` mit add_repo (access push) holen und nach `/home/claude/jimmy-videos` klonen. `cd pipeline/web && npm install` (three 0.187, @fontsource). Prüfen: `/usr/bin/google-chrome`, `python3 -c "import playwright, faster_whisper, scipy"` (sonst `pip install --break-system-packages playwright faster-whisper scipy`). Arbeitsordner: `EP=/home/claude/epNN`.
1. Nächste Fragennummer = letzte in Episodenliste + 1. Thema wählen (nicht wiederholen), Rechtsnorm per WebSearch verifizieren.
2. `EP/script.py` schreiben wie `episodes/ep06-weihnachtsbaum/script.py` (LINES = (szene, Untertitel, None); TTS = Sprechtext, Zahlen ausgeschrieben, `[deadpan]` am Anfang, `[pause]` vor Pointen).
3. Stimme: ElevenLabs `creative_generate_speech`, model `eleven_v3`, voice_id `JiW03c2Gt43XNUQAumRP` (Helmut), **generations_count 1**, nie wiederholen. Dann `creative_get_generations` → preview_url mit curl als `EP/el.mp3` laden.
4. `tools/voice_prep.sh $EP && python3 tools/transcribe.py $EP && python3 tools/timing.py $EP` (bei falsch erkannten Zeilenanfängen Override `'{"8":"Zu"}'`). Wichtige Wortzeiten aus `elwords.json` notieren.
5. `EP/ep.js` schreiben (Vorlage: `episodes/ep06-weihnachtsbaum/ep.js`; Kit-API: `S.<szene>` = Startzeit der Szene, `L[i]` Zeilenstart, `shot(t, [[t,pos,target,fov],...])`, `makeOverlay()` chip/stamp/title/para/quiz, `finishOverlay(t,o,cuts)`). Requisiten wiederverwenden (`kit/props.js`): makeTank, inHatch, hvSign, flyPose, makeFir, letItSnow, makePuffs/puff. Neue wiederverwendbare Requisiten in `kit/props.js` ergänzen.
6. `tools/build.sh $EP 0NN`, dann `PORT=8901 python3 tools/shoot.py $EP $EP/test t1 t2 …`, Kontaktabzug: `ffmpeg -pattern_type glob -i "$EP/test/t*.jpg" -vf "scale=200:-1,tile=9x2" -frames:v 1 $EP/sheet.jpg` → ansehen (Read). Häufige Fehler: Kamera in Hauswand (Häuser bei z=±10/±11), Figur verdeckt, Schild falsch herum.
7. Voll rendern, 2 Prozesse parallel: `PORT=8911 python3 tools/render.py $EP 0 1 2 3 &` und `PORT=8912 python3 tools/render.py $EP 4 5 6 7 8 &` (300 Frames je Segment, ~4 min pro 4 Segmente). Ton: `episodes/ep06-weihnachtsbaum/mix.py` nach `$EP` kopieren, Cue-Zeiten anpassen, im EP-Ordner ausführen.
8. `tools/finish.sh $EP "/home/claude/out/Jimmy <Titel>.mp4"`, 2–3 Stichproben-Frames ansehen.
9. Upload: Video als `epNN-<slug>.mp4` ins Repo-Root, Quellen nach `pipeline/episodes/epNN-<slug>/` (script.py, ep.js, mix.py), Episodenliste ergänzen, commit + `git -c push.negotiate=true push`. Öffentliche URL: `https://raw.githubusercontent.com/luismehenk84-lgtm/jimmy-videos/main/epNN-<slug>.mp4`.
10. Posten (Beschreibung: Hook-Satz + Emoji + „Nur den Buchstaben in die Kommentare 👇“, Leerzeile, „Prüfungsfrage 0NN – Unterwamberg“, „(Satire. Stimme KI-generiert.)“, 8–10 Hashtags inkl. #fahrschule #führerschein #prüfungsfrage #satire #comedy #jimmy #unterwamberg):
    - TikTok: Metricool `createScheduledPost`, blogId `8662907`, providers tiktok, Zeitpunkt = Slot dieses Laufs (falls schon vorbei: jetzt + 3 min), timezone Europe/Berlin, tiktokData mit `title` (Pflicht!) und `isAigc: true`.
    - Instagram: Windsor `execute_action`, connector `instagram`, account `17841457680172556`, action `create_video_post`, `video_url` (raw-URL), `caption`, `is_ai_generated: true`, `share_to_feed: true`. Postet sofort – erst ausführen, wenn der Slot erreicht ist (ggf. `sleep` bis zur Slot-Zeit, max. ~15 min warten), sonst sofort.
11. Zum Schluss Luis per SendUserMessage + SendUserFile: Titel, Video, „gepostet auf TikTok + Instagram um HH:MM“. Bei Fehlern: Problem in einem Satz, was gepostet wurde und was nicht.

## Episodenliste
| Nr | Folge | Datei | Thema / Norm |
|---|---|---|---|
| 074 | 5 | ep05-panzer.mp4 | Altglas, § 32 StVZO Breite 2,55 m, Blauglas → Grünglas |
| 075 | 6 | ep06-weihnachtsbaum.mp4 | Weihnachtsbaum, § 22 Abs. 4 StVO Ladung/Überstand, rote Fahne |
| 076 | 7 | ep07-winterreifen.mp4 | Brötchen holen im Schnee, § 2 Abs. 3a StVO Winterreifenpflicht, Alpine-Symbol, 60 € + 1 Punkt; Edding-Schneeflocken auf Ketten, Heinz-Dieter wird Schneemann |
