# Loop-Formate (ab 23.12.2026) – alle 3 Accounts

Luis 22.12.: Humor/Story-Formate liefen nicht (3–10 s Watchtime). Neu: Formate, die man bis zum Ende schauen MUSS (Ausgang offen / Mitraten), ohne Stimme, nur synthetisierte Sounds. Keine echten Personen, Marken, Logos, Vereinswappen.

| Account (alt → neu) | Metricool TikTok blogId | Windsor Instagram account | Format | Skript |
|---|---|---|---|---|
| @derzugdernieankommt → „Welches Land gewinnt?“ | 8662907 | 17841453819109194 | Länderkugeln im rotierenden Ring mit Lücke, letzte Kugel gewinnt | `battle.py` + `sfx.py` |
| @derwischmann → „Sprengt der Ball den Ring?“ | 8751731 | 17841440573967700 | Ball wird bei jedem Aufprall größer, bis der Ring platzt | `grow.py` + `sfx_grow.py` |
| @aufbauanleitung.teil1 → „Nur 1 % schaffen alle 10“ | 8946619 | 17841463760232959 | 10 Fragen, je 3 s Countdown + Auflösung | `quiz.py` (macht sfx selbst) |

Posting: 2 Videos pro Tag und Account, 10:00 und 18:00 Europe/Berlin. Jeder automatische Lauf macht GENAU EIN Video pro Account (also 3 Videos pro Lauf).

## Ablauf eines Laufs
Voraussetzung: `pip install --break-system-packages cairocffi opencv-python-headless numpy` (falls fehlt), Font „Inter“ (`fc-list | grep Inter`; sonst `apt-get install -y fonts-inter`).
Nummer N = nächste Nummer laut Log unten (pro Format eigene Zählung).

1. **Land-Battle:** `python3 battle.py /tmp/land$N <SEED>` mit SEED = N*7+3. Optional Themen-Runde (alle 3–4 Folgen): dritter Parameter Komma-Liste aus den Ländern in `FLAGS` (z. B. nur EU-Nachbarn). Skript sucht selbst einen Seed mit 18–40 s Rennen.
   `python3 sfx.py /tmp/land$N/events.json /tmp/land$N/sfx.wav`
   Mux: `ffmpeg -i frames.mp4 -i sfx.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 160k -shortest land$N.mp4`
   Sieger steht in events.json → NIE in die Caption schreiben (Spoiler).
2. **Ring sprengen:** `python3 grow.py /tmp/ring$N <SEED>` (SEED = N*11+5), `python3 sfx_grow.py events.json sfx.wav`, Mux wie oben → `ring$N.mp4`. Anzahl Aufpralle NICHT in die Caption.
3. **Quiz:** 10 NEUE Fragen als JSON (Format siehe `quiz/q01.json`; `r` = Index der richtigen Antwort 0–2, richtige Position mischen!). Regeln: Allgemeinwissen, Schwierigkeit steigt, Frage max. ~60 Zeichen, Antworten kurz, **nur 100 % sichere Fakten** (im Zweifel weglassen), keine Politik/Religion/echten Personen/Marken, letzte Frage = Fangfrage. Keine Frage wiederholen (siehe `quiz_used.txt`, neue Fragen dort anhängen). `hue` jedes Mal anders (0–1). Speichern als `quiz/q$N.json`. `python3 quiz.py quiz/q$N.json /tmp/quiz$N`, Mux mit `/tmp/quiz$N/sfx.wav` → `quiz$N.mp4`.
4. Je 2 Testbilder pro Video ansehen (ffmpeg -ss … -frames:v 1), Länge prüfen (15–50 s).
5. Videos ins Repo-Root kopieren, committen, pushen (`git pull --rebase` dann `git -c push.negotiate=true push`). URL: `https://raw.githubusercontent.com/luismehenk84-lgtm/jimmy-videos/main/<datei>.mp4`
6. Posten:
   - TikTok über Metricool `createScheduledPost` (blogId siehe Tabelle, Zeit = Slot bzw. jetzt + 3 Min falls Slot vorbei, tiktokData.title Pflicht, **isAigc true**).
   - Instagram über Windsor `instagram_create_video_post` (account siehe Tabelle, **is_ai_generated true**, share_to_feed true) – postet sofort; Slot < 10 Min entfernt → warten, sonst sofort.
7. Log unten ergänzen, committen, pushen. Luis kurz per SendUserMessage informieren (welche 3 Videos, Zeiten).

## Captions (max. 5 Hashtags, nie #fyp)
- Land: „Welches Land gewinnt? 🌍 Tipp in die Kommentare, bevor du schaust 👇“ + `#länder #flaggen #simulation #satisfying #welcheslandgewinnt`
- Ring: „Nach wie vielen Aufprallen platzt der Ring? 💥 Tipp ab! 👇“ + `#satisfying #simulation #physik #oddlysatisfying #ball`
- Quiz: „Nur 1 % schaffen alle 10 🧠 Wie viele hattest du? 👇“ + `#quiz #allgemeinwissen #wissen #challenge #rätsel`
Titel (tiktokData.title): erste Satzhälfte der Caption.

