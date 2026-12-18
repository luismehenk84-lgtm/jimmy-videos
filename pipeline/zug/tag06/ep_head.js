// ================= DER ZUG, DER NIE ANKOMMT – TAG 6 =================
RED = new Set(['6', '404', 'münchen', 'kuh', 'anwalt', '299', 'zugchefin', 'verklagt', 'faxgerät', 'bobbycar', 'kreis', '30', 'februar', '7']);
const w = (li, wi) => TIM.lines[li].wt[wi][0];
const TOT = TIM.total, D1 = L[1], D2 = L[2], ANK = L[3], ENDE = L[4];
const COW = w(0, 6), BUY = w(0, 13), PRICE = w(0, 15), CHEF = w(1, 5), VERK = w(1, 8), BOB = w(2, 6), KREIS = w(2, 11), F30 = w(3, 2), ENDC = Math.max(ENDE, w(4, 1) - 1.0), LAND = COW + 0.45;
