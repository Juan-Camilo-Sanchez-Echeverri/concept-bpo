# ── Etapa 1: Compilación ─────────────────────────────────────
FROM node:20-alpine AS builder

WORKDIR /app

RUN corepack enable pnpm

COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile

COPY tsconfig.json ./
COPY src ./src

RUN pnpm build

# ── Etapa 2: Imagen de producción (solo lo necesario) ─────────
FROM node:20-alpine

WORKDIR /app

RUN corepack enable pnpm

COPY package.json ./
# Reutiliza el lockfile generado en la etapa de build
COPY --from=builder /app/pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile --prod

COPY --from=builder /app/dist ./dist
COPY docker-entrypoint.sh ./
RUN chmod +x docker-entrypoint.sh

EXPOSE 4000

ENTRYPOINT ["./docker-entrypoint.sh"]
