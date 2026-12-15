# syntax=docker/dockerfile:1.7

# ---------- build stage ----------
FROM node:24-alpine AS build
WORKDIR /app

# Coolify passes NODE_ENV=production and NPM_CONFIG_PRODUCTION=true as
# build args. Override both so npm ci still installs the dev dependencies
# the build needs (vite, tailwind, typescript).
ENV NPM_CONFIG_PRODUCTION=false
ENV NODE_ENV=development

COPY package.json package-lock.json ./
RUN npm ci --include=dev

# Flip NODE_ENV back before building, or vite emits a dev-mode bundle.
ENV NODE_ENV=production
COPY . .
RUN npm run build

# ---------- runtime stage ----------
FROM nginx:alpine

RUN rm /etc/nginx/conf.d/default.conf
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY nginx-security-headers.conf /etc/nginx/security-headers.conf

COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80
