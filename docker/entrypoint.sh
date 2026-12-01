#!/bin/sh
set -e

echo "=== YuKurban Production Startup ==="

# Set default PORT if not set (Render/Cloud standard)
export PORT=${PORT:-8080}
echo "Configuring Nginx to listen on port ${PORT}..."
envsubst '${PORT}' < /etc/nginx/templates/default.conf.template > /etc/nginx/http.d/default.conf

# Create storage directory structure if missing
mkdir -p /var/www/html/storage/framework/{sessions,views,cache} /var/www/html/storage/logs
chown -R www-data:www-data /var/www/html/storage /var/www/html/bootstrap/cache
chmod -R 775 /var/www/html/storage /var/www/html/bootstrap/cache

# If SQLite is selected and database doesn't exist, create it
if [ "${DB_CONNECTION}" = "sqlite" ] || [ -z "${DB_CONNECTION}" ]; then
    mkdir -p /var/www/html/database
    if [ ! -f /var/www/html/database/database.sqlite ]; then
        echo "Creating sqlite database..."
        touch /var/www/html/database/database.sqlite
        chown www-data:www-data /var/www/html/database/database.sqlite
    fi
fi

# Ensure application storage symlink exists
php artisan storage:link --force || true

# Cache configurations, routes, and views for high performance
echo "Caching configurations and routes..."
php artisan config:cache || true
php artisan route:cache || true
php artisan view:cache || true
php artisan event:cache || true

# Run database migrations
echo "Running database migrations..."
php artisan migrate --force

# Seed database if requested or if users table is empty
if [ "${RUN_SEEDER}" = "true" ]; then
    echo "Running DatabaseSeeder as RUN_SEEDER=true..."
    php artisan db:seed --force
fi

echo "=== Application Ready on Port ${PORT}. Starting Supervisor ==="
exec /usr/bin/supervisord -c /etc/supervisord.conf
