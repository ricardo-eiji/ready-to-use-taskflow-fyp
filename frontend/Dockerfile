# Use nginx (web server) to serve static HTML
# Alpine = tiny Linux distribution (5MB vs 100MB+)
FROM nginx:alpine

# Copy our HTML file to nginx's default serving directory
# nginx serves files from /usr/share/nginx/html
COPY index.html /usr/share/nginx/html/

# Expose port 80 (HTTP default)
EXPOSE 80

# nginx starts automatically, no CMD needed
# The base image already has: CMD ["nginx", "-g", "daemon off;"]