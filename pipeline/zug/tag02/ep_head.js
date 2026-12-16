// ================= DER ZUG, DER NIE ANKOMMT – TAG 2 =================
RED = new Set(['2', '404', 'münchen', '4', 'zentimeter', 'tragen', 'selbst', 'ostern', '3']);
const w = (li, wi) => TIM.lines[li].wt[wi][0];
const TOT = TIM.total, D1 = L[1], D2 = L[2], ANK = L[3], ENDE = L[4];
const EIN = w(1, 5), VIER = w(1, 11), TRAG = w(2, 2), OST = w(3, 6);
