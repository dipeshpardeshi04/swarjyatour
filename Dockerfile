# ── Swarajya Tour & Travels ── Slim Production Dockerfile
# Uses nginx:alpine — tiny ~7MB base image, serves static files

FROM nginx:alpine

# Remove default nginx page
RUN rm -rf /usr/share/nginx/html/*

# Copy all website files
COPY . /usr/share/nginx/html/

# Remove non-web files from the image
RUN rm -f /usr/share/nginx/html/Dockerfile \
           /usr/share/nginx/html/.dockerignore \
           /usr/share/nginx/html/README.md 2>/dev/null || true

# Custom nginx config for single-page friendly routing
RUN printf 'server {\n\
    listen 80;\n\
    listen [::]:80;\n\
    root /usr/share/nginx/html;\n\
    index index.html;\n\
    charset utf-8;\n\
    \n\
    # Gzip compression\n\
    gzip on;\n\
    gzip_types text/html text/css application/javascript image/svg+xml;\n\
    gzip_min_length 256;\n\
    \n\
    # Cache static assets\n\
    location ~* \\.(css|js|svg|png|jpg|jpeg|webp|ico|woff2)$ {\n\
        expires 30d;\n\
        add_header Cache-Control "public, no-transform";\n\
    }\n\
    \n\
    # Serve HTML files directly\n\
    location / {\n\
        try_files $uri $uri/ $uri.html =404;\n\
    }\n\
    \n\
    # Security headers\n\
    add_header X-Frame-Options "SAMEORIGIN";\n\
    add_header X-Content-Type-Options "nosniff";\n\
    add_header Referrer-Policy "strict-origin-when-cross-origin";\n\
}\n' > /etc/nginx/conf.d/default.conf

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s \
    CMD wget -qO- http://localhost/ || exit 1

CMD ["nginx", "-g", "daemon off;"]
