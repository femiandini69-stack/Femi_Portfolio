#!/bin/bash
set -e

echo "Initializing MariaDB..."

# Initialize database if it does not exist
if [ ! -d "/var/lib/mysql/mysql" ]; then
    mysql_install_db --user=mysql --datadir=/var/lib/mysql
fi

# Start MariaDB temporarily
mysqld_safe --datadir=/var/lib/mysql --bind-address=127.0.0.1 &

# Wait until MariaDB is ready
until mariadb-admin ping --silent; do
    sleep 2
done

echo "Creating portfolio database..."

# Create database and contacts table
mariadb -uroot < /portfolio/database/init.sql

# Create application database user
mariadb -uroot -e "
CREATE USER IF NOT EXISTS 'portfolio'@'127.0.0.1'
IDENTIFIED BY 'portfolio123';

GRANT ALL PRIVILEGES ON portfolio_db.*
TO 'portfolio'@'127.0.0.1';

FLUSH PRIVILEGES;
"

# Stop temporary MariaDB
mariadb-admin -uroot shutdown

echo "Database initialization completed."

# Start all services using Supervisor
exec /usr/bin/supervisord -n -c /etc/supervisor/conf.d/supervisord.conf
