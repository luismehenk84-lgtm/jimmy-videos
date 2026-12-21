# DER ZUG, DER NIE ANKOMMT – Runbook für automatische Folgen

Account: TikTok **@derzugdernieankommt** (Metricool blogId **8662907**), Instagram **@derzugdernieankommt** (Windsor account **17841453819109194**).
Posting (Luis, 16.12.): **2 Folgen pro Tag**, Slots **10:00** und **18:00** (beste Zeiten laut Metricool, Luis 16.12. 13:03) (Europe/Berlin). Jeder automatische Lauf macht GENAU EINE Folge (= den nächsten „Tag“).

## Konzept
Fortlaufende Geschichte: Ein Fahrgast wartet auf Zug **404 Hamburg → München Hbf**. Jede Folge = nächster **Tag N**. Helmut spricht als Bahnsprecher „Durchsagen“, die immer absurder werden. 3D, **Vogelperspektive** (Modellbahn-Look, Luis' Lieblingsformat), ruhige Kamera.
- Länge **20–30 s**: Hook („Tag N. Zug 404 nach München. …“), 2–3 Durchsagen mit je einer absurden Eskalation, „Neue Ankunftszeit: …“, „Morgen: Tag N+1.“
- Kontinuität: Was in früheren Tagen passiert ist, bleibt (Kuh mit Anwalt, Fahrgast campt am Bahnsteig, 4-cm-Zug, er trägt den Zug zu Fuß …). Kurz daran anknüpfen, dann Neues.
- Statusleiste oben: „🚆 ZUG 404 · HAMBURG → MÜNCHEN · STATUS: …“, Tag-Kasten rechts. Kommentar-Pill gegen Ende (z. B. „Würdest DU ihn tragen? 👇“), am Ende „🚆 MORGEN: TAG N+1“.
- Kein echtes Bahnunternehmen nennen, keine Logos.

## Ideen für die nächsten Tage (frei kombinierbar, absurd steigern)
- Der Zug kommt – als Fax / in Einzelteilen per Post / als Hologramm
- Schienenersatzverkehr: ein Esel / ein Bobbycar / ein Wal
- Durchsage: „Der Zug wurde in Kanada gesichtet.“ – Fahrgast sieht ihn im Fernsehen
- Die Kuh (mit Anwalt) übernimmt die Bahn, wird Zugchefin
- Der Bahnsteig wird zum Wohngebiet, der Fahrgast bekommt eine Hausnummer
- Ankunftszeit: „wenn der Mond günstig steht“, „nach der WM 2042“
- Wagenreihung: Wagen 7 fährt voraus, der Rest folgt nächste Woche
- Weiche verstellt: Zug fährt in ein Wohnzimmer
Jeden Tag mindestens EIN Bild, das man screenshotten will.

## Technik (Vorlage: letzter `tagNN/`, das ist die aktuelle Welt)
0. Setup wie `pipeline/RUNBOOK.md` Schritt 0.
1. `EP=/home/claude/zugNN`; `mkdir -p $EP/web`; `cp pipeline/zug/tagNN-1/{world.js,ep_head.js,ep_tail.js,index.html}` als Start; `index.html` → `$EP/web/`, `.q` im Top-Block auf „Tag N: <Untertitel>“.
2. `script.py` (LINES = (szene, Sprechtext mit ausgeschriebenen Zahlen, Untertitel mit Ziffern oder None)).
3. Stimme: ElevenLabs `creative_generate_speech`, `eleven_v3`, voice_id `JiW03c2Gt43XNUQAumRP`, **generations_count 1, nie wiederholen**. preview_url → `$EP/el.mp3`.
4. `tools/voice_prep.sh $EP && python3 tools/transcribe.py $EP && python3 tools/timing.py $EP`; prüfen, dass jede Zeile `wt` hat.
5. `ep_head.js` (Konstanten/Wortzeiten) + `world.js` (Welt, Zug, Figuren – nur erweitern) + `ep_tail.js` (Frame/Overlay) → `cat ep_head.js world.js ep_tail.js > ep.js`; `tools/build_series.sh $EP 3d`.
6. EINE Testbild-Runde (`shoot.py`), Kamera so, dass der Gag im Bild ist und nichts (Anzeigetafel!) die Kamera verdeckt; dann `render.py`.
7. Ton: `python3 tools/mixlite.py $EP "ding:<Durchsage-Starts>;wah:…;pop:…"`; `tools/finish.sh $EP "/home/claude/out/Der Zug der nie ankommt Tag N.mp4"`.
8. Video als `zugNN.mp4` (zweistellig) ins Repo-Root, Quellen nach `pipeline/zug/tagNN/`, Folgenliste ergänzen, commit + `git pull --rebase` + `git -c push.negotiate=true push`; raw-URL prüfen (200).
9. Posten: TikTok Metricool (blogId 8662907, Slot-Zeit bzw. jetzt + 3 Min, title Pflicht, **isAigc true**); Instagram Windsor `instagram_create_video_post` (account 17841453819109194, **is_ai_generated true**, share_to_feed true; Slot < 10 Min entfernt → warten, sonst sofort).
   Beschreibung: „Tag N: <Hook in einem Satz> <Emoji> <Frage an die Zuschauer> 👇“ + max. 5 Hashtags: `#zug #bahn #verspätung #pendler #comedy` (einen davon durch ein Tagesthema ersetzen erlaubt).
10. Luis per SendUserMessage + SendUserFile informieren.

## Folgenliste
- Tag 1 – zug01.mp4 – geplant 16.12.2026 13:00 (Kuh mit Anwalt, rückwärts bis Dänemark, Keks-Auktion, Lokführer gründet Familie, März 2028)
- Tag 2 – zug02.mp4 – geplant 16.12.2026 19:30 (Zug ist 4 cm groß, Fahrgast trägt ihn zu Fuß, Ankunft Ostern)
- Tag 3 – zug03.mp4 – geplant 17.12.2026 10:00 (Fahrgast trägt den 4-cm-Zug bis Kassel, Bahnhof Kassel fährt auf Rädern ohne ihn ab – Kuh mit Anwalt fährt mit, Schienenersatzverkehr: ein Wal auf Flachwagen, Ankunft Pfingsten, Wal hält an jedem Teich und bläst Fontäne). 
- Tag 4 – zug04.mp4 – geplant 17.12.2026 18:00 (Fahrgast reitet auf dem Ersatzverkehr-Wal, Weichenstörung → Wal kracht durch die Wand ins Wohnzimmer einer Familie (Sofa, Opa im Sessel, alle schauen ungerührt weiter fern), Durchsage: der Zug in seinen Armen ist nur ein Modell 1:87, der echte Zug 404 wurde in Kanada gesichtet (live im TV, mit Elch), Ankunft: „wenn der Mond günstig steht“ (Mond mit SALE-Preisschild 2,99 €), Wal bläst Fontäne im Wohnzimmer). Wal steht jetzt im Wohnzimmer bei x=19.5.
- Tag 5 – zug05.mp4 – geplant 18.12.2026 10:00 (Fahrgast wohnt mit dem Wal im Wohnzimmer, der echte Zug wird aus Kanada gefaxt (412 Seiten, Papierzug läuft über den Boden), Papierstau → Papierknäuel fliegen, nur Wagen 7 kommt – als gefalteter Papier-Wagen im Wohnzimmer, Wagen 1–6 nächste Woche, Ankunft „nach der WM 2042“ (TV zeigt WM 2042, 0:0, Nachspielzeit 16 Jahre, Opa jubelt), Wal bläst Fontäne auf den Papier-Wagen → durchgeweicht, sackt zusammen). Papier-Wagen 7 (nass) steht jetzt bei x=27 im Wohnzimmer, Faxgerät in der NO-Ecke.
- Tag 6 – zug06.mp4 – geplant 18.12.2026 18:00 (Kuh mit Anwalt fällt vom Himmel ins Wohnzimmer und kauft die Bahn für 2,99 €, wird Zugchefin (blaue CHEF-Mütze), ihr Anwalt verklagt das Faxgerät (§-Schild fliegt rüber, Stempel VERKLAGT), Schienenersatzverkehr = rotes Bobbycar mit ERSATZVERKEHR-Schild, fährt draußen vor der kaputten Westwand nur im Kreis (Fahrgast mit 1:87-Modell drauf, schwindelig), TV: EILMELDUNG „KUH KAUFT BAHN“, Ankunft „30. Februar“ (Wandkalender über dem Fax)). Kuh steht jetzt im Wohnzimmer bei (HX+3.4, -1.9), Bobbycar kreist bei (HX-10.5, -4.5), Fahrgast sitzt auf dem Bobbycar. 
- Tag 7 – zug07.mp4 – TikTok geplant 19.12.2026 10:00, Instagram gepostet 08:49 (Kuh/Zugchefin entscheidet: der Zug kommt per Post – 404 Pakete regnen ins Wohnzimmer auf den nassen Papier-Wagen 7, eins geht auf: nur Räder + Schrauben, keine Aufbauanleitung; gelbe Benachrichtigungskarte über dem kreisenden Bobbycar „nicht angetroffen – liegt beim Nachbarn: WAL“, alle Pakete fliegen als Turm auf den Rücken des Wals, Wal bläst Fontäne, Ankunft Heiligabend, Wal trägt Nikolausmütze, Schild „PAKETSHOP WAL – nur DIENSTAGS“). Paketturm (40 Kisten) steht jetzt auf dem Wal, Wal hat Nikolausmütze, Räder/Schrauben liegen bei (HX+5, 0, 0.9). Vorlage jetzt `tag07/`
- Tag 8 – zug08.mp4 – TikTok geplant 19.12.2026 18:00, Instagram gepostet 16:46 (In Paket Nr. 404 war nur eine Fernbedienung – Opa drückt drauf, Zug 404 kommt als Hologramm (durchsichtig, cyan, rauscht durch Ostwand und Wal, Wal bläst Fontäne), Durchsage „Bitte nicht einsteigen“, Fahrgast springt vom Bobbycar trotzdem rein und fällt durch (Stempel DURCHGEFALLEN, liegt flach neben dem Gleis bei HX-12.4), Akku 1 % → Hologramm flackert aus, Ankunft „sobald jemand das Ladekabel findet“ – die Kuh hat es gegessen (Kabel hängt aus ihrem Maul, Stecker auf dem Boden)). Fahrgast liegt jetzt neben dem Gleis westlich des Wohnzimmers, Bobbycar kreist leer weiter, Opa hat die Fernbedienung, Kuh hat Kabel im Maul. Vorlage jetzt `tag08/`
- Tag 9 – zug09.mp4 – TikTok geplant 20.12.2026 10:00, Instagram gepostet 08:51 (Opa steckt die Kuh per Mehrfachsteckdose ein (Kabel aus ihrem Maul), Kuh leuchtet gelb, Akku-Schild KUH 1 % → 100 %, Kuh fährt als Zug ab – reißt den Stecker raus und bricht durch die OSTWAND des Wohnzimmers Richtung München, ohne Fahrgast; Fahrgast winkt am Boden; Schienenersatzverkehr = Esel mit gelber ERSATZVERKEHR-Decke, Fahrgast steigt auf, Esel STREIKT (Schild), Ankunft „wenn der Esel aufwacht – er schläft bis März“: Esel kippt schlafend um (Zzz), Schild „BITTE NICHT WECKEN – Weckzeit: März“, Fahrgast fällt runter). Kuh ist jetzt WEG (Richtung Osten auf dem Gleis), Ostwand hat ein Loch (Stubs bei z 3.4/-4.2), Esel liegt schlafend auf dem Gleis bei (HX-15.4, 0), Fahrgast liegt daneben bei (HX-15.5, -1.5), Opa steht bei der Steckdose (HX+5.2, 1.15). Vorlage jetzt `tag09/`
- Tag 10 – zug10.mp4 – TikTok geplant 20.12.2026 18:00, Instagram gepostet 16:41 (Fahrgast wohnt jetzt am Gleis neben dem schlafenden Esel: Briefkasten „FAHRGAST“, Hausnummer „Gleis 4 ½“, Fußmatte WILLKOMMEN unter ihm; TV-EILMELDUNG „KUH IN MÜNCHEN ANGEKOMMEN – Fahrgäste an Bord: 0“, Familie + Opa jubeln; Zug 404 kommt jetzt mit dem Weihnachtsmann: roter Schlitten (ohne Rentiere) schwebt über ihm, Weihnachtsmann zeigt DIE LISTE (artig: Kuh, Wal, Esel, Opa – unartig: FAHRGAST), wirft einen riesigen Kohlebrocken auf ihn (Stempel UNARTIG), Ankunft „Heiligabend. Nächstes Jahr.“ (Kalender DEZ 2027 – 24)). Kohlebrocken liegt jetzt auf dem Fahrgast bei (HX-15.5, 0.62, -1.5), Briefkasten + Hausnummer bei (HX-18.3, 2.6), Fußmatte unter ihm, Schlitten ist nach Osten weggeflogen. Vorlage jetzt `tag10/`
- Tag 11 – zug11.mp4 – TikTok geplant 21.12.2026 10:00, Instagram gepostet 08:51 (Fahrgast hat jetzt endlich Kohle (stemmt den Brocken hoch), Zug 404 kommt als schwarz-rote Dampflok, er muss selbst schaufeln, Kesseldruck 9.000 % → Lok glüht und startet als Rakete, Fahrgast hängt hinten dran; Nächster Halt: Mond – Lok steckt mit der Nase im Mond (Schild „MOND Gleis 1 · Endstation“, SALE 2,99 €), Ausstieg in Fahrtrichtung unten: er fällt aufs Gesicht; Ankunft „bei Vollmond“ – heute ist Neumond: Mond geht aus, Schild „NEUMOND heute geschlossen“, Fahrgast mit Taschenlampe). Fahrgast + Dampflok sind jetzt AUF DEM MOND (Gruppe `moonG` in `space`, Mond ist dunkel); Kohlebrocken ist weg (verheizt), Esel schläft weiter auf dem Gleis, Briefkasten/Fußmatte stehen noch, 1:87-Modell liegt neben der Fußmatte. Vorlage jetzt `tag11/`

## Instagram-Planung
Ist Instagram in der Metricool-Marke verbunden (getBrandSettings → networksData enthält instagram), Instagram über Metricool zur Slot-Zeit mitplanen (providers tiktok + instagram, instagramData {type: "REEL", isAiGenerated: true, showReelOnFeed: true}). Sonst Windsor wie oben.
