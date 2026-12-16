// ================= AUFBAUANLEITUNG 02 (v2, verrückter) =================
RED = new Set(['2', '8', 'los', 'weltall', 'außerirdische', 'wackelt', 'erde', '4200', 'f']);
const w = (li, wi) => TIM.lines[li].wt[wi][0];
const TOT = TIM.total, S9 = L[1], JG = L[2], S10 = L[3], WK = L[4], ERD = L[5], END = L[6];
const LOS = w(0, 9), WELT = w(1, 11), ALIEN = w(2, 7), ERDE_W = w(4, 2), N4200 = w(5, 5), FF = w(5, 8);
const ST = [0, S9, S10];
