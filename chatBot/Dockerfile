FROM php:8.3-fpm

# Install dependencies
RUN apt-get update && apt-get install -y \
    nginx \
    supervisor \
    cron \
    git \
    curl \
    unzip \
    build-essential \
    libpng-dev \
    libjpeg62-turbo-dev \
    libfreetype6-dev \
    locales \
    zip \
    jpegoptim optipng pngquant gifsicle \
    nano \
    vim \
    libzip-dev \
    htop \
    mc

RUN apt update && apt install npm -y

RUN pecl update-channels

# Install extensions
RUN docker-php-ext-install pdo_mysql mysqli exif pcntl bcmath gd zip

# Clear cache
RUN apt-get clean && rm -rf /var/lib/apt/lists/*

# Install composer
COPY --from=composer/composer:latest /usr/bin/composer /usr/bin/composer

RUN mkdir -p /var/log/php-fpm /var/log/supervisor /var/log/nginx

COPY docker-compose/entrypoint.sh /var/www/entrypoint.sh
RUN chmod +x /var/www/entrypoint.sh

COPY docker-compose/nginx/default.conf /etc/nginx/sites-available/default
COPY docker-compose/crontab/crontab /etc/crontab
COPY docker-compose/php-fpm/docker.conf /usr/local/etc/php-fpm.d/docker.conf
COPY docker-compose/supervisor/horizon.conf /etc/supervisor/conf.d/horizon.conf

# Set working directory
WORKDIR /var/www/html

COPY . .

EXPOSE 80

RUN npm install && npm run prod

ENTRYPOINT ["/var/www/entrypoint.sh"]
