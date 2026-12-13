<!DOCTYPE html>
<html><head><meta charset="utf-8">
<style>
@font-face{font-family:AB;src:url(node_modules/@fontsource/archivo-black/files/archivo-black-latin-400-normal.woff2)}
@font-face{font-family:IN;font-weight:700;src:url(node_modules/@fontsource/inter/files/inter-latin-700-normal.woff2)}
@font-face{font-family:IN;font-weight:800;src:url(node_modules/@fontsource/inter/files/inter-latin-800-normal.woff2)}
@font-face{font-family:IN;font-weight:900;src:url(node_modules/@fontsource/inter/files/inter-latin-900-normal.woff2)}
html,body{margin:0;width:720px;height:1280px;overflow:hidden;background:#000;font-family:IN}
#c{position:absolute;inset:0;width:720px;height:1280px}
#ui{position:absolute;inset:0;pointer-events:none}
.top{position:absolute;left:22px;right:22px;top:150px;background:#fff;border-radius:10px;border-left:7px solid #1d3f8f;padding:10px 16px 12px;box-shadow:0 4px 14px rgba(0,0,0,.35)}
.top .k{font:800 13px IN;letter-spacing:1.5px;color:#1d3f8f}
.top .q{font:900 27px IN;color:#111;margin-top:2px}
.badge{position:absolute;right:30px;top:232px;width:74px;height:74px;border-radius:50%;background:#d7262e;border:4px solid #fff;color:#fff;text-align:center;font:900 30px/1 IN;padding-top:9px;box-sizing:border-box;box-shadow:0 3px 10px rgba(0,0,0,.4)}
.badge small{display:block;font:800 10px/1.05 IN;letter-spacing:.3px}
#cap{position:absolute;left:30px;right:30px;top:690px;text-align:center;font:44px/1.12 AB;text-transform:uppercase;color:#fff;
 -webkit-text-stroke:9px #000;paint-order:stroke fill;letter-spacing:.5px}
#cap .r{color:#e3262f}
.chip{position:absolute;background:#fff;color:#111;border-radius:9px;padding:9px 16px;font:900 26px IN;box-shadow:0 4px 14px rgba(0,0,0,.45);white-space:nowrap;transform-origin:center}
.chip.red{background:#e3262f;color:#fff}
.chip.yel{background:#ffd21a;color:#111}
.chip small{display:block;font:800 13px IN;letter-spacing:1px;opacity:.7}
.title{position:absolute;left:50%;top:330px;transform:translateX(-50%);background:#fff;border:5px solid #e3262f;border-radius:12px;padding:14px 26px 10px;text-align:center;box-shadow:0 6px 20px rgba(0,0,0,.5)}
.title .a{font:900 34px IN;color:#e3262f;letter-spacing:.5px}
.title .b{font:66px/1 AB;color:#111}
.title .c{font:800 14px IN;color:#555;letter-spacing:1.4px;margin-top:6px}
.para{position:absolute;left:46px;right:46px;top:300px;background:#fff;border:4px solid #1d3f8f;border-radius:10px;padding:12px 18px 16px;text-align:center;box-shadow:0 6px 20px rgba(0,0,0,.5)}
.para .s{font:800 15px IN;color:#555;letter-spacing:1px}
.para .h{font:900 36px IN;color:#111;margin:4px 0}
.para .t{font:700 21px IN;color:#222;font-style:italic}
.stamp{position:absolute;font:52px AB;color:#e3262f;border:7px solid #e3262f;padding:4px 18px;border-radius:8px;background:rgba(255,255,255,.88);transform:rotate(-12deg)}
.bubble{position:absolute;background:#fff;border-radius:22px;padding:16px 24px;font:900 38px IN;color:#111;box-shadow:0 5px 16px rgba(0,0,0,.5)}
.bubble:after{content:"";position:absolute;left:60px;bottom:-26px;border:16px solid transparent;border-top:20px solid #fff}
.quiz{position:absolute;left:40px;right:40px;top:860px;background:#fff;border-radius:12px;padding:16px 20px;box-shadow:0 6px 20px rgba(0,0,0,.5)}
.quiz .qq{font:900 22px IN;color:#1f8a4c;margin-bottom:6px}
.quiz .o{font:800 26px/1.5 IN;color:#111;transition:none}
.quiz .o b{display:inline-block;width:34px;color:#1f8a4c}
.pill{display:inline-block;margin-top:10px;background:#e3262f;color:#fff;font:900 20px IN;border-radius:20px;padding:6px 16px}
.vig{position:absolute;inset:0;background:radial-gradient(ellipse at center,rgba(0,0,0,0) 55%,rgba(0,0,0,.45) 100%)}
.yr{position:absolute;right:30px;top:236px;min-width:84px;height:70px;border-radius:12px;background:#1d3f8f;border:4px solid #fff;color:#fff;text-align:center;font:900 28px/1 IN;padding:8px 8px 0;box-sizing:border-box;box-shadow:0 3px 10px rgba(0,0,0,.4);transform-origin:center}
.yr small{display:block;font:800 11px/1.2 IN;letter-spacing:1px;opacity:.85}
.vs{position:absolute;left:30px;right:30px;display:flex;align-items:center;justify-content:center;gap:14px}
.vs .side{background:#fff;border-radius:14px;padding:12px 18px;font:900 40px IN;text-align:center;box-shadow:0 6px 18px rgba(0,0,0,.5);width:210px}
.vs .side b{display:block;font:900 28px IN;color:#111;margin-top:4px}
.vs .l{border:5px solid #e3262f}.vs .r{border:5px solid #1f8a4c}
.vs .mid{font:70px AB;color:#ffd21a;-webkit-text-stroke:6px #000;paint-order:stroke fill}
.pillx{position:absolute;left:50%;margin-left:-250px;width:500px;top:560px;text-align:center;background:#e3262f;color:#fff;font:900 28px IN;border-radius:30px;padding:12px 0;box-shadow:0 5px 16px rgba(0,0,0,.5)}
.real{position:absolute;left:50%;top:836px;background:#e3262f;color:#fff;font:56px/1 AB;padding:14px 26px 12px;border-radius:14px;border:5px solid #fff;box-shadow:0 8px 24px rgba(0,0,0,.55);text-align:center;white-space:nowrap}
.real small{display:block;font:800 19px IN;letter-spacing:1px;margin-top:8px;opacity:.95}
.real .dot{display:inline-block;width:26px;height:26px;border-radius:50%;background:#fff;margin-right:14px;vertical-align:4px}
.alarm{position:absolute;inset:0;box-shadow:inset 0 0 0 14px #e3262f,inset 0 0 90px 30px rgba(227,38,47,.7)}
.ticker{position:absolute;left:0;right:0;top:1090px;height:66px;background:#111;display:flex;align-items:center;border-top:4px solid #e3262f;border-bottom:4px solid #e3262f}
.ticker b{background:#e3262f;color:#fff;font:900 24px IN;padding:0 14px;height:100%;display:flex;align-items:center;letter-spacing:1px;z-index:2}
.ticker .tk{overflow:hidden;flex:1;white-space:nowrap}
.ticker .tk span{display:inline-block;color:#fff;font:800 27px IN}
.wp{position:absolute;left:50%;top:772px;background:#ffd21a;color:#111;font:900 30px IN;padding:8px 18px;border-radius:10px;border:4px solid #111;white-space:nowrap;z-index:3}
.pie{position:absolute;left:50%;margin-left:-110px;top:440px;width:220px;text-align:center;transform-origin:center}
.pie .pc{width:200px;height:200px;margin:0 auto;border-radius:50%;border:6px solid #fff;background:conic-gradient(#e3262f 0 25%,#1d3f8f 25% 100%);box-shadow:0 6px 20px rgba(0,0,0,.5)}
.pie b{position:absolute;left:0;right:0;top:56px;font:72px AB;color:#fff;-webkit-text-stroke:6px #000;paint-order:stroke fill}
.pie small{display:block;margin-top:8px;font:900 26px IN;color:#fff;-webkit-text-stroke:5px #000;paint-order:stroke fill}
.prog{position:absolute;left:30px;top:236px;width:520px;height:70px;background:rgba(0,0,0,.72);border-radius:12px;border:3px solid #fff;padding:8px 12px;box-sizing:border-box}
.prog span{display:block;font:900 13px IN;color:#ffd21a;letter-spacing:2px}
.prog .cells{display:flex;gap:6px;margin-top:6px}.prog i{flex:1;height:24px;border-radius:5px;background:#444}.prog i.on{background:#e3262f;box-shadow:0 0 10px #e3262f}
.kat{position:absolute;left:50%;top:330px;background:#fff;border:5px solid #111;border-radius:14px;padding:8px 18px;font:900 34px IN;color:#111;white-space:nowrap;box-shadow:0 6px 18px rgba(0,0,0,.5);transform-origin:center}
.kat b{display:inline-block;background:#e3262f;color:#fff;border-radius:8px;padding:0 10px;margin-right:12px}
.ffw,.rew{position:absolute;left:50%;transform:translateX(-50%);top:800px;font:900 40px IN;color:#fff;background:#111;padding:10px 22px;border-radius:12px;border:4px solid #ffd21a;white-space:nowrap}
.rew{background:#1d3f8f}
.views{position:absolute;left:40px;top:420px;background:rgba(0,0,0,.82);color:#fff;font:900 34px IN;padding:12px 18px;border-radius:14px;border:3px solid #fe2c55}
.views small{font:800 22px IN;opacity:.9}
.calc{position:absolute;left:40px;top:420px;background:#fff;color:#111;font:900 34px IN;padding:12px 18px;border-radius:14px;border:5px solid #1f8a4c;transform-origin:left center}
.calc b{color:#1f8a4c}
.nums{position:absolute;left:50%;top:420px;display:flex;gap:10px}
.nums span{width:72px;height:72px;border-radius:14px;background:#e3262f;color:#fff;font:900 44px/72px IN;text-align:center;border:4px solid #fff;box-shadow:0 5px 14px rgba(0,0,0,.5)}
.prog .tm{font:900 21px IN;color:#fff;margin-top:6px}.prog .tm b{color:#ffd21a}.prog .tm b.r{color:#ff6b6b}
.yr em{font:900 12px IN;font-style:normal;display:block;margin-top:2px}
.stp{position:absolute;left:30px;top:330px;width:110px;height:110px;border-radius:14px;background:#fff;border:6px solid #111;font:84px/104px AB;color:#111;text-align:center;box-shadow:0 6px 0 #111;transform-origin:left top}
.big{position:absolute;left:50%;top:330px;background:#fff;border:6px solid #111;border-radius:18px;padding:12px 40px;text-align:center;font:120px/1 AB;color:#e3262f;box-shadow:0 8px 0 #111}
.big small{display:block;font:900 30px IN;color:#111}
.next{position:absolute;left:50%;top:960px;background:#ffd21a;color:#111;font:900 34px IN;padding:10px 22px;border-radius:12px;border:5px solid #111;box-shadow:0 6px 0 #111;white-space:nowrap}
.ds{position:absolute;left:50%;top:960px;background:#0d1d4a;color:#fff;font:900 34px IN;padding:10px 22px;border-radius:12px;border:5px solid #ffd21a;white-space:nowrap}
#flash{position:absolute;inset:0;background:#fff;opacity:0}
</style></head>
<body><canvas id="c" width="720" height="1280"></canvas>
<div id="ui"><div class="vig"></div><div id="dyn"></div><div id="cap"></div>
<div class="top"><div class="k">🚆 DER ZUG, DER NIE ANKOMMT</div><div class="q">Tag 1: Hamburg → München</div></div>
<div id="flash"></div></div>
<script type="importmap">{"imports":{"three":"./node_modules/three/build/three.module.js","three/addons/":"./node_modules/three/examples/jsm/"}}</script>
<script type="module" src="scene.js"></script>
</body></html>
