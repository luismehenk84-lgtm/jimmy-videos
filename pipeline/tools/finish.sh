#!/bin/bash
# usage: finish.sh EPDIR OUT.mp4   (concat seg/*.mp4 + mix.wav)
set -e; cd "$1"; for f in seg/s[0-9][0-9].mp4; do echo "file '$PWD/$f'"; done > list.txt
ffmpeg -v error -y -f concat -safe 0 -i list.txt -i mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest "$2"
ffprobe -v error -show_entries format=duration,size -of csv=p=0 "$2"
