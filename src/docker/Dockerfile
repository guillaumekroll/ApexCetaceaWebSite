FROM php:8.5-apache
RUN apt-get update && apt-get install -y --no-install-recommends libjpeg-dev libpng-dev libwebp-dev \
 && docker-php-ext-configure gd --with-jpeg --with-webp \
 && docker-php-ext-install gd exif pdo_mysql \
 && a2enmod headers rewrite && rm -rf /var/lib/apt/lists/* \
 && printf 'upload_max_filesize=32M\npost_max_size=40M\n' > /usr/local/etc/php/conf.d/apex.ini
