# Build Stage
FROM node:20-alpine AS builder

WORKDIR /app

COPY . .

# Build with env variable passed during build time
ARG VITE_BACKEND_URL
ENV VITE_BACKEND_URL=$VITE_BACKEND_URL

RUN npm install
RUN npm run build

# Nginx Stage
FROM nginx:alpine

# Copy build files to nginx html folder
COPY --from=builder /app/dist /usr/share/nginx/html

# Replace nginx config for proxy pass
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
