// ================= DER ZUG, DER NIE ANKOMMT – TAG 10 =================
RED = new Set(['10', '404', 'münchen', 'fahrgast', 'wohnt', 'gleis', 'kuh', 'angekommen', 'allein', 'weihnachtsmann', 'liste', 'unartig', 'heiligabend', 'nächstes', 'jahr', '11']);
const w = (li, wi) => TIM.lines[li].wt[wi][0];
const TOT = TIM.total, D1 = L[1], D2 = L[2], ANK = L[3], ENDE = L[4];
const WOHNT = w(0, 8), GLEIS = w(0, 11), MUC = w(1, 5), ALLEIN = w(1, 7), WM = w(2, 7), SIE = w(2, 8), LISTE = w(2, 12), UNART = w(2, 13), HEIL = w(3, 2), NJ = w(3, 3), ENDC = Math.max(ENDE, w(4, 1) - 1.0);
// Tag-7/8 events are long over
const PAK = -50, AUF = -49, NACHB = -40, WAL = -30;
