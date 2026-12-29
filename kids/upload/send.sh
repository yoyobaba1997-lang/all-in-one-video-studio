#!/usr/bin/env bash
# send.sh NN UPLOAD_URL : sends outputs/kids/NN-*.mp4 to a YouTube resumable upload URL and prints the new video id.
set -euo pipefail
f=$(ls "$(dirname "$0")/../../outputs/kids/$1"-*.mp4)
curl -sS --fail-with-body --retry 3 -X PUT -H "Content-Type: video/mp4" --upload-file "$f" "$2" | python3 -c 'import json,sys; d=json.load(sys.stdin); print(d["id"], d["snippet"]["title"], d["status"])'
