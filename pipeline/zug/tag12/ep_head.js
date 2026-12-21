// ================= DER ZUG, DER NIE ANKOMMT – TAG 12 =================
RED = new Set(['12', '404', 'münchen', 'dunkeln', 'mond', 'lichtschalter', 'hinten', 'fällt', 'aus', 'festhalten', 'tunnel', 'passt', '13']);
const w = (li, wi) => TIM.lines[li].wt[wi][0];
const TOT = TIM.total, D1 = L[1], D2 = L[2], ANK = L[3], ENDE = L[4];
const SCHALT = w(1, 2), LICHT = w(1, 9), HINTEN = w(1, 11), FAELLT = w(2, 3), DAFUER = w(2, 5), HEUTE = w(2, 7), MOND = w(2, 9), FEST = w(2, 11), TUNNEL = w(3, 7), PASST = w(3, 8), ENDC = ENDE;
// events of earlier days are long over
const PAK = -50, AUF = -49, NACHB = -40, WAL = -30, LAUNCH = -9, SPACE = -8;
