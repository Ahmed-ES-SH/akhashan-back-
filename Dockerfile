ARG BUILD_NODE_VERSION=22.14.0-alpine
ARG RUNNER_NODE_VERSION=22.14.0-alpine

FROM node:${BUILD_NODE_VERSION} AS dependencies

WORKDIR /app

COPY package.json pnpm-lock.yaml ./

RUN corepack enable && corepack prepare pnpm@10.12.1 --activate

RUN --mount=type=cache,target=/root/.local/share/pnpm/store \
  pnpm install --no-frozen-lockfile

FROM node:${BUILD_NODE_VERSION} AS builder

WORKDIR /app

COPY --from=dependencies /app/node_modules ./node_modules

COPY . .

ENV NODE_ENV=production

RUN corepack enable && corepack prepare pnpm@10.12.1 --activate

RUN pnpm build

FROM node:${RUNNER_NODE_VERSION} AS runner

RUN apk add --no-cache libc6-compat

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=5000
ENV HOSTNAME="0.0.0.0"

COPY --from=builder --chown=node:node /app/dist ./dist
COPY --from=builder --chown=node:node /app/node_modules ./node_modules
COPY --from=builder --chown=node:node /app/package.json ./

RUN mkdir -p /app && chown -R node:node /app

USER node

EXPOSE 5000

HEALTHCHECK --interval=30s --timeout=3s --start-period=10s --retries=3 \
  CMD node -e "fetch('http://localhost:5000/api/health').then(r => process.exit(r.ok?0:1)).catch(() => process.exit(1))"

CMD ["node", "dist/main"]
