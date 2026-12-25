# Use Node.js 22
FROM node:22-bookworm-slim

# Set working directory
WORKDIR /app

# Enable pnpm
RUN corepack enable && corepack prepare pnpm@10.28.2 --activate

# Copy package files
COPY package.json pnpm-lock.yaml ./

# Install dependencies
RUN pnpm install --frozen-lockfile

# Copy backend source code
COPY . .

# Generate Prisma Client and compile TypeScript
# A placeholder URL is sufficient; Prisma generate does not connect to the database.
RUN DATABASE_URL="postgresql://user:password@localhost:5432/savorly" pnpm build

# Remove development dependencies
RUN pnpm prune --prod

# Production environment
ENV NODE_ENV=production

# Backend port
EXPOSE 5000

# Start the backend
CMD ["pnpm", "start"]