## Log
- Land 01 – land01.mp4 (Pilot, Seed 7, Sieger Schweiz) – GEPOSTET 23.12.: TikTok Metricool 481953488 (10:00), IG 18136744621765118 (09:34)
- Ring 01 – ring01.mp4 (Pilot, Seed 1, 45 Aufpralle) – GEPOSTET 23.12.: TikTok Metricool 481953514 (10:00), IG 18014215643782759 (09:34)
- Quiz 01 – quiz01.mp4 (Pilot, quiz/q01.json) – GEPOSTET 23.12.: TikTok Metricool 481953531 (10:00), IG 18043164251890569 (09:34)
- Land 02 – land02.mp4 (Seed 17, Sieger Nigeria, 25 s) – GEPOSTET 23.12.: TikTok Metricool 482726140 (18:00), IG 18115508030290050 (17:35)
- Ring 02 – ring02.mp4 (Seed 27, 40 Aufpralle, 20 s) – GEPOSTET 23.12.: TikTok Metricool 482726178 (18:00), IG 17947936608381349 (17:35)
- Quiz 02 – quiz02.mp4 (quiz/q02.json, 44 s) – GEPOSTET 23.12.: TikTok Metricool 482726207 (18:00), IG 18205334416381604 (17:35)
- Land 03 – land03.mp4 (Seed 24, Sieger Bolivien, 25 s) – GEPOSTET 24.12.: TikTok Metricool 483851070 (10:00), IG 18003023907045023 (09:34)
- Ring 03 – ring03.mp4 (Seed 38, 41 Aufpralle, 25 s) – GEPOSTET 24.12.: TikTok Metricool 483851094 (10:00), IG 18101670419139068 (09:34)
- Quiz 03 – quiz03.mp4 (quiz/q03.json, 44 s) – GEPOSTET 24.12.: TikTok Metricool 483851139 (10:00), IG 18000728073060203 (09:34)
- Land 04 – land04.mp4 (Seed 31, Sieger Sierra Leone, 37 s) – GEPOSTET 24.12.: TikTok Metricool 484465025 (18:00), IG 18125008975762999 (17:35)
- Ring 04 – ring04.mp4 (Seed 49, 46 Aufpralle, 25 s) – GEPOSTET 24.12.: TikTok Metricool 484465053 (18:00), IG 18118075516887655 (17:35)
- Quiz 04 – quiz04.mp4 (quiz/q04.json, 44 s) – GEPOSTET 24.12.: TikTok Metricool 484465098 (18:00), IG 18056417258623916 (17:35)
- Land 05 – land05.mp4 (Seed 38, Sieger Luxemburg, 23 s) – GEPOSTET 25.12.: TikTok Metricool 485296443 (10:00), IG 18117708434221046 (09:36)
- Ring 05 – ring05.mp4 (Seed 60, 43 Aufpralle, 24 s) – GEPOSTET 25.12.: TikTok Metricool 485296461 (10:00), IG 18109380248648868 (09:36)
- Quiz 05 – quiz05.mp4 (quiz/q05.json, 44 s) – GEPOSTET 25.12.: TikTok Metricool 485296476 (10:00), IG 18016153070770904 (09:36)
- Land 06 – land06.mp4 (Seed 45, Sieger Bolivien, 42 s) – GEPOSTET 25.12.: TikTok Metricool 485720440 (18:00), IG 18051175559836687 (17:37)
- Ring 06 – ring06.mp4 (Seed 73 statt 71, da Seed 71 nur 13 s; 44 Aufpralle, 24 s) – GEPOSTET 25.12.: TikTok Metricool 485720455 (18:00), IG 17973076731247248 (17:37)
- Quiz 06 – quiz06.mp4 (quiz/q06.json, 44 s) – GEPOSTET 25.12.: TikTok Metricool 485720477 (18:00), IG 17918494002567414 (17:37)
- Land 07 – land07.mp4 (Seed 52 → Skript nahm 1052, Sieger Belgien, 36 s) – GEPOSTET 26.12.: TikTok Metricool 486493275 (10:00), IG 18114693163908902 (09:36)
- Ring 07 – ring07.mp4 (Seed 82, 45 Aufpralle, 18 s) – GEPOSTET 26.12.: TikTok Metricool 486493311 (10:00), IG 18092569937712545 (09:36)
- Quiz 07 – quiz07.mp4 (quiz/q07.json, 44 s) – GEPOSTET 26.12.: TikTok Metricool 486493335 (10:00), IG 18107596181531340 (09:36)
- Land 08 – land08.mp4 (Seed 59, Sieger Deutschland, 31 s) – GEPOSTET 26.12.: TikTok Metricool 486979668 (18:00), IG 18097436123224381 (17:37)
- Ring 08 – ring08.mp4 (Seed 93, 38 Aufpralle, 19 s) – GEPOSTET 26.12.: TikTok Metricool 486979688 (18:00), IG 18079421531760286 (17:37)
- Quiz 08 – quiz08.mp4 (quiz/q08.json, 44 s) – GEPOSTET 26.12.: TikTok Metricool 486979709 (18:00), IG 17900512464621455 (17:37)
- Land 09 – land09.mp4 (Seed 66, Sieger Spanien, 26 s) – GEPOSTET 27.12.: TikTok Metricool 487888348 (10:00), IG 17902502307614427 (09:37)
- Ring 09 – ring09.mp4 (Seed 104, 38 Aufpralle, 20 s) – GEPOSTET 27.12.: TikTok Metricool 487888371 (10:00), IG 18151106404591758 (09:37)
- Quiz 09 – quiz09.mp4 (quiz/q09.json, 44 s) – GEPOSTET 27.12.: TikTok Metricool 487888399 (10:00), IG 18107202335672142 (09:37)
- Land 10 – land10.mp4 (Seed 73, Sieger Irland, 26 s) – GEPOSTET 27.12.: TikTok Metricool 488429344 (18:00), IG 18205896895388305 (17:36)
- Ring 10 – ring10.mp4 (Seed 115, 39 Aufpralle, 19 s) – GEPOSTET 27.12.: TikTok Metricool 488429370 (18:00), IG 17988898508903605 (17:36)
- Quiz 10 – quiz10.mp4 (quiz/q10.json, 44 s) – GEPOSTET 27.12.: TikTok Metricool 488429389 (18:00), IG 18119721893215679 (17:36)
- Land 11 – land11.mp4 (Seed 80, Sieger Nigeria, 35 s) – GEPOSTET 28.12.: TikTok Metricool 489528612 (10:00), IG 18192096745424202 (09:35)
- Ring 11 – ring11.mp4 (Seed 126, 41 Aufpralle, 22 s) – GEPOSTET 28.12.: TikTok Metricool 489528648 (10:00), IG 17966939750999137 (09:35)
- Quiz 11 – quiz11.mp4 (quiz/q11.json, 44 s) – GEPOSTET 28.12.: TikTok Metricool 489528683 (10:00), IG 18124986791061267 (09:35)
- Land 12 – land12.mp4 (Seed 87, Sieger Bolivien, 37 s) – GEPOSTET 28.12.: TikTok Metricool 490340132 (18:00), IG 17881320120586131 (17:34)
- Ring 12 – ring12.mp4 (Seed 137, 46 Aufpralle, 23 s) – GEPOSTET 28.12.: TikTok Metricool 490340168 (18:00), IG 18109189796467297 (17:34)
- Quiz 12 – quiz12.mp4 (quiz/q12.json, 44 s) – GEPOSTET 28.12.: TikTok Metricool 490340208 (18:00), IG 17956546923053509 (17:34)
- Land 13 – land13.mp4 (Seed 94, Sieger Mali, 33 s) – GEPOSTET 29.12.: TikTok Metricool 491648310 (10:00), IG 18664303609011892 (09:39)
- Ring 13 – ring13.mp4 (Seed 148, 43 Aufpralle, 22 s) – GEPOSTET 29.12.: TikTok Metricool 491648324 (10:00), IG 18129957026017254 (09:39)
- Quiz 13 – quiz13.mp4 (quiz/q13.json, 44 s) – GEPOSTET 29.12.: TikTok Metricool 491648338 (10:00), IG 18233810638335536 (09:39)
- Land 14 – land14.mp4 (Seed 101, Sieger Polen, 29 s) – GEPOSTET 29.12.: TikTok Metricool 492426538 (18:00), IG 18239450365334010 (17:37)
- Ring 14 – ring14.mp4 (Seed 159, 43 Aufpralle, 25 s) – GEPOSTET 29.12.: TikTok Metricool 492426576 (18:00), IG 17895043914690871 (17:37)
- Quiz 14 – quiz14.mp4 (quiz/q14.json, 44 s) – GEPOSTET 29.12.: TikTok Metricool 492426610 (18:00), IG 17963977230267400 (17:37)
- Land 15 – land15.mp4 (Seed 108, Sieger Polen, 25 s) – GEPOSTET 30.12.: TikTok Metricool 493687619 (10:00), IG 17927257707490435 (09:36)
- Ring 15 – ring15.mp4 (Seed 171 statt 170, da Seed 170 nur 11 s; 39 Aufpralle, 21 s) – GEPOSTET 30.12.: TikTok Metricool 493687649 (10:00), IG 18134535955873002 (09:36)
- Quiz 15 – quiz15.mp4 (quiz/q15.json, 44 s) – GEPOSTET 30.12.: TikTok Metricool 493687690 (10:00), IG 18044165477848083 (09:36)
- Land 16 – land16.mp4 (Seed 115, Sieger Finnland, 32 s) – GEPOSTET 30.12.: TikTok Metricool 494468011 (18:00), IG 17962722435336992 (17:36)
- Ring 16 – ring16.mp4 (Seed 181, 41 Aufpralle, 21 s) – GEPOSTET 30.12.: TikTok Metricool 494468038 (18:00), IG 18107123852385682 (17:36)
- Quiz 16 – quiz16.mp4 (quiz/q16.json, 44 s) – GEPOSTET 30.12.: TikTok Metricool 494468088 (18:00), IG 17906720700679106 (17:36)
- Land 17 – land17.mp4 (Seed 122, Sieger Ukraine, 33 s) – GEPOSTET 31.12.: TikTok Metricool 495741988 (10:00), IG 18111249974457253 (09:36)
- Ring 17 – ring17.mp4 (Seed 192, 43 Aufpralle, 22 s) – GEPOSTET 31.12.: TikTok Metricool 495742015 (10:00), IG 17983402512070132 (09:36)
- Quiz 17 – quiz17.mp4 (quiz/q17.json, 44 s) – GEPOSTET 31.12.: TikTok Metricool 495742057 (10:00), IG 18083075840446489 (09:36)
- Land 18 – land18.mp4 (Seed 129, Sieger Indonesien, 29 s) – GEPOSTET 31.12.: TikTok Metricool 496447822 (18:00), IG 17963731500313221 (17:34)
- Ring 18 – ring18.mp4 (Seed 203, 46 Aufpralle, 23 s) – GEPOSTET 31.12.: TikTok Metricool 496447860 (18:00), IG 18111161531635395 (17:34)
- Quiz 18 – quiz18.mp4 (quiz/q18.json, 44 s) – GEPOSTET 31.12.: TikTok Metricool 496447886 (18:00), IG 17888109876534908 (17:34)
- Land 19 – land19.mp4 (Seed 136, Sieger Bulgarien, 27 s) – GEPOSTET 01.01.: TikTok Metricool 497415949 (10:00), IG 17985117989920702 (09:37)
- Ring 19 – ring19.mp4 (Seed 214, 42 Aufpralle, 22 s) – GEPOSTET 01.01.: TikTok Metricool 497415967 (10:00), IG 18123842000043936 (09:37)
- Quiz 19 – quiz19.mp4 (quiz/q19.json, 44 s) – GEPOSTET 01.01.: TikTok Metricool 497415982 (10:00), IG 18138203122690152 (09:37)
- Land 20 – land20.mp4 (Seed 143, Sieger Ukraine, 29 s) – GEPOSTET 01.01.: TikTok Metricool 497961838 (18:00), IG 18116023418293286 (17:38)
- Ring 20 – ring20.mp4 (Seed 225, 40 Aufpralle, 22 s) – GEPOSTET 01.01.: TikTok Metricool 497961896 (18:00), IG 17963358015317991 (17:38)
- Quiz 20 – quiz20.mp4 (quiz/q20.json, 44 s) – GEPOSTET 01.01.: TikTok Metricool 497961927 (18:00), IG 17974714554224831 (17:38)
- Land 21 – land21.mp4 (Seed 150, Sieger Irland, 33 s) – GEPOSTET 02.01.: TikTok Metricool 499090989 (10:00), IG 18069116621637040 (09:36)
- Ring 21 – ring21.mp4 (Seed 236, 40 Aufpralle, 23 s) – GEPOSTET 02.01.: TikTok Metricool 499091014 (10:00), IG 18105458234455538 (09:36)
- Quiz 21 – quiz21.mp4 (quiz/q21.json, 44 s) – GEPOSTET 02.01.: TikTok Metricool 499091045 (10:00), IG 18180268624414456 (09:36)
- Land 22 – land22.mp4 (Seed 157, Sieger Sierra Leone, 29 s) – GEPOSTET 02.01.: TikTok Metricool 499750876 (18:00), IG 17944066887418285 (17:37)
- Ring 22 – ring22.mp4 (Seed 247, 42 Aufpralle, 27 s) – GEPOSTET 02.01.: TikTok Metricool 499750917 (18:00), IG 17918525337668735 (17:37)
- Quiz 22 – quiz22.mp4 (quiz/q22.json, 44 s) – GEPOSTET 02.01.: TikTok Metricool 499750953 (18:00), IG 18143766025643400 (17:37)
→ Nächster Lauf: Land 23, Ring 23, Quiz 23 neu bauen. (Ring: wenn Video < 15 s, Seed +1,+2,… probieren.)
