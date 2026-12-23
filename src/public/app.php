<?php
// Sert index.html pour toutes les adresses du site, avec le titre, la description et les liens
// de langue propres à chaque page : Google et les aperçus de partage n'ont pas besoin de JavaScript.
require __DIR__ . '/api/inc/bootstrap.php';
require __DIR__ . '/api/inc/pages.php';

$path = rawurldecode((string) parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH));
if ($path !== '/' && str_ends_with($path, '/')) {
    header('Location: /' . implode('/', array_map('rawurlencode', explode('/', trim($path, '/')))), true, 301);
    exit;
}

$lang = preg_match('#^/(en|es|de)(/|$)#', $path, $m) ? $m[1] : 'fr';
$meta = ['title' => 'Apex Cetacea', 'description' => '', 'paths' => [], 'image' => '/images/hero-poster.jpg', 'body' => ''];
$status = 404;

foreach (pages() as $key => $page) {
    if (in_array($path, $page['path'], true)) {
        $status = 200;
        // La page Réservation renvoie au formulaire d'Expéditions : une seule des deux est à référencer.
        $paths = $key === 'booking' ? pages()['expeditions']['path'] : $page['path'];
        $meta = ['title' => $page['title'][$lang], 'description' => $page['description'][$lang], 'paths' => $paths] + $meta;
    }
}

$news = pages()['whatsOn']['path'][$lang] . '/';
if ($status === 404 && str_starts_with($path, $news)) {
    try {
        if ($article = find_article(substr($path, strlen($news)))) {
            $text = fn(string $field) => ($article[$field][$lang] ?? '') ?: ($article[$field]['fr'] ?? '');
            $status = 200;
            $meta = [
                'title'       => $text('seo_title') ?: $text('title'),
                'description' => $text('seo_description') ?: $text('excerpt'),
                'paths'       => article_paths($article['slug']),
                'image'       => $article['image'] ?: $meta['image'],
                // Remplacé par React au chargement
                'body'        => '<article><h1>' . htmlspecialchars($text('title')) . '</h1>' . $text('body') . '</article>',
            ];
        }
    } catch (Throwable $e) {
        error_log('Apex app : ' . $e->getMessage());
        $status = 503;
    }
}

$e = fn(string $value) => htmlspecialchars($value, ENT_QUOTES);
$url = fn(string $path) => $e(site_url() . $path);
$title = $e($meta['title'] === 'Apex Cetacea' ? 'Apex Cetacea' : $meta['title'] . ' | Apex Cetacea');

$head = "<title>$title</title>\n";
if ($status === 200) {
    $description = $e(mb_strimwidth(trim(preg_replace('/\s+/', ' ', $meta['description'])), 0, 300, '…'));
    $head .= "<meta name=\"description\" content=\"$description\">\n<link rel=\"canonical\" href=\"{$url($meta['paths'][$lang])}\">\n";
    foreach ($meta['paths'] as $code => $target) {
        $head .= "<link rel=\"alternate\" hreflang=\"$code\" href=\"{$url($target)}\">\n";
    }
    $head .= "<link rel=\"alternate\" hreflang=\"x-default\" href=\"{$url($meta['paths']['fr'])}\">\n"
        . '<meta property="og:type" content="' . ($meta['body'] ? 'article' : 'website') . "\">\n<meta property=\"og:site_name\" content=\"Apex Cetacea\">\n"
        . "<meta property=\"og:title\" content=\"$title\">\n<meta property=\"og:description\" content=\"$description\">\n"
        . "<meta property=\"og:url\" content=\"{$url($meta['paths'][$lang])}\">\n<meta property=\"og:image\" content=\"{$url($meta['image'])}\">\n";
} else {
    $head .= "<meta name=\"robots\" content=\"noindex\">\n";
}

http_response_code($status);
header('Content-Type: text/html; charset=utf-8');
header('Cache-Control: no-cache');

$html = file_get_contents(__DIR__ . '/index.html');
$html = preg_replace('#<title>.*?</title>|<meta name="description"[^>]*>#s', '', $html);
echo strtr($html, [
    '<html lang="fr">'      => "<html lang=\"$lang\">",
    '</head>'               => $head . '</head>',
    '<div id="root"></div>' => '<div id="root">' . $meta['body'] . '</div>',
]);
