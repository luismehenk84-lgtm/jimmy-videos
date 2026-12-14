LINES = [
 ("hook",  "Du willst nur kurz den Müll rausbringen. Was soll schon schiefgehen?", None),
 ("k1",    "Eins: Der Beutel reißt. Direkt vor der Haustür.", "1. Der Beutel reißt. Direkt vor der Haustür."),
 ("k2",    "Zwei: Spaghetti von vor neun Tagen. Auf deinen Socken.", "2. Spaghetti von vor 9 Tagen. Auf deinen Socken."),
 ("k3",    "Drei: Die Tonne ist voll. Du springst drauf. Du steckst bis zum Bauch drin.", "3. Die Tonne ist voll. Du springst drauf. Du steckst bis zum Bauch drin."),
 ("k4",    "Vier: Der Hausmeister kommt. Falsch getrennt. Fünfundachtzig Euro.", "4. Der Hausmeister kommt. Falsch getrennt. 85 Euro."),
 ("k5",    "Fünf: Ein Waschbär sitzt auf deinem Kopf. Dann seine Familie. Elf Stück.", "5. Ein Waschbär sitzt auf deinem Kopf. Dann seine Familie. 11 Stück."),
 ("k6",    "Sechs: Die Tonne rollt los. Bergab. Achtundvierzig Sachen.", "6. Die Tonne rollt los. Bergab. 48 Sachen."),
 ("twist", "Und das Beste? Das war nicht mal deine Tonne. Deine steht leer neben der Tür.", None),
 ("frage", "Ab welcher Nummer wärst du wieder ins Bett? Schreib's in die Kommentare.", None),
]
TTS = " ".join(l[1] for l in LINES)
