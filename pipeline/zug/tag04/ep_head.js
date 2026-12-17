// ================= DER ZUG, DER NIE ANKOMMT – TAG 4 =================
RED = new Set(['4', '404', 'münchen', 'wal', 'weichenstörung', 'wohnzimmer', 'modell', 'kanada', 'mond', 'günstig', '5']);
const w = (li, wi) => TIM.lines[li].wt[wi][0];
const TOT = TIM.total, D1 = L[1], D2 = L[2], ANK = L[3], ENDE = L[4];
const WEICHE = w(1, 3), WOHN = w(1, 10), MODELL = w(2, 9), KANADA = w(2, 14), MOND = w(3, 4), STEHT = w(3, 6);
