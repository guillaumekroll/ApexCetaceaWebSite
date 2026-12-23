<?php
declare(strict_types=1);

// Adresses et textes SEO, partagés avec React (src/pages.json, copié ici par « npm run build »).
function pages(): array
{
    static $pages = null;
    return $pages ??= json_decode(file_get_contents(__DIR__ . '/pages.json'), true, flags: JSON_THROW_ON_ERROR);
}

function site_url(): string
{
    return rtrim(config('site_url') ?: 'https://apex-cetacea.com', '/');
}

/** Adresses d'un article dans chaque langue. */
function article_paths(string $slug): array
{
    return array_map(fn($path) => $path . '/' . rawurlencode($slug), pages()['whatsOn']['path']);
}
