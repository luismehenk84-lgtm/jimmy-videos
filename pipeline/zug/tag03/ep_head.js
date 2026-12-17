// ================= DER ZUG, DER NIE ANKOMMT – TAG 3 =================
RED = new Set(['3', '404', 'münchen', 'fuß', 'kassel', 'bahnhof', 'ab', 'wal', 'pfingsten', 'teich', '4']);
const w = (li, wi) => TIM.lines[li].wt[wi][0];
const TOT = TIM.total, D1 = L[1], D2 = L[2], ANK = L[3], ENDE = L[4];
const KAS = w(1, 3), FAHRT = w(1, 9), WAL = w(2, 5), PFI = w(3, 2), TEICH = w(3, 8);
