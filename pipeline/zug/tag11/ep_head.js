// ================= DER ZUG, DER NIE ANKOMMT – TAG 11 =================
RED = new Set(['11', '404', 'münchen', 'endlich', 'kohle', 'dampflok', 'schaufeln', 'selbst', 'zu', 'viel', 'mond', 'unten', 'vollmond', 'neumond', '12']);
const w = (li, wi) => TIM.lines[li].wt[wi][0];
const TOT = TIM.total, D1 = L[1], D2 = L[2], ANK = L[3], ENDE = L[4];
const FG = w(0, 6), KOHLE = w(0, 11), DAMPF = w(1, 6), BITTE = w(1, 7), SELBST = w(1, 10), ZUVIEL = w(2, 3), KOHLE2 = w(2, 5), NAECHST = w(2, 6), MOND = w(2, 8), AUSST = w(2, 9), UNTEN = w(2, 12), VOLL = w(3, 3), NEU = w(3, 6), ENDC = ENDE;
// Tag-7/8 events are long over
const PAK = -50, AUF = -49, NACHB = -40, WAL = -30;
