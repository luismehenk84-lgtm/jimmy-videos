import asyncio, sys, subprocess, http.server, threading, functools, json, os, time
from playwright.async_api import async_playwright
D=sys.argv[1]  # usage: PORT=8911 python3 render.py EPDIR [segment indices...]
def serve():
    h=functools.partial(http.server.SimpleHTTPRequestHandler,directory=D+'/web'); h.log_message=lambda *a:None
    http.server.ThreadingHTTPServer(('127.0.0.1',int(os.environ.get("PORT","8766"))),h).serve_forever()
threading.Thread(target=serve,daemon=True).start()
FPS=30
async def main():
    os.makedirs(D+'/seg',exist_ok=True)
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=await b.new_page(viewport={'width':720,'height':1280})
        await pg.goto(f'http://127.0.0.1:{os.environ.get("PORT","8766")}/index.html'); await pg.wait_for_function('window.ready===true',timeout=60000)
        total=await pg.evaluate('TOTAL'); N=int(total*FPS)
        segs=[(i,min(i+300,N)) for i in range(0,N,300)]
        only=[int(x) for x in sys.argv[2:]]
        for si,(a,bb) in enumerate(segs):
            if only and si not in only: continue
            tmp=f'{D}/seg/s{si:02d}.tmp.mp4'
            ff=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-framerate',str(FPS),'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p','-r',str(FPS),tmp],stdin=subprocess.PIPE)
            t0=time.time()
            for f in range(a,bb):
                await pg.evaluate(f'setT({f/FPS})')
                ff.stdin.write(await pg.screenshot(type='jpeg',quality=92))
            ff.stdin.close(); rc=ff.wait()
            if rc==0: os.rename(tmp,tmp.replace('.tmp',''))
            print(si,a,bb,round(time.time()-t0,1),flush=True)
        await b.close()
asyncio.run(main())
