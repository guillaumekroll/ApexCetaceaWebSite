<?php
declare(strict_types=1);
require __DIR__ . '/../api/inc/bootstrap.php';
require __DIR__ . '/../api/inc/images.php';

require __DIR__ . '/../api/inc/richtext.php';

header('X-Frame-Options: DENY');
header('X-Content-Type-Options: nosniff');
header('X-Robots-Tag: noindex');
header("Content-Security-Policy: default-src 'none'; img-src 'self'; style-src 'self'; script-src 'self'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'");
header('Cache-Control: no-store');

set_exception_handler(function (Throwable $e): void {
    error_log('Apex admin : ' . $e);
    http_response_code(500);
    echo 'Une erreur est survenue. Vérifiez la configuration de la base, puis réessayez.';
});

ini_set('session.use_strict_mode', '1');
session_name('apex_admin');
session_set_cookie_params([
    'path' => '/admin/', 'httponly' => true, 'samesite' => 'Strict',
    'secure' => !in_array($_SERVER['REMOTE_ADDR'] ?? '', ['127.0.0.1', '::1'], true) && !config('dev'),
]);
session_start();
$_SESSION['csrf'] ??= bin2hex(random_bytes(32));

function e(string|int|null $value): string
{
    return htmlspecialchars((string) $value, ENT_QUOTES);
}

function csrf_field(): string
{
    return '<input type="hidden" name="csrf" value="' . e($_SESSION['csrf']) . '">';
}

function is_post(): bool
{
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        return false;
    }
    if (!$_POST && (int) ($_SERVER['CONTENT_LENGTH'] ?? 0) > 0) {
        http_response_code(413);
        exit('Envoi trop lourd pour le serveur (maximum ' . e(ini_get('post_max_size')) . '). Revenez en arrière et réduisez l\'image.');
    }
    if (!is_string($_POST['csrf'] ?? null) || !hash_equals($_SESSION['csrf'], $_POST['csrf'])) {
        http_response_code(403);
        exit('Session expirée : rechargez la page et recommencez.');
    }
    return true;
}

function post(string $key): string
{
    return is_string($_POST[$key] ?? null) ? trim($_POST[$key]) : '';
}

function redirect(string $to, string $flash = ''): never
{
    if ($flash) {
        $_SESSION['flash'] = $flash;
    }
    header("Location: $to", true, 303);
    exit;
}

function check_password_rules(string $password): ?string
{
    // bcrypt ignore tout ce qui dépasse 72 octets.
    return mb_strlen($password) < 12 || strlen($password) > 72 ? 'Le mot de passe doit faire entre 12 et 72 caractères.' : null;
}

function page_start(string $title, ?string $current = null): void
{
    echo '<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">'
        . '<title>' . e($title) . ' — Apex Cetacea</title><link rel="stylesheet" href="admin.css"></head><body>';
    if ($current !== null) {
        echo '<header><img src="/images/logo-white.png" alt="Apex Cetacea"><nav>';
        foreach (array_map(fn($m) => $m['title'], MODULES) + ['users' => 'Comptes'] as $key => $label) {
            echo '<a href="./?m=' . $key . '"' . ($key === $current ? ' class="active"' : '') . '>' . e($label) . '</a>';
        }
        echo '</nav><a href="/" target="_blank">Voir le site</a><form method="post" action="login.php">' . csrf_field()
            . '<button name="logout" value="1" class="link">Déconnexion</button></form></header>';
    }
    echo '<main><h1>' . e($title) . '</h1>';
    if (!empty($_SESSION['flash'])) {
        echo '<p class="notice" role="status">' . e($_SESSION['flash']) . '</p>';
        unset($_SESSION['flash']);
    }
}

function error_box(?string $error): void
{
    if ($error) {
        echo '<p class="error" role="alert">' . e($error) . '</p>';
    }
}
