FROM php:8.3-fpm

# Install dependencies
RUN apt-get update && apt-get install -y \
    build-essential \
    libpng-dev \
    libjpeg62-turbo-dev \
    libfreetype6-dev \
    locales \
    zip \
    jpegoptim optipng pngquant gifsicle \
    nano \
    vim \
    unzip \
    git \
    curl \
    nginx \
    libzip-dev \
    htop \
    mc

RUN apt update

RUN pecl update-channels
RUN pecl install redis

# Install extensions
RUN docker-php-ext-install pdo_mysql mysqli exif pcntl bcmath gd zip

RUN docker-php-ext-enable redis

# Clear cache
RUN apt-get clean && rm -rf /var/lib/apt/lists/*

# Install composer
COPY --from=composer/composer:latest /usr/bin/composer /usr/bin/composer

RUN mkdir -p /var/log/php-fpm /var/log/nginx

COPY ./docker-compose/entrypoint.sh /var/www/entrypoint.sh
RUN chmod +x /var/www/entrypoint.sh

COPY ./docker-compose/nginx/default.conf /etc/nginx/sites-available/default
COPY ./docker-compose/php-fpm/docker.conf /usr/local/etc/php-fpm.d/docker.conf

# Set working directory
WORKDIR /var/www/html

COPY . .

EXPOSE 80

ENTRYPOINT ["/var/www/entrypoint.sh"]
