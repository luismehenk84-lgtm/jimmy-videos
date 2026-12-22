// ================= DER ZUG, DER NIE ANKOMMT – TAG 13 =================
RED = new Set(['13', '404', 'münchen', 'mond', 'tunnel', 'eingefettet', '250', 'butter', 'schieben', 'angekommen', 'nicht', 'tunnelreinigung', '11', 'jahre', '14']);
const w = (li, wi) => TIM.lines[li].wt[wi][0];
const TOT = TIM.total, D1 = L[1], D2 = L[2], ANK = L[3], ENDE = L[4];
const EINGEF = w(1, 5), BUTTER = w(1, 9), SCHIEB = w(2, 3), ANGEK = w(2, 7), SIE = w(2, 8), NICHT = w(2, 10), TREIN = w(3, 4), ELF = w(3, 6), ENDC = ENDE;
// events of earlier days are long over
const PAK = -50, AUF = -49, NACHB = -40, WAL = -30, LAUNCH = -9, SPACE = -8;
