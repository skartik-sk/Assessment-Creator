FROM oven/bun:1.3.10-alpine AS base
WORKDIR /app

# Install dependencies
COPY package.json bun.lockb* ./
RUN bun install --frozen-lockfile

# Copy source code
COPY . .

# Build TypeScript
RUN bun run build

# Production stage
FROM oven/bun:1.3.10-alpine AS production
WORKDIR /app

# Copy dependencies
COPY --from=base /app/node_modules ./node_modules
COPY --from=base /app/package.json ./
COPY --from=base /app/dist ./dist

# Set environment
ENV NODE_ENV=production
ENV HOST=0.0.0.0
ENV PORT=4000

# Expose port
EXPOSE 4000

# Start the server
CMD ["bun", "dist/server.js"]
