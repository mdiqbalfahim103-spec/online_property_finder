#!/bin/sh
set -eu
export DATABASE_URL="postgresql://propertyfinder@127.0.0.1:5432/propertyfinder"

mkdir -p "$PGDATA" "$MEDIA_ROOT" /run
chown -R postgres:postgres "$PGDATA"
chown -R app:app "$MEDIA_ROOT"
if [ -d /app/media ] && [ ! -e "$MEDIA_ROOT/team" ]; then
    cp -a /app/media/. "$MEDIA_ROOT/"
fi

if [ ! -s "$PGDATA/PG_VERSION" ]; then
    runuser -u postgres -- /usr/lib/postgresql/15/bin/initdb \
        -D "$PGDATA" --encoding=UTF8 --auth-local=trust --auth-host=trust --no-sync
fi

supervisord -n -c /etc/supervisor/supervisord-app.conf &
supervisor_pid=$!
shutdown() {
    supervisorctl -c /etc/supervisor/supervisord-app.conf shutdown || true
    wait "$supervisor_pid" || true
}
trap shutdown INT TERM

attempt=0
until pg_isready -h 127.0.0.1 -U postgres -p 5432 >/dev/null 2>&1; do
    if ! kill -0 "$supervisor_pid" 2>/dev/null; then
        wait "$supervisor_pid"
        exit 1
    fi
    attempt=$((attempt + 1))
    if [ "$attempt" -ge 60 ]; then
        echo "PostgreSQL did not become ready in time" >&2
        exit 1
    fi
    sleep 1
done

if ! runuser -u postgres -- psql -h 127.0.0.1 -U postgres -d postgres -tAc \
    "SELECT 1 FROM pg_roles WHERE rolname = 'propertyfinder'" | grep -q 1; then
    runuser -u postgres -- createuser -h 127.0.0.1 -U postgres --no-superuser --no-createdb --no-createrole propertyfinder
fi
if ! runuser -u postgres -- psql -h 127.0.0.1 -U postgres -d postgres -tAc \
    "SELECT 1 FROM pg_database WHERE datname = 'propertyfinder'" | grep -q 1; then
    runuser -u postgres -- createdb -h 127.0.0.1 -U postgres -O propertyfinder propertyfinder
fi

python manage.py migrate --noinput
supervisorctl -c /etc/supervisor/supervisord-app.conf start web
wait "$supervisor_pid"
