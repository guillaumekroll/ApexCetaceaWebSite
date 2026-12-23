<?php
// Formulaire de contact : envoie le message à l'association. Rien n'est enregistré sur le serveur.
// Accès SMTP : smtp_* dans api/inc/config.php.
use PHPMailer\PHPMailer\PHPMailer;

require __DIR__ . '/api/inc/bootstrap.php';
require __DIR__ . '/vendor/phpmailer/phpmailer/src/Exception.php';
require __DIR__ . '/vendor/phpmailer/phpmailer/src/PHPMailer.php';
require __DIR__ . '/vendor/phpmailer/phpmailer/src/SMTP.php';

const CONTACT_EMAIL = 'info@apex-cetacea.com';
const MAX_PER_HOUR = 5;

function respond(int $status): never
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('X-Content-Type-Options: nosniff');
    echo json_encode(['success' => $status === 200]);
    exit;
}

/** Compte les envois par adresse IP (hachée) sur une heure. */
function too_many_requests(): bool
{
    $file = sys_get_temp_dir() . '/apex_contact_' . hash('sha256', $_SERVER['REMOTE_ADDR'] ?? '');
    $handle = fopen($file, 'c+');
    if (!$handle || !flock($handle, LOCK_EX)) {
        return false;
    }
    $recent = array_filter(explode("\n", stream_get_contents($handle)), fn($time) => (int) $time > time() - 3600);
    $blocked = count($recent) >= MAX_PER_HOUR;
    if (!$blocked) {
        $recent[] = time();
    }
    ftruncate($handle, 0);
    rewind($handle);
    fwrite($handle, implode("\n", $recent));
    fclose($handle);
    return $blocked;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(405);
}
// Exiger du JSON empêche un autre site de poster le formulaire à la place d'un visiteur (pas de CORS ici)
if (!str_starts_with($_SERVER['CONTENT_TYPE'] ?? '', 'application/json')) {
    respond(415);
}
$data = json_decode(file_get_contents('php://input', length: 50_000), true);
if (!is_array($data)) {
    respond(400);
}

$field = fn(string $name) => is_string($data[$name] ?? null) ? trim($data[$name]) : '';
$line = fn(string $name) => trim(preg_replace('/[\x00-\x1F\x7F]+/', ' ', $field($name)));

// Champ piège, invisible pour un humain : on fait croire au robot que c'est envoyé
if ($field('website') !== '') {
    respond(200);
}

$name = $line('firstname') . ' ' . $line('lastname');
$email = $line('email');
$subject = $line('subject');
$message = $field('message');
if ($line('firstname') === '' || $line('lastname') === '' || $message === ''
    || mb_strlen($name) > 201 || mb_strlen($subject) > 200 || mb_strlen($message) > 5000
    || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond(422);
}
if (too_many_requests()) {
    respond(429);
}

try {
    if (!config('smtp_host')) {
        throw new RuntimeException('smtp_host manquant dans api/inc/config.php');
    }
    $port = (int) (config('smtp_port') ?: 465);
    $mail = new PHPMailer(true);
    $mail->isSMTP();
    $mail->Host = config('smtp_host');
    $mail->Port = $port;
    $mail->SMTPAuth = config('smtp_user') !== '';
    $mail->Username = config('smtp_user');
    $mail->Password = config('smtp_password');
    $mail->SMTPSecure = [465 => PHPMailer::ENCRYPTION_SMTPS, 587 => PHPMailer::ENCRYPTION_STARTTLS][$port] ?? '';
    $mail->Timeout = 15;
    $mail->CharSet = PHPMailer::CHARSET_UTF8;

    $mail->setFrom(CONTACT_EMAIL, 'Site Apex Cetacea');
    $mail->addAddress(CONTACT_EMAIL);
    $mail->addReplyTo($email, $name);
    $mail->Subject = 'Contact : ' . ($subject ?: "message de $name");
    $mail->Body = "Message envoyé depuis le formulaire de contact du site.\n\n"
        . "Nom : $name\nE-mail : $email\nSujet : " . ($subject ?: '(aucun)') . "\n\n$message\n";
    $mail->send();
} catch (Throwable $e) {
    error_log('Apex contact : ' . $e->getMessage());
    respond(500);
}
respond(200);
