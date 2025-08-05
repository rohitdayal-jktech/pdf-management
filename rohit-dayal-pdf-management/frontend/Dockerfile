# Stage 1: Build the React application
FROM node:20-alpine AS build

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm install

COPY . .
# The VITE_API_BASE_URL will be passed during the build process or configured via a ConfigMap in K8s
# For now, we build the static files.
RUN npm run build

# Stage 2: Serve the static files
FROM node:20-alpine

WORKDIR /app

# Install 'serve' to run the production server
RUN npm install -g serve

# Copy only the built assets from the 'build' stage
COPY --from=build /app/dist ./dist

EXPOSE 5173

# Serve the 'dist' folder. The '-s' flag handles client-side routing.
CMD ["serve", "-s", "dist", "-l", "5173"]