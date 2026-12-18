// ================= AUFBAUANLEITUNG 05 =================
RED = new Set(['5', '17', 'schrauben', 'australien', '18', 'inbusschlüssel', 'anleitung', '800', '19', 'f', 'mond', 'jürgen', 'g', '2981']);
const w = (li, wi) => TIM.lines[li].wt[wi][0];
const TOT = TIM.total, BOHR = L[1], S18 = L[2], INBA = L[3], S19 = L[4], MOND = L[5], END = L[6];
const FEST = w(0, 8), BOHRT = w(1, 2), AUS = w(1, 9), INB = w(2, 5), ANL = w(3, 4), A800 = w(3, 5), SF = w(4, 5), MO = w(5, 3), JUR = w(5, 4), RAUS = w(5, 7), FLIEGT = w(5, 10), GG = w(6, 3), MORGEN = w(6, 8);
const ST = [0, S18, S19];
