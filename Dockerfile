# Simple nginx-based Dockerfile for static site
FROM nginx:alpine

# Copy all site files to nginx html directory
COPY . /usr/share/nginx/html/

# Copy custom nginx config (optional)
# COPY nginx.conf /etc/nginx/conf.d/default.conf

# Expose port 80
EXPOSE 80

# Start nginx
CMD ["nginx", "-g", "daemon off;"]
