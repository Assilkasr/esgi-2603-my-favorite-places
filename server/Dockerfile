# ── Stage 1 : dépendances de production uniquement ───────────────────────────
FROM node:20-alpine AS deps

WORKDIR /app

COPY package.json yarn.lock ./
RUN yarn install --frozen-lockfile --production

# ── Stage 2 : compilation TypeScript ─────────────────────────────────────────
FROM node:20-alpine AS builder

WORKDIR /app

COPY package.json yarn.lock ./
RUN yarn install --frozen-lockfile

COPY . .
RUN yarn build

# ── Stage 3 : image finale (prod) ────────────────────────────────────────────
FROM node:20-alpine AS runner

WORKDIR /app

# Seulement les node_modules de prod (pas de devDeps, pas de cache yarn)
COPY --from=deps   /app/node_modules ./node_modules
# Seulement le code compilé (pas les sources TypeScript)
COPY --from=builder /app/dist        ./dist
COPY package.json ./

EXPOSE 3000

CMD ["node", "dist/index.js"]
