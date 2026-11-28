FROM node:22-alpine AS frontend-build
WORKDIR /build/frontend
COPY frontend/package*.json ./
RUN npm ci
COPY frontend/ ./
RUN npm run build

FROM python:3.12-slim-bookworm
ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    PATH="/opt/venv/bin:/usr/lib/postgresql/15/bin:$PATH" \
    PORT=8080 \
    MEDIA_ROOT=/data/media \
    PGDATA=/data/postgres
WORKDIR /app
RUN apt-get update \
    && apt-get install -y --no-install-recommends postgresql-15 postgresql-client-15 supervisor passwd \
    && rm -rf /var/lib/apt/lists/* \
    && groupadd --system app \
    && useradd --system --gid app --home-dir /app app \
    && python -m venv /opt/venv
COPY requirements.txt ./
RUN pip install --no-cache-dir -r requirements.txt
COPY . ./
COPY --from=frontend-build /build/frontend/dist ./frontend/dist
COPY supervisord.conf /etc/supervisor/supervisord-app.conf
RUN SECRET_KEY=build-only-not-used-at-runtime python manage.py collectstatic --noinput
EXPOSE 8080
ENTRYPOINT ["sh", "/app/entrypoint.sh"]
