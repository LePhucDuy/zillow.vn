# Stage 1: Build the application
FROM node:lts-alpine AS builder

WORKDIR /app

# Copy package.json and package-lock.json
COPY package*.json ./

# Install dependencies
RUN npm install --frozen-lockfile

# Copy the rest of the application code
COPY . .

# Build the NestJS application
RUN npm run build

RUN npm run migration:run

# Stage 2: Production image
FROM node:lts-alpine AS production

WORKDIR /app

COPY --from=builder /app/package*.json ./

RUN npm ci --omit=dev

# Copy necessary files from the builder stage
COPY --from=builder /app/dist ./dist

# Copy the .env file (important for production configuration)
COPY .env .

# Expose the port your NestJS application runs on (default is often 3000)
EXPOSE 3000

RUN npm prune --production

# Set the command to start the NestJS application in production mode
CMD ["node", "dist/main"]
