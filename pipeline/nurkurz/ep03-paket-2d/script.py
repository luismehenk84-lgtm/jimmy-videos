LINES = [
 ("hook",  "Du willst nur kurz dein Paket beim Nachbarn holen. Was soll schon schiefgehen?", None),
 ("k1",    "Eins: Er öffnet im Bademantel. Erzählt von seiner Hüfte. Vierzig Minuten.", "1. Er öffnet im Bademantel. Erzählt von seiner Hüfte. 40 Minuten."),
 ("k2",    "Zwei: Sein Dackel beißt sich in deiner Unterhose fest.", "2. Sein Dackel beißt sich in deiner Unterhose fest."),
 ("k3",    "Drei: Paket weitergegeben. Fünfter Stock.", "3. Paket weitergegeben. 5. Stock."),
 ("k4",    "Vier: Der Aufzug bleibt stecken. Mit Dackel. Zwei Stunden.", "4. Der Aufzug bleibt stecken. Mit Dackel. 2 Stunden."),
 ("k5",    "Fünf: Oben will die Nachbarin deinen Ausweis. Siebzehn Unterschriften.", "5. Oben will die Nachbarin deinen Ausweis. 17 Unterschriften."),
 ("k6",    "Sechs: Das Paket wiegt zweiundsechzig Kilo. Dein Rücken knackt.", "6. Das Paket wiegt 62 Kilo. Dein Rücken knackt."),
 ("twist", "Und das Beste? Dein Paket lag die ganze Zeit auf deiner Fußmatte. Das ist Katzenstreu.", None),
 ("frage", "Ab welcher Nummer wärst du wieder ins Bett? Schreib's in die Kommentare.", None),
]
TTS = " ".join(l[1] for l in LINES)
