# AUFBAUANLEITUNG – Runbook für automatische Folgen

Account: TikTok **@aufbauanleitung.teil1** (Metricool blogId **8946619**), Instagram **@aufbauanleitung.teil1** (Windsor account **17841463760232959**).
Posting (Luis, 16.12.): **2 Folgen pro Tag**, Slots **10:00** und **18:00** (beste Zeiten laut Metricool, Luis 16.12. 13:03) (Europe/Berlin). Jeder Lauf macht GENAU EINE Folge (= nächster „Teil“).

## 🔥 LUIS 16.12. 13:39 – HAT VORRANG: VIEL VERRÜCKTER!
„Es muss verrückter werden, es muss richtig abgehen, da will ich was sehen. Das war zu stumpf.“ Teil 1 fand er besser als die erste Version von Teil 2.
- **In der ERSTEN SEKUNDE muss schon etwas passieren** (Schrank vibriert/brennt/hebt ab, Warnschild „NICHT LOSLASSEN“, Explosion). Kein ruhiger Einstieg.
- Jede Folge eskaliert bis ins völlig Absurde: Weltall, Außerirdische, die Erde zerfällt, Zeitreise, Dinosaurier, Schrank wird Präsident … Klein anfangen (ein Anleitungsschritt), riesig enden.
- Pro Schritt ein großes Bild-Ereignis (Explosion, Flug, Verwandlung) mit Shake + Effekt-Sound. Nicht nur Figuren, die rumstehen.
- Vorlage für das Tempo: `teil02/` (v2, Weltall-Folge).

## Konzept
2D im Stil einer echten Möbel-Anleitung (Strichmännchen ohne Gesicht, Seiten mit großen Schrittnummern, Symbole statt Mimik). Helmut liest die Anleitung sachlich vor, die Schritte werden immer absurder. Fortlaufend: Kleiderschrank **VERZWEIFELBORG**, 3.000 Schritte, Aufbauzeit laut Anleitung „20 Minuten“.
- Länge **25–33 s**: Hook („Teil N. Schritt X: …“), 3–4 Schritte mit je einer absurden Wendung, Schluss „Noch <Zahl> Schritte. Bis morgen.“
- Running Gags (weiterführen): **Jürgen** (wohnte im Karton, ist mit einer Kommode ausgezogen), **Schraube F** (fehlt immer, klebt am Rücken), der Bart des Monteurs wächst, Aufbauzeit-Leiste („GEPLANT: 20 MIN · BISHER: …“), Schritt-Zähler „SCHRITT n/3.000“.
- Kommentar-Pill gegen Ende (Frage an Zuschauer), am Ende „🔧 TEIL N+1 MORGEN“.
- Kein echtes Möbelhaus nennen, keine echten Produktnamen/Logos.

## Ideen für die nächsten Teile
- Schritt: „Legen Sie die Teile nach Größe sortiert aus.“ – Teile reichen bis zum Nachbarn / bis zum Horizont
- „Ziehen Sie die Schutzfolie ab.“ – unter der Folie ist noch eine Folie … 400 Folien, darunter ein kleinerer Schrank
- „Fragen Sie einen Freund um Hilfe.“ – der Freund ist auch nur eine Anleitung
- „Drehen Sie den Schrank um 180°.“ – das Haus dreht sich mit
- Jürgen kommt mit der Kommode zu Besuch, sie haben ein Nachttischchen bekommen
- Bonus-Teil „Inbusschlüssel“ hat eine eigene Anleitung mit 800 Schritten
- Schritt: „Lesen Sie die Anleitung.“ – die Anleitung ist auf Schwedisch rückwärts / als Tanz
- Hotline-Schritt: Warteschleife bis Teil 40
- Schraube F taucht auf – im Kühlschrank, in einer Zeitkapsel, auf dem Mond

