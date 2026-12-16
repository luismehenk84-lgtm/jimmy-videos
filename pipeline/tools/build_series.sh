#!/bin/bash
# usage: build_series.sh EPDIR 3d|2d   (EPDIR has ep.js, timing.json, web/index.html) -> EPDIR/web ready
set -e; P=$(cd "$(dirname "$0")/.." && pwd); mkdir -p "$1/web"
[ -e "$1/web/node_modules" ] || ln -s $P/web/node_modules "$1/web/node_modules"
cp "$1/timing.json" "$1/web/"
if [ "$2" = "2d" ]; then cat $P/cartoon/kit2d.js $P/kit/ui.js "$1/ep.js" > "$1/web/scene.js"
else cat $P/kit/{head,ground,world,people,poses,cast,ui,props}.js "$1/ep.js" > "$1/web/scene.js"; fi
