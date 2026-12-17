// ================= AUFBAUANLEITUNG 03 =================
RED = new Set(['3', '11', 'erde', 'eckig', 'türen', 'schutzfolie', 'dinosaurier', 'eingeschweißt', 'hilfe', 'kommode', 'kind', 'nachttisch', '2987']);
const w = (li, wi) => TIM.lines[li].wt[wi][0];
const TOT = TIM.total, ECK = L[1], S12 = L[2], DINO = L[3], S13 = L[4], JG = L[5], END = L[6];
const BAUEN = w(0, 4), TUER = w(1, 8), ZIEH = w(2, 2), SCHWEISS = w(3, 5), HILFE = w(4, 5), KOMM = w(5, 4), KIND = w(5, 9), NACHT = w(5, 11), MORGEN = w(6, 4);
const ST = [0, S12, S13];
