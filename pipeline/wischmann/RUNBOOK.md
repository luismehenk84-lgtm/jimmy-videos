# DIE WISCHMANN-DOKU – Runbook für automatische Folgen

Account: TikTok **@derwischmann** (Metricool blogId **8751731**), Instagram **@derwischmann** (Windsor account **17841440573967700**).
Posting (Luis, 16.12.): **2 Folgen pro Tag**, Slots **10:00** und **18:00** (beste Zeiten laut Metricool, Luis 16.12. 13:03) (Europe/Berlin). Jeder automatische Lauf macht GENAU EINE Folge für seinen Slot.

## Konzept (von Luis abgenommen, 16.12.)
Helmut erzählt todernst wie in einer Tier-Doku über eine nervige **„Art“ Mensch** aus dem Alltag. Die Situation eskaliert absurd. „Doch dann…“ → Stille → **Wischmann macht die Geste** (die Pointe) → direkt danach machen **alle anderen im Bild die Geste gleichzeitig** (Massen-Geste) → Schlusssatz „Der/Die X. … (trockener Nachsatz)“.
- Luis: „Der Joke muss drin sein“ – **der Fokus liegt auf der wiederkehrenden Geste.** Nicht als Zauber-Problemlöser (abgelehnt), sondern als Reaktion auf jemanden, der „nicht richtig tickt“.
- Luis: „Es soll so richtig crazy gehen“ – **jede Folge braucht EINE völlig unrealistische Eskalation** (Beispiele: Zähler rast von 40 auf 100.000 Autos, ein Kreuzfahrtschiff steht im Stau, eine Riesenschnecke auf der linken Spur, die Schnecke macht die Geste mit ihren Fühlern).
- Länge: **25–32 s** (Sprechtext ~45–55 Wörter + 5,6 s Pause für die Gesten).
- Ende: Pill „Welche Art kommt als Nächstes? 👇“.
- Art-Karte im ersten Drittel: Name, erfundener lateinischer Name, „LEBENSRAUM: … · …“.

