#!/bin/bash
# usage: voice_prep.sh EPDIR  (expects EPDIR/el.mp3 from ElevenLabs)
set -e; cd "$1"
ffmpeg -v error -y -i el.mp3 -ac 1 -ar 44100 el.wav
ffmpeg -v error -y -i el.mp3 -ac 1 -ar 16000 el16.wav
