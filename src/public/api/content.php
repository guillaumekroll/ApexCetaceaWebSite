<?php
// Contenus éditables du site public, en une seule réponse. Lecture seule, sans connexion.
require __DIR__ . '/inc/bootstrap.php';

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-cache');
header('X-Content-Type-Options: nosniff');

try {
    $content = [];
    foreach (MODULES as $table => $module) {
        $columns = implode(', ', array_map(fn($c) => "`$c`", array_keys($module['fields'])));
        $rows = query("SELECT id, $columns FROM `$table` WHERE visible = 1 ORDER BY position, id")->fetchAll();
        $content[$table] = array_map(fn($row) => decode_row($table, $row), $rows);
    }
    echo json_encode($content, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_THROW_ON_ERROR);
} catch (Throwable $e) {
    // Le site affiche alors son contenu par défaut.
    error_log('Apex API : ' . $e->getMessage());
    http_response_code(503);
    echo '{"error":"unavailable"}';
}