## DIE GESTE – nie ändern (siehe GESTE.md)
Ton: **immer `pipeline/wischmann/geste_luis.wav`** (Luis' Originalstimme, 2,07 s). **KEIN Voice Changer** – Luis hat die KI-Version am 16.12. ausdrücklich abgelehnt.
Animation: `gestureOn(p, t, g0, withProps)` aus `doku01-mittelspur/ep.js` unverändert übernehmen: „Hey“ + Arm/Daumen zur Seite (0–0,85 s), dann **flache Hand vorm Gesicht rechts-links-rechts-links** während „pff pfff“ (0,85–2,15 s), dann Arm runter, Pokerface.
Wischmann: weißes Hemd, schwarze Weste, Brille, Schnauzer (`person({ shirt: '#f4f4f4', vest: '#222', pants: '#2a2a2a', glasses: true, stache: '#2a1d12', comb: '#1a1a1a', shoes: '#111' })`). Er steht IMMER irgendwo erhöht/daneben und schaut zu (Brücke, Balkon, Bahnsteig gegenüber …).

## Ideen-Pool (der Reihe nach, Erledigtes in der Folgenliste streichen)
1. ~~Der Laut-Telefonierer~~ ✅ (Folge 03)
2. ~~Der Einkaufswagen-Stehenlasser~~ ✅ (Folge 04) – Eskalation: Wagen-Herde wandert über den Parkplatz, ein Wagen landet auf dem Mond
3. ~~Der Kassen-Portemonnaie-Sucher~~ ✅ (Folge 05)
4. ~~Der Rolltreppen-Linksstehen-Bleiber~~ ✅ (Folge 06)
5. ~~Der Doppelparker~~ ✅ (Folge 07)
6. ~~Der Sprachnachrichten-Romanschreiber~~ ✅ (Folge 08)
7. ~~Der Bei-der-Landung-Aufsteher~~ ✅ (Folge 09)
8. ~~Der Sonntagmorgen-Rasenmäher~~ ✅ (Folge 10)
9. ~~Der Bürgersteig-Nebeneinanderläufer~~ ✅ (Folge 11)
10. ~~Der Fahrstuhl-Knopf-Dauerdrücker~~ ✅ (Folge 12)
11. ~~Der Kino-Raschler~~ ✅ (Folge 13)
12. Der Gruppenchat-Nachts-um-3-Schreiber – Eskalation: 4.000 Nachrichten, das Handy schmilzt
13. Der Blinker-Verweigerer (Kreisverkehr) – Eskalation: Kreisverkehr mit 60 Ausfahrten
14. Der Mittelspur-Schleicher ✅ (Folge 01) · 15. Der Drängler ✅ (Folge 02)
Neue Ideen: alltägliche nervige Typen, die JEDER kennt (Kommentar-Köder „Ich kenne genau so einen 😂“). Keine echten Personen, keine Gruppen/Herkunft/Alter als Witz.

## Technik (Vorlagen: `doku01-mittelspur/` und `doku02-draengler/`)
0. Setup wie `pipeline/RUNBOOK.md` Schritt 0 (Repo klonen, `cd pipeline/web && npm install`, Chrome/playwright/faster_whisper/scipy prüfen).
1. `EP=/home/claude/wmNN`, `mkdir -p $EP/web`; `cp pipeline/wischmann/doku02-draengler/index.html $EP/web/` und im `.top`-Block „FOLGE NN“ + Artname eintragen.
2. `$EP/script.py` (LINES = (szene, Untertitel, None)); Untertitel mit Ziffern („20 Zentimeter“, „100.000“).
3. Stimme: ElevenLabs `creative_generate_speech`, model `eleven_v3`, voice_id `JiW03c2Gt43XNUQAumRP` (Helmut), **generations_count 1, NIE wiederholen**, Prompt beginnt mit `[ruhig, ehrfürchtig, wie ein Naturfilm-Erzähler]`, vor „Doch dann…“ `[flüsternd]`. Zahlen ausschreiben. Mit `creative_get_generations` die preview_url holen, `curl -o $EP/el_raw.mp3`.
4. **Pause für die Gesten einfügen:** `tools/voice_prep.sh` auf el_raw (cp el_raw.mp3 el.mp3), Stille nach „Doch dann“ per RMS-Liste finden (siehe Verlauf: Schnitt mitten in die Stille), dann mit ffmpeg `atrim/anullsrc/concat` **5,6 s Stille einfügen** (Stimme NIE schneiden/beschleunigen). Danach `voice_prep.sh`, `transcribe.py`, `timing.py` neu.
   GW (Wischmann-Geste) = Schnittpunkt + 0,35 s; GC (Massen-Geste) = GW + 2,35 s; Stimme setzt bei Schnitt + 5,6 s wieder ein.
5. `$EP/ep.js` aus der Vorlage bauen (Autobahn-Welt, makeCar, gestureOn, Wischmann-Block wiederverwenden; neue Sets einfach halten). `tools/build_series.sh $EP 3d`.
6. EINE Testbild-Runde (`shoot.py`, ~8 Frames, Kontaktabzug ansehen: ist jede Pointe im Bild? Verdeckt nichts die Gesichter?), Korrekturen, dann voll rendern (`render.py`).
7. Ton: `mix.py` aus `doku02-draengler/` anpassen (GW/GC-Zeiten, Pad-Hüllkurve, Effekte), `geste_luis.wav` bei GW (0,6) und 7-fach verstimmt bei GC (0,26). Dann `tools/finish.sh $EP "/home/claude/out/Wischmann Doku NN <Art>.mp4"`.
8. Video als `wm-dokuNN.mp4` ins Repo-Root, Quellen nach `pipeline/wischmann/dokuNN-<slug>/`, Folgenliste unten ergänzen, commit (Attributionszeilen der Sitzung), `git pull --rebase`, `git -c push.negotiate=true push`. Prüfen: `curl -sI https://raw.githubusercontent.com/luismehenk84-lgtm/jimmy-videos/main/wm-dokuNN.mp4` → 200.
9. Posten: TikTok über Metricool `createScheduledPost` (blogId 8751731, Slot-Zeit; falls vorbei: jetzt + 3 Min; tiktokData.title Pflicht, **isAigc true**). Instagram über Windsor `instagram_create_video_post` (account 17841440573967700, **is_ai_generated true**, share_to_feed true) – wenn der Slot weniger als 10 Min entfernt ist, bis zur Slot-Zeit warten, sonst sofort posten.
   Beschreibung: „Die Wischmann-Doku, Folge NN: der/die gemeine <Art>. <kurzer Witz + Emoji> Welche Art kommt als Nächstes? 👇“ + max. 5 Hashtags: `#wischmann` + 3 themenbezogene + `#comedy` (kein #fyp).
10. Luis per SendUserMessage + SendUserFile: Titel, Video, wann/wo gepostet. Bei Fehler: ein Satz, was fehlte und was trotzdem gepostet wurde.

## Folgenliste
- 01 Der Mittelspur-Schleicher – wm-doku01.mp4 – geplant 16.12.2026 18:00
- 02 Der Drängler – wm-doku02.mp4 – geplant 16.12.2026 22:00
- 03 Der Laut-Telefonierer – wm-doku03.mp4 – TikTok geplant 17.12.2026 10:00, Instagram 17.12. ~09:15 (Zug, Orchester steigt zu, Wischmann auf dem Bahnsteig; 37 s – Stimme ohne Gesten-Pause schon 30,6 s)
- 04 Der Einkaufswagen-Stehenlasser – wm-doku04.mp4 – TikTok geplant 17.12.2026 18:00, Instagram 17.12. via Windsor (Supermarkt-Parkplatz, 400 Wagen wandern nach Süden, einer landet auf dem Mond, Wischmann auf der Laderampe, Schluss: er holt seinen Euro auf dem Mond ab; 30,8 s – ~36 Wörter passen gut)
- 05 Der Kassen-Portemonnaie-Sucher – wm-doku05.mp4 – TikTok geplant 18.12.2026 10:00 (Metricool), Instagram 18.12. via Windsor (Supermarkt-Kasse 1, 12,40 €, Jacke/Hose/Socke → Fahrkarte von 1998, Schlange 80.000 Leute bis zur Landesgrenze, Milch reift zu Käse, Wischmann auf der geschlossenen Kasse 2, Kassiererin + Schlange machen die Geste, Schluss: zahlt mit dem Handy, das er die ganze Zeit in der Hand hatte; 32,1 s – 41 Wörter sind die Obergrenze)
- 06 Der Rolltreppen-Linksstehen-Bleiber – wm-doku06.mp4 – TikTok geplant 18.12.2026 18:00 (Metricool), Instagram 18.12. ~16:58 via Windsor (Einkaufszentrum, steht links mit 2 Koffern quer, 300 Leute Schlange, Rolltreppe wird 4 km lang durch die Wolken, Zelte auf den Stufen, Wischmann im Obergeschoss, Schlange macht die Geste, Schluss: oben angekommen bleibt er einfach stehen, alle stapeln sich; 30,7 s – 39 Wörter, Stimme 24,2 s + 5,6 s Pause)
- 07 Der Doppelparker – wm-doku07.mp4 – TikTok geplant 19.12.2026 10:00 (Metricool), Instagram 19.12. ~09:00 via Windsor (Supermarkt-Parkplatz, gelbes Auto quer über 2 → 4 Parkplätze, wächst zum 120-m-Auto über Hubschrauberlandeplatz (Hubschrauber kreist) und Fußballfeld (Ball hüpft aufs Dach), Wischmann auf dem Parkscheinautomaten-Häuschen, Fußballer machen die Geste, Schluss: quetscht sich raus und beschwert sich über zu enge Parkplätze; 28,6 s – 38 Wörter, Stimme 22,0 s + 5,6 s Pause)
- 08 Der Sprachnachrichten-Romanschreiber – wm-doku08.mp4 – TikTok geplant 19.12.2026 18:00 (Metricool), Instagram 19.12. via Windsor (Bushaltestelle, Aufnahme-Zähler 0:06 → 504 Std., Zeitraffer 3 Wochen mit Schnee + Bart bis zum Boden bei allen Wartenden, grüne Sprachwelle wächst die ganze Straße entlang, Plakat Hörbuch-Charts #1, Wischmann auf dem Kiosk gegenüber, Wartende machen die Geste, Schluss: drückt Senden und fragt per Sprachnachricht, ob sie ankam; 27,1 s – 40 Wörter, Stimme 20,5 s + 5,6 s Pause)
- 09 Der Bei-der-Landung-Aufsteher – wm-doku09.mp4 – TikTok geplant 20.12.2026 10:00 (Metricool), Instagram 20.12. via Windsor (Flugzeug „DOKU AIR“ als Kabinen-Querschnitt, steht beim Start mit Nackenkissen/Rucksack/Hand am Gepäckfach, Kabine kippt beim Steigflug, er steht in 10.000 m auf dem Flügel (Restflugzeit 3 Std. 40 Min.), Wischmann auf der Besucherterrasse von Terminal 1, Passagiere + Flugbegleiterin machen die Geste, Schluss: als Erster am Gepäckband, wartet 40 Min., sein pinker PRIORITY-Koffer kommt als letzter; 28,1 s – 46 Wörter, Stimme 21,5 s + 5,6 s Pause, Schnitt bei 15,0 s)

- 10 Der Sonntagmorgen-Rasenmäher – wm-doku10.mp4 – TikTok geplant 20.12.2026 18:00 (Metricool), Instagram 20.12. 16:51 via Windsor (Vorstadtstraße im Morgenrot, Mann im Schlafanzug mit Zipfelmütze, Rasen 3 mm, 98 dB, mäht den Asphalt von der Straße, Stadtpark 40 ha in Streifen mit 900 km/h, 4 Kühe stehen auf und applaudieren, Wischmann auf dem Balkon gegenüber, Kühe (mit dem Huf) + Nachbarn im Schlafanzug machen die Geste, Schluss: Montag 12:00 schläft er neben dem Mäher im Vorgarten; 29,3 s – 37 Wörter, Stimme 22,7 s + 5,6 s Pause, Schnitt bei 17,5 s)
- 11 Der Bürgersteig-Nebeneinanderläufer – wm-doku11.mp4 – TikTok geplant 21.12.2026 10:00 (Metricool), Instagram 21.12. via Windsor (4 Freunde mit Kaffee auf ganzer Gehwegbreite, Paketbote landet in der Hecke, 8 weitere auf der Straße, 400er-Menschenkette läuft über die Hausdächer und die Alpen, letzter Mann mit Pizza in Italien, Wischmann auf der Litfaßsäule, Fußgänger + Hund machen die Geste, Schluss: Paketbote fliegt wieder in die Hecke, „Passen Sie doch auf!“; 30,0 s – 35 Wörter, Stimme 23,4 s + 5,6 s Pause, Schnitt bei 17,2 s; Tipp: Whisper schreibt Zahlen aus → in elwords.json durch Ziffern ersetzen, dann timing.py neu)
- 12 Der Fahrstuhl-Knopf-Dauerdrücker – wm-doku12.mp4 – TikTok geplant 21.12.2026 18:00 (Metricool), Instagram 21.12. via Windsor (Hausflur, drückt 400×, Knopf glüht, Fahrstuhl mit Gesicht ist beleidigt, fliegt durchs Dach zum 9.000. Stock im All, Außerirdischer mit Aktentasche steigt ein, Wischmann auf einem Satelliten, Fahrgäste + Außerirdischer machen die Geste, Schluss: Treppe mit 12 Stufen direkt daneben; 33,5 s – 38 Wörter, Stimme 27,5 s wegen langer Sprechpausen + nur 5,0 s Gesten-Pause (reicht), Schnitt bei 21,65 s; Tipp: weniger Ein-Wort-Sätze und [pause]-Tags, dann bleibt es unter 32 s)
- 13 Der Kino-Raschler – wm-doku13.mp4 – TikTok geplant 22.12.2026 10:00 (Metricool), Instagram 22.12. via Windsor (Kinosaal 3, Film „Liebe am Meer“ als 3D-Bühne hinter der Leinwand, Chips XXL ganz langsam geöffnet, dB-Zähler 12 → 140, Popcorn fliegt, Film friert grau ein mit Pause-Symbol, Schauspieler steigt aus der Leinwand und stellt sich mit verschränkten Armen neben ihn, Wischmann im Vorführraum-Fenster, Publikum + Schauspieler + Schauspielerin (im Film) machen die Geste, Schluss: packt ein Bonbon aus; 27,5 s – 36 Wörter, Stimme 21,0 s + 5,6 s Pause, Schnitt bei 16,95 s; Whisper hörte „Bomben“ statt „Bonbon“ → in elwords.json korrigiert)
- 14 Der Gruppenchat-Schreiber – NICHT gepostet (22.12. 18:00-Lauf): ElevenLabs-Generierung hing >60 Min. auf „pending“ (flow YXc72xGuZ3qam5p7grY5, generation DmWUhKJtBqufnxLn0xWN), keine Stimme → kein Video. Szene/Mix/Skript fertig vorbereitet in `doku14-gruppenchat/` (Mietshaus-Querschnitt nachts, 4.000 Nachrichten, alle Betten hüpfen, Mond mit Schlafmütze wacht auf, Handy schmilzt, Wischmann auf der Garage gegenüber, Nachbarn machen die Geste, Schluss: „Seid ihr noch wach?“; ep.js liest GW aus `timing.json` → nach timing.py `gw` = Schnitt + 0,35 eintragen). Testbilder geprüft. Nächster Lauf: diese Folge mit neuer Stimme fertigstellen.

## Instagram-Planung
Ist Instagram in der Metricool-Marke verbunden (getBrandSettings → networksData enthält instagram), Instagram über Metricool zur Slot-Zeit mitplanen (providers tiktok + instagram, instagramData {type: "REEL", isAiGenerated: true, showReelOnFeed: true}). Sonst Windsor wie oben.
