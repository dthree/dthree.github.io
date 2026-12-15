#!/bin/bash
# One-time setup on the shared machine, as root, from a copy of this folder. Safe to run again.
# Usage: setup.sh "<deploy public key>"
set -euo pipefail
cd "$(dirname "$0")"
id dthree >/dev/null 2>&1 || useradd --system --create-home --home-dir /opt/dthree --shell /bin/bash dthree
install -d -o dthree -g dthree -m 0755 /opt/dthree/releases
install -o root -g root -m 0755 receive.sh /opt/dthree/receive.sh
install -d -o dthree -g dthree -m 0700 /opt/dthree/.ssh
echo "command=\"/opt/dthree/receive.sh\",no-port-forwarding,no-agent-forwarding,no-X11-forwarding,no-pty $1" > /opt/dthree/.ssh/authorized_keys
chown dthree:dthree /opt/dthree/.ssh/authorized_keys; chmod 0600 /opt/dthree/.ssh/authorized_keys
echo 'dthree ALL=(root) NOPASSWD: /usr/bin/systemctl restart dthree.service' > /etc/sudoers.d/dthree
chmod 0440 /etc/sudoers.d/dthree; visudo -cqf /etc/sudoers.d/dthree
# Its own database; Postgres recognises the dthree user on this machine's socket, so there is no password.
cd /
sudo -u postgres psql -XAtc "SELECT 1 FROM pg_roles WHERE rolname='dthree'" | grep -q 1 || sudo -u postgres createuser --no-superuser --no-createdb --no-createrole --connection-limit=12 dthree
sudo -u postgres psql -XAtc "SELECT 1 FROM pg_database WHERE datname='dthree'" | grep -q 1 || sudo -u postgres createdb --owner=dthree dthree
sudo -u postgres psql -qXc "REVOKE ALL ON DATABASE dthree FROM PUBLIC"
cd - >/dev/null
install -o root -g root -m 0644 dthree.service /etc/systemd/system/dthree.service
systemctl daemon-reload
systemctl enable dthree.service
echo "Ready for a first deploy"