## Technik (Vorlage: `teil02/`)
0. Setup wie `pipeline/RUNBOOK.md` Schritt 0.
1. `EP=/home/claude/abNN`; `mkdir -p $EP/web`; `cp pipeline/aufbau/teilNN-1/index.html $EP/web/`, im `.top`-Block „TEIL N“ eintragen.
2. `script.py` (LINES = (szene, Sprechtext mit ausgeschriebenen Zahlen, Untertitel mit Ziffern)).
3. Stimme: `creative_generate_speech`, `eleven_v3`, voice_id `JiW03c2Gt43XNUQAumRP`, **generations_count 1, nie wiederholen**. preview_url → `$EP/el.mp3`.
4. `tools/voice_prep.sh`, `transcribe.py`, `timing.py`.
5. `ep.js` aus `teil02/ep.js` (Hilfsfunktionen man(), wardrobe(), page(), screw(), plank(), allen(), house(), kommode(), heart() wiederverwenden; neue Requisiten im gleichen Strich-Stil). `tools/build_series.sh $EP 2d`.
6. EINE Testbild-Runde, dann `render.py`.
7. Ton: `tools/mixlite.py $EP "pop:…;boom:…;wah:…;splash:…"`, `tools/finish.sh $EP "/home/claude/out/Aufbauanleitung Teil N.mp4"`.
8. Video als `aufbauNN.mp4` ins Repo-Root, Quellen nach `pipeline/aufbau/teilNN/`, Folgenliste ergänzen, commit, pull --rebase, push, raw-URL prüfen.
9. Posten: TikTok Metricool (blogId 8946619, title Pflicht, **isAigc true**); Instagram Windsor (account 17841463760232959, **is_ai_generated true**, share_to_feed true; Slot < 10 Min → warten, sonst sofort).
   Beschreibung: „Teil N: <absurdester Schritt in einem Satz> 🔩 <Frage> 👇“ + max. 5 Hashtags: `#aufbauanleitung #möbel #diy #fail #comedy`.
10. Luis per SendUserMessage + SendUserFile informieren.

