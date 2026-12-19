// ================= DER ZUG, DER NIE ANKOMMT – TAG 8 =================
RED = new Set(['8', '404', 'münchen', 'paket', 'fernbedienung', 'hologramm', 'nicht', 'einsteigen', 'durchgefallen', 'ladekabel', 'kuh', 'gegessen', '9']);
const w = (li, wi) => TIM.lines[li].wt[wi][0];
const TOT = TIM.total, D1 = L[1], D2 = L[2], ANK = L[3], ENDE = L[4];
const PAKW = w(0, 7), FERN = w(0, 12), HOLO = w(1, 6), NICHT = w(1, 8), EIN = w(2, 5), DURCH = w(2, 8), LADE = w(3, 5), KUH = w(3, 8), GEG = w(3, 11), ENDC = Math.max(ENDE, w(4, 1) - 1.0);
// Tag-7 events are long over (parcels sit on the whale as a tower)
const PAK = -50, AUF = -49, NACHB = -40, WAL = -30;
