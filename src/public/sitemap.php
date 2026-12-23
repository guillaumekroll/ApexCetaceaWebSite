<?php
// Servi à l'adresse /sitemap.xml
require __DIR__ . '/api/inc/bootstrap.php';
require __DIR__ . '/api/inc/pages.php';

$groups = array_column(array_diff_key(pages(), ['booking' => 1]), 'path');
try {
    foreach (public_items('articles') as $article) {
        $groups[] = article_paths($article['slug']);
    }
} catch (Throwable $e) {
    error_log('Apex sitemap : ' . $e->getMessage()); // les pages fixes restent listées
}

header('Content-Type: application/xml; charset=utf-8');
echo '<?xml version="1.0" encoding="UTF-8"?>' . "\n"
    . '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">' . "\n";
foreach ($groups as $paths) {
    $alternates = '';
    foreach ($paths as $lang => $path) {
        $alternates .= '<xhtml:link rel="alternate" hreflang="' . $lang . '" href="' . htmlspecialchars(site_url() . $path) . '"/>';
    }
    foreach ($paths as $path) {
        echo '<url><loc>' . htmlspecialchars(site_url() . $path) . "</loc>$alternates</url>\n";
    }
}
echo '</urlset>';
