#!/bin/sh
set -e

cd /var/www/html

composer install --no-interaction

npm i && npm run prod

crontab /etc/crontab
service cron reload
service cron restart

# Fix file rights after volume mount
chmod 777 -R /var/www/html/storage/

service nginx start
service supervisor start

php-fpm
