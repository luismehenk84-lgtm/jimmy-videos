// ================= DER ZUG, DER NIE ANKOMMT – TAG 9 =================
RED = new Set(['9', '404', 'münchen', 'opa', 'kuh', 'steckdose', 'voll', 'geladen', 'fährt', 'ohne', 'fahrgast', 'esel', 'streikt', 'aufwacht', 'schläft', 'märz', '10']);
const w = (li, wi) => TIM.lines[li].wt[wi][0];
const TOT = TIM.total, D1 = L[1], D2 = L[2], ANK = L[3], ENDE = L[4];
const KUHW = w(0, 9), STECK = w(0, 12), GEL = w(1, 5), FAEHRT = w(1, 7), OHNE = w(1, 9), ESEL = w(2, 5), STREIK = w(2, 7), AUFW = w(3, 5), SCHL = w(3, 7), MAERZ = w(3, 9), ENDC = Math.max(ENDE, w(4, 1) - 1.0);
// Tag-7/8 events are long over
const PAK = -50, AUF = -49, NACHB = -40, WAL = -30;
