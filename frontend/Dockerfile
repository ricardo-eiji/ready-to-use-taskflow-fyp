# # Use nginx to serve static files
# FROM nginx:alpine

# # Copy all frontend files to nginx directory
# COPY index.html /usr/share/nginx/html/
# COPY admin.html /usr/share/nginx/html/
# COPY css/ /usr/share/nginx/html/css/
# COPY js/ /usr/share/nginx/html/js/

# # Expose port 80
# EXPOSE 80

# =============== New Claude version (25/Feb/2026) ========================
# Frontend Dockerfile
FROM nginx:alpine

# Copy all frontend files
COPY index.html /usr/share/nginx/html/
COPY admin.html /usr/share/nginx/html/
COPY css/ /usr/share/nginx/html/css/
COPY js/ /usr/share/nginx/html/js/

# Expose port
EXPOSE 80

# nginx starts automatically