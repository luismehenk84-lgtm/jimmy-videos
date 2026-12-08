# usage: PORT=8901 python3 shoot.py EPDIR OUTDIR t1 t2 ...   (test frames)
import asyncio, sys, http.server, threading, functools, os
from playwright.async_api import async_playwright
d,out=sys.argv[1],sys.argv[2]; PORT=int(os.environ.get('PORT','8901')); os.makedirs(out,exist_ok=True)
h=functools.partial(http.server.SimpleHTTPRequestHandler,directory=f'{d}/web'); h.log_message=lambda *a:None
threading.Thread(target=lambda: http.server.ThreadingHTTPServer(('127.0.0.1',PORT),h).serve_forever(),daemon=True).start()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=await b.new_page(viewport={'width':720,'height':1280})
        pg.on('pageerror',lambda e:print('ERR',e))
        await pg.goto(f'http://127.0.0.1:{PORT}/index.html'); await pg.wait_for_function('window.ready===true',timeout=60000)
        for t in map(float,sys.argv[3:]):
            await pg.evaluate(f'setT({t})'); await pg.screenshot(path=f'{out}/t{t:06.2f}.jpg',type='jpeg',quality=85)
        await b.close()
asyncio.run(main())
