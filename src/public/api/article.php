<?php
// Un article publié, avec son texte complet.
require __DIR__ . '/inc/bootstrap.php';

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-cache');
header('X-Content-Type-Options: nosniff');

try {
    $article = is_string($_GET['slug'] ?? null) ? find_article($_GET['slug']) : null;
    http_response_code($article ? 200 : 404);
    echo json_encode($article, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_THROW_ON_ERROR);
} catch (Throwable $e) {
    error_log('Apex API : ' . $e->getMessage());
    http_response_code(503);
    echo 'null';
}
