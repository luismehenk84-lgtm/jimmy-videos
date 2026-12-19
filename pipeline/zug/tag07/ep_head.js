// ================= DER ZUG, DER NIE ANKOMMT – TAG 7 =================
RED = new Set(['7', '404', 'münchen', 'kuh', 'post', 'paketen', 'aufbauanleitung', 'nicht', 'hause', 'nachbarn', 'wal', 'heiligabend', 'dienstags', '8']);
const w = (li, wi) => TIM.lines[li].wt[wi][0];
const TOT = TIM.total, D1 = L[1], D2 = L[2], ANK = L[3], ENDE = L[4];
const POST = w(0, 15), PAK = w(1, 6), AUF = w(1, 9), NICHT = w(2, 3), NACHB = w(2, 10), WAL = w(2, 12), HEILIG = w(3, 2), DIENST = w(3, 7), ENDC = Math.max(ENDE, w(4, 1) - 1.0);
