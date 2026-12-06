# syntax=docker/dockerfile:1

# ---------- base com pnpm ----------
FROM node:24-alpine AS base
ENV PNPM_HOME=/pnpm PATH=/pnpm:$PATH
RUN corepack enable
WORKDIR /app

# ---------- dependências e build ----------
FROM base AS build
COPY pnpm-lock.yaml pnpm-workspace.yaml package.json .npmrc* ./
COPY src/compartilhado/package.json src/compartilhado/
COPY src/backend/package.json src/backend/
COPY src/frontend/package.json src/frontend/
RUN --mount=type=cache,id=pnpm,target=/pnpm/store pnpm install --frozen-lockfile
COPY tsconfig.base.json ./
COPY src ./src
RUN pnpm --filter @vulncase/backend build \
 && pnpm --filter @vulncase/frontend build \
 && pnpm --filter @vulncase/backend deploy --prod --legacy /out/api

# ---------- API ----------
FROM node:24-alpine AS api
# Aplica as correções de segurança do Alpine publicadas depois da imagem base e remove
# npm e corepack: a API só executa node, e o npm embutido traz dependências vulneráveis.
RUN apk upgrade --no-cache  && rm -rf /usr/local/lib/node_modules/npm /usr/local/lib/node_modules/corepack     /usr/local/bin/npm /usr/local/bin/npx /usr/local/bin/corepack
ENV NODE_ENV=production
# Caminho explícito: os scripts em dist/db/ não dependem da posição do código empacotado.
ENV MIGRATIONS_DIRETORIO=/app/drizzle
WORKDIR /app
COPY --from=build /out/api/node_modules ./node_modules
COPY --from=build /out/api/package.json ./
COPY --from=build /app/src/backend/dist ./dist
COPY --from=build /app/src/backend/drizzle ./drizzle
RUN mkdir -p /data/evidencias && chown -R node:node /data
USER node
EXPOSE 3000
CMD ["node", "dist/index.js"]

# ---------- base do Caddy ----------
FROM caddy:2-alpine AS caddy-base
# Aplica as correções de segurança do Alpine publicadas depois da imagem base.
RUN apk upgrade --no-cache

# ---------- front-end estático ----------
FROM caddy-base AS web
COPY --from=build /app/src/frontend/dist /srv
COPY docker/Caddyfile.web /etc/caddy/Caddyfile

# ---------- proxy reverso ----------
FROM caddy-base AS proxy
COPY Caddyfile /etc/caddy/Caddyfile
