// ================= DER ZUG, DER NIE ANKOMMT – TAG 5 =================
RED = new Set(['5', '404', 'münchen', 'wal', 'wohnzimmer', 'kanada', 'gefaxt', 'papierstau', '7', 'woche', 'wm', '2042', '6']);
const w = (li, wi) => TIM.lines[li].wt[wi][0];
const TOT = TIM.total, D1 = L[1], D2 = L[2], ANK = L[3], ENDE = L[4];
const KANADA = w(1, 7), FAX = w(1, 8), STAU = w(2, 2), T7 = w(2, 6), REST = w(2, 7), WM = w(3, 4), J42 = w(3, 5), SOAK = WM + 0.7, WET = SOAK + 0.6, ENDC = Math.max(ENDE, w(4, 1) - 1.0), TVE = WM + 0.6;
