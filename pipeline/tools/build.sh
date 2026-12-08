#!/bin/bash
# usage: build.sh EPDIR FRAGE   (EPDIR has ep.js, timing.json) -> EPDIR/web ready
set -e; P=$(cd "$(dirname "$0")/.." && pwd); mkdir -p "$1/web"
sed "s/{{FRAGE}}/$2/g" $P/web/index.html > "$1/web/index.html"
[ -e "$1/web/node_modules" ] || ln -s $P/web/node_modules "$1/web/node_modules"
cp "$1/timing.json" "$1/web/"
cat $P/kit/{head,ground,world,people,poses,cast,ui,props}.js "$1/ep.js" > "$1/web/scene.js"
