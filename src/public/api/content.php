<?php
// Contenus éditables du site public, en une seule réponse. Lecture seule, sans connexion.
require __DIR__ . '/inc/bootstrap.php';

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-cache');
header('X-Content-Type-Options: nosniff');

try {
    $content = [];
    foreach (array_keys(MODULES) as $table) {
        try {
            $content[$table] = public_items($table);
        } catch (PDOException $e) {
            // Module pas encore créé en base (42S02 table, 42S22 colonne) : le site garde son contenu par défaut
            // pour ce module. La base se met à jour à la prochaine ouverture du back-office.
            if (!in_array($e->getCode(), ['42S02', '42S22'], true)) {
                throw $e;
            }
        }
    }
    echo json_encode((object) $content, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_THROW_ON_ERROR);
} catch (Throwable $e) {
    // Le site affiche alors son contenu par défaut.
    error_log('Apex API : ' . $e->getMessage());
    http_response_code(503);
    echo '{"error":"unavailable"}';
}