## Folgenliste
- Teil 1 – aufbau01.mp4 – geplant 16.12.2026 16:00 (Jürgen im Karton, Schraube F ist ein Gefühl, 4.200 Teile, Bart 2039, Schrank 12 cm)
- Teil 2 – aufbau02b.mp4 – geplant 16.12.2026 18:00 (Schrank loslassen → fliegt als Rakete ins Weltall, Jürgen wohnt mit Außerirdischen darin, Schrank wackelt → Erde wackelt → Erde zerfällt in 4.200 Teile, Schraube F fehlt). Die alte, zu stumpfe Version (aufbau02.mp4) wurde verworfen.
- Teil 3 – aufbau03.mp4 – geplant 17.12.2026 10:00 (Schritte 11–13: Erde aus 4.200 Teilen wieder zusammengebaut → jetzt eckig mit zwei Türen, „Platz für 8 Mrd. Jacken“; Schutzfolie ab → darunter eingeschweißte Dinosaurier, MHD 66 Mio. J. v. Chr.; Hilfe holen → Jürgen kommt auf der Kommode geflogen, Kind = Nachttisch; noch 2.987 Schritte; Schraube F fehlt weiter). Stimme 35 s → Video 36 s (leicht über Ziel).
- Teil 4 – aufbau04.mp4 – geplant 17.12.2026 18:00 (Schritte 14–16: Schrank um 180° drehen → das Universum dreht sich mit, oben ist unten; nächste Schutzfolie → 400 Folien, darunter ein kleinerer Schrank mit 3.000.000 Schritten; Hotline → Wartezeit 43 Jahre, Anrufer Nr. 4 Mrd., Dinos singen die Warteschleife; noch 2.984 Schritte; Schraube F fehlt weiter; Kommentarfrage: Welches Lied singen die Dinos?). Stimme 33 s → Video 34 s.
- Teil 5 – aufbau05.mp4 – geplant 18.12.2026 10:00 (Schritte 17–19: Schrauben festziehen → Schrank bohrt sich durch die Erde bis nach Australien (Känguru); Inbusschlüssel hat eigene Anleitung mit 800 Schritten (Bart wächst); Schraube F suchen → steckt im Mond, Jürgen fliegt mit Kommode + Nachttisch hin, zieht sie raus, Mond fliegt pfeifend weg; es ist Schraube G; noch 2.981 Schritte; Kommentarfrage: Wo ist Schraube F wirklich?). Stimme 36 s → per atempo 1.1 auf 33 s gekürzt.
- Teil 6 – aufbau06.mp4 – geplant 18.12.2026 18:00 (Schritte 20–22: Teile nach Größe sortiert auslegen → Karton explodiert, Teile reichen einmal um die (eckige) Erde, 40.075 km, das letzte trifft ihn am Kopf; Anleitung lesen → die Anleitung ist ein Tanz (Cha-Cha-Cha, Diskokugel), die Dinos tanzen mit; Freund rufen → Jürgen kommt mit Kommode + Nachttisch und bringt Schraube F, 212 m, so groß wie ein Hochhaus; sie passt nicht (Bohrloch 4 mm), Schrank wird zerquetscht; noch 2.978 Schritte; Kommentarfrage: Wofür ist Schraube F?). Stimme 41 s → Pausen gekürzt + atempo 1.1 auf 32 s, Video 33 s.
- Teil 7 – aufbau07.mp4 – geplant 19.12.2026 10:00 (Schritte 23–25: Tür einhängen → Tür kracht in Sekunde 1 vom Himmel, dahinter ein Zeitportal ins Jahr 1347, ein Ritter baut denselben Schrank und hat Schraube F; Schrauben festziehen → Schrank dreht sich mit, wird Hubschrauber und fliegt in den Urlaub (Sonnenbrille, Koffer, Palme); sind alle Teile da? → nichts da, Weihnachtsmann im Schlitten, gezogen von Jürgen auf der Kommode, liefert Paket: darin noch ein Schrank (VERZWEIFELBORG 2, 6.000 Schritte); noch 2.975 Schritte; Aufbauzeit 66 Mio. J. + 724 J.; Kommentarfrage: Wohin fliegt der Schrank?). Stimme 31,6 s unbearbeitet → Video 32,5 s. Gepostet: TikTok via Metricool 10:00 (geplant), Instagram via Windsor sofort (19.12. ca. 08:52).
- Teil 8 – aufbau08.mp4 – geplant 19.12.2026 18:00 (Schritte 26–28: Schraube F im Jahr 1347 holen → Portal saugt ihn ein, Ritter will einen Drachen, ein Dino geht auch (Tauschkurs 1 Dino = 1 Schraube); zurück im Jetzt ist Schraube F verrostet (679 Jahre) und zerbröselt; Schrank hinlegen → fällt um, Domino: jedes Haus bis Australien (Känguru, 4.812.900 Häuser); Freund fragen → Jürgen fliegt auf der Kommode ein und bringt einen Weihnachtsbaum zum Selbstaufbauen (TANNE, 12.000 Schritte), Karton explodiert in Nadeln; Ende: 1/12.000 Tannen-Teil steht; noch 2.972 Schritte; Aufbauzeit 66 Mio. J. + 1.403 J.; Kommentarfrage: Wann steht die Tanne?). Stimme 39,8 s → Pausen gekürzt + atempo 1.1 auf 31,8 s, Video 32,8 s. Gepostet: TikTok via Metricool 18:00 (geplant), Instagram via Windsor sofort (19.12. ca. 16:43).
- Teil 9 – aufbau09.mp4 – geplant 20.12.2026 10:00 (Schritte 29–31: Dübel A einklopfen → BOOONG, die (eckige) Erde klingt wie eine Glocke (4 Mio. Dezibel), Weihnachtsmann stürzt mit Schlitten ab (Rentiere 0/9); Leim trocknen lassen, 80 Jahre (2026 → 2106, „schnelltrocknend“), Bart reicht bis Italien (1.140 km, Pizza); Schraube F liegt im Kühlschrank → darin wohnt Jürgen mit Kommode, Nachttisch und einem Pinguin (−18 °C); Schraube F ist sein Christbaumstern; noch 2.969 Schritte; Aufbauzeit 66 Mio. + 1.483 J.; Kommentarfrage: Was ist im Kühlschrank?). Stimme 35,1 s → Pausen gekürzt + atempo 1.06 auf 30,8 s, Video 31,8 s. Gepostet: TikTok via Metricool 10:00 (geplant), Instagram via Windsor sofort (20.12. ca. 08:52).
- Teil 10 – aufbau10.mp4 – geplant 20.12.2026 18:00 (Schritte 32–34: Schraube F eindrehen → *KLICK*, Schrank FERTIG, Schleife + Feuerwerk; der Pinguin niest → HATSCHI, Schrank zerfällt wieder in 4.200 Teile; prüfen ob alles gerade steht → Libellenblase fliegt weg, die Erdachse ist 23,4° schief, er dreht die Erde gerade → in Australien schneit es (Känguru mit Schal); Karton klein falten → 42× gefaltet reicht bis zum Mond (0,1 mm × 2⁴² = 439.805 km), BONK; noch 2.966 Schritte; Aufbauzeit 66 Mio. + 1.483 J.; Kommentarfrage: Wie oft kannst DU falten?). Stimme 35,3 s → Anfang 0,25 s gekürzt + atempo 1.1 auf 31,9 s, Video 32,8 s. Gepostet: TikTok via Metricool 18:00 (geplant), Instagram via Windsor sofort (20.12. ca. 16:43).
- Teil 11 – aufbau11.mp4 – geplant 21.12.2026 10:00 (Schritte 35–37: Späne aufsaugen → Staubsauger auf Stufe 9 von 3 saugt Pinguin, Jürgen, Dino, Haus, Mond und das Universum ein, Rülps; Beutel wechseln („Universum, 1 Stück“) → Beutel platzt, Urknall, Universum 2.0 aus Schrank-Planeten, der Pinguin wird Präsident (104 %); Schrank an die Wand schrauben → Wand fällt um, dahinter baut ein Riese mit Helm und Warnweste das Universum auf (Schritt 2 von 900 Trillionen), ihm fehlt Schraube F – sie klebt am Rücken des Monteurs; noch 2.963 Schritte; Aufbauzeit jetzt 13,8 Mrd. Jahre; Kommentarfrage: Gibt er sie zurück?). Bart ab jetzt grau. Stimme 39,4 s → Pausen gekürzt + atempo 1.1 auf 31,2 s, Video 32,2 s. Gepostet: TikTok via Metricool 10:00 (geplant), Instagram via Windsor sofort (21.12. ca. 08:48).
- Teil 12 – aufbau12.mp4 – geplant 21.12.2026 18:00 (Schritte 38–40: Schraube F zurückgeben → der Riese hat den Monteur am Kragen, PLOPP, dreht sie ins Universum: fest (KLICK), zu fest (KNIRSCH) → das Universum reißt entzwei, Pflaster drauf, „Garantie: erloschen“; in den Schrank schauen → darin steht ein Mann und schaut in einen Schrank (Endlos-Zoom, alle winken, einer ist ein Pinguin); Umtausch nur mit Kassenbon → Bon 4,5 Mrd. km lang (bis Neptun), der Riese gibt das Universum im Karton zurück („leicht gerissen“), an der Kasse sitzt Jürgen (Kommode = Kasse), Gutschein 5 € „gültig bis: gestern“; Ende: kein Universum mehr, nur Scheinwerfer + Schwarz, Schraube F klebt schon wieder am Rücken; noch 2.960 Schritte; Aufbauzeit jetzt „UMGETAUSCHT“; Kommentarfrage: Was kaufst DU für 5 €?). Stimme 39,3 s → Pausen gekürzt + atempo 1.1 auf 30,9 s, Video 31,9 s. Gepostet: TikTok via Metricool 18:00 (geplant), Instagram via Windsor sofort (21.12. ca. 16:42).

## Instagram-Planung
Ist Instagram in der Metricool-Marke verbunden (getBrandSettings → networksData enthält instagram), Instagram über Metricool zur Slot-Zeit mitplanen (providers tiktok + instagram, instagramData {type: "REEL", isAiGenerated: true, showReelOnFeed: true}). Sonst Windsor wie oben.
