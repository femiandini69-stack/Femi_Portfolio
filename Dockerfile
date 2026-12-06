FROM python:3.12-slim

ENV DEBIAN_FRONTEND=noninteractive
ENV PYTHONUNBUFFERED=1

# Install MariaDB dan Supervisor
RUN apt-get update && apt-get install -y \
    mariadb-server \
    supervisor \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /portfolio

# Install dependency Python
COPY requirements.txt .
RUN pip install --no-cache-dir --default-timeout=300 --retries=10 -r requirements.txt

# Salin aplikasi dan database
COPY app/ ./app/
COPY database/ ./database/

# Salin konfigurasi Supervisor dan entrypoint
COPY supervisord.conf /etc/supervisor/conf.d/supervisord.conf
COPY docker-entrypoint.sh /usr/local/bin/docker-entrypoint.sh

# Persiapkan direktori database dan izin file
RUN chmod +x /usr/local/bin/docker-entrypoint.sh \
    && mkdir -p /run/mysqld /var/log/supervisor \
    && chown -R mysql:mysql /run/mysqld /var/lib/mysql

EXPOSE 5000

CMD ["/usr/local/bin/docker-entrypoint.sh"]