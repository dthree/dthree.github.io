#!/bin/bash
# The one thing the deploy key may do: read a release from stdin, switch to it, and go back if it isn't healthy.
set -euo pipefail
root=/opt/dthree
next=$root/releases/$(date -u +%Y%m%d%H%M%S)
mkdir -p "$next"
tar -xz -C "$next"
[ -f "$next/server/index.mjs" ] || { echo "Not a release"; rm -rf "$next"; exit 1; }
psql -qX -v ON_ERROR_STOP=1 -d dthree -f "$next/server/schema.sql"
previous=$(readlink -f "$root/current" 2>/dev/null || true)
ln -sfn "$next" "$root/current.next" && mv -T "$root/current.next" "$root/current"
sudo /usr/bin/systemctl restart dthree.service
for _ in $(seq 1 20); do
  if curl -fsS -m 2 http://127.0.0.1:7781/health >/dev/null 2>&1; then
    ls -1d "$root"/releases/* | head -n -3 | xargs -r rm -rf
    echo "Live: $(basename "$next")"
    exit 0
  fi
  sleep 0.5
done
echo "Not healthy; going back"
if [ -n "$previous" ] && [ -d "$previous" ]; then
  ln -sfn "$previous" "$root/current.next" && mv -T "$root/current.next" "$root/current"
  sudo /usr/bin/systemctl restart dthree.service
fi
rm -rf "$next"
exit 1
