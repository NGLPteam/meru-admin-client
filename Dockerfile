# The Node version in the FROM line below is managed from mise.toml by
# mise/tasks/sync-tool-versions. Change it there, not here.
FROM node:24.24.0-trixie-slim AS base

RUN apt-get update && \
    apt-get install -y --no-install-recommends nano && \
    apt-get clean && \
    rm -rf /var/lib/apt/lists/*
RUN corepack enable

FROM base AS deps
ENV NODE_ENV=production
ENV WDP_APP=admin
WORKDIR /app
COPY scripts ./scripts
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY packages/eslint/package.json ./packages/eslint/
COPY packages/tsconfig/package.json ./packages/tsconfig/
COPY packages/lib/package.json ./packages/lib/
COPY packages/admin/package.json ./packages/admin/

# NODE_ENV is production here, but the build also needs the dev dependencies.
RUN --mount=type=cache,target=/pnpm/store pnpm install --frozen-lockfile --prod=false --store-dir=/pnpm/store

FROM base AS builder

WORKDIR /app

ENV HOSTNAME="0.0.0.0"
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
ENV WDP_APP=admin

# COMMON ENVS
# x-release-please-start-version
ENV NEXT_PUBLIC_VERSION="1.0.0"
# x-release-please-end
ENV NEXT_PUBLIC_ORDER_PATH_OPTIONS="props.volume.sortable_number,props.sortable_number,props.id"

# SCRAMBLED RUNTIME ENVS
ENV NEXT_PUBLIC_KEYCLOAK_REALM="NP--KC--REALM"
ENV NEXT_PUBLIC_KEYCLOAK_CLIENT_ID="NP--KC--CLIENT_ID"
ENV NEXT_PUBLIC_KEYCLOAK_URL="NP--KC--URL"
ENV NEXT_PUBLIC_FE_URL="NP--FE--URL"
ENV NEXT_PUBLIC_ADMIN_URL="NP--ADMIN--URL"
ENV NEXT_PUBLIC_API_URL="NP--API--URL"
ENV NEXT_PUBLIC_TUS_URL="NP--TUS--URL"

COPY --from=deps /app/packages ./packages
COPY --from=deps /app/node_modules ./node_modules
COPY LICENSE LICENSE
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY scripts ./scripts
COPY packages/eslint ./packages/eslint
COPY packages/tsconfig ./packages/tsconfig
COPY packages/lib ./packages/lib
COPY packages/admin ./packages/admin

RUN --mount=type=cache,target=/app/packages/admin/.next/cache pnpm build:admin

COPY docker/entrypoint.sh /app/entrypoint.sh

RUN chmod +x /app/entrypoint.sh

ENTRYPOINT ["/app/entrypoint.sh"]

EXPOSE 3000

CMD ["pnpm", "start:admin"]
