<?php
declare(strict_types=1);

const LANGS = ['fr', 'en', 'es', 'de'];

ini_set('display_errors', '0');
date_default_timezone_set('Europe/Paris');

function config(string $key): string
{
    static $config = null;
    // En local (Docker), pas de config.php : les valeurs viennent de l'environnement.
    $config ??= is_file(__DIR__ . '/config.php') ? require __DIR__ . '/config.php' : [];
    return (string) ($config[$key] ?? (getenv(strtoupper($key)) ?: ''));
}

function db(): PDO
{
    static $pdo = null;
    return $pdo ??= new PDO(
        'mysql:host=' . config('db_host') . ';dbname=' . config('db_name') . ';charset=utf8mb4',
        config('db_user'),
        config('db_password'),
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC, PDO::ATTR_EMULATE_PREPARES => false]
    );
}

function query(string $sql, array $params = []): PDOStatement
{
    $statement = db()->prepare($sql);
    $statement->execute($params);
    return $statement;
}

require __DIR__ . '/modules.php';
