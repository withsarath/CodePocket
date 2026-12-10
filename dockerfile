# --- Stage 1: Build the React App ---
FROM node:20-alpine AS builder

RUN corepack enable

WORKDIR /app

# Copy lockfile and package.json first for layer caching
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile

# Copy project source and build dist/
COPY . .
RUN pnpm run build

# --- Stage 2: Serve Static Files with Nginx (~45 MB final image) ---
FROM nginx:alpine

# Copy ONLY the built dist/ folder from Stage 1 (throws away Node & node_modules)
COPY --from=builder /app/dist /usr/share/nginx/html

# Nginx runs on port 80 inside the container
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]