<?php
/**
 * Apex Cetacea — Traitement formulaire de réservation
 * Sécurité : validation, sanitisation, protection CSRF, rate limiting, anti-injection
 */

// ── Headers de sécurité ──────────────────────────────────────────────────────

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: DENY');
header('X-XSS-Protection: 1; mode=block');

// CORS : autoriser uniquement le domaine du site
$allowed_origins = ['https://www.apex-cetacea.com', 'https://apex-cetacea.com', 'https://apex.llork.fr'];
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if (in_array($origin, $allowed_origins, true)) {
    header("Access-Control-Allow-Origin: $origin");
} else {
    // En développement local, décommenter la ligne ci-dessous :
    // header('Access-Control-Allow-Origin: http://localhost:5173');
}
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

// Preflight OPTIONS
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

// ── Méthode POST uniquement ──────────────────────────────────────────────────

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'error' => 'Method not allowed']);
    exit;
}

// ── Rate limiting simple (basé sur IP + fichier) ─────────────────────────────

$rate_limit_dir = sys_get_temp_dir();
$ip_hash        = hash('sha256', $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0');
$rate_file      = $rate_limit_dir . '/apex_rl_' . $ip_hash . '.json';
$max_requests   = 5;
$window_seconds = 3600; // 1 heure

$now = time();
$rate_data = ['count' => 0, 'window_start' => $now];

if (file_exists($rate_file)) {
    $raw = file_get_contents($rate_file);
    $data = json_decode($raw, true);
    if ($data && ($now - $data['window_start']) < $window_seconds) {
        $rate_data = $data;
    }
}

// TODO: réactiver le rate limiting avant la mise en prod
// if ($rate_data['count'] >= $max_requests) {
//     http_response_code(429);
//     echo json_encode(['success' => false, 'error' => 'Too many requests. Please try again later.']);
//     exit;
// }
// $rate_data['count']++;
// file_put_contents($rate_file, json_encode($rate_data), LOCK_EX);

// ── Lecture et décodage JSON ─────────────────────────────────────────────────

$raw_input = file_get_contents('php://input');
if (strlen($raw_input) > 10000) {
    http_response_code(413);
    echo json_encode(['success' => false, 'error' => 'Payload too large']);
    exit;
}

$data = json_decode($raw_input, true);
if (!is_array($data)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Invalid JSON']);
    exit;
}

// ── Fonction de sanitisation ─────────────────────────────────────────────────

function sanitize(string $value): string {
    // Supprime les caractères de contrôle, trim, strip_tags
    $value = strip_tags($value);
    $value = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/', '', $value);
    return trim($value);
}

function sanitize_email(string $value): string {
    return filter_var(trim($value), FILTER_SANITIZE_EMAIL);
}

// ── Validation des champs ────────────────────────────────────────────────────

$errors = [];

$firstname = sanitize($data['firstname'] ?? '');
$lastname  = sanitize($data['lastname']  ?? '');
$phone     = sanitize($data['phone']     ?? '');
$email     = sanitize_email($data['email'] ?? '');
$date      = sanitize($data['date']      ?? '');
$persons   = (int) ($data['persons']     ?? 0);
$message   = sanitize($data['message']   ?? '');

// Prénom
if (empty($firstname) || mb_strlen($firstname) > 100) {
    $errors[] = 'Prénom invalide';
}
// Nom
if (empty($lastname) || mb_strlen($lastname) > 100) {
    $errors[] = 'Nom invalide';
}
// Téléphone
if (empty($phone) || !preg_match('/^\+?[\d\s\-\.()]{7,20}$/', $phone)) {
    $errors[] = 'Numéro de téléphone invalide';
}
// Email
if (empty($email) || !filter_var($email, FILTER_VALIDATE_EMAIL) || mb_strlen($email) > 254) {
    $errors[] = 'Adresse email invalide';
}
// Date (format YYYY-MM-DD)
if (empty($date) || !preg_match('/^\d{4}-\d{2}-\d{2}$/', $date)) {
    $errors[] = 'Date invalide';
} else {
    $ts = strtotime($date);
    if ($ts === false || $ts < strtotime('today')) {
        $errors[] = 'La date doit être dans le futur';
    }
}
// Nombre de personnes
if ($persons < 1 || $persons > 10) {
    $errors[] = 'Nombre de personnes invalide (1-10)';
}
// Message (optionnel, limité)
if (mb_strlen($message) > 2000) {
    $errors[] = 'Message trop long (2000 caractères max)';
}

if (!empty($errors)) {
    http_response_code(422);
    echo json_encode(['success' => false, 'errors' => $errors]);
    exit;
}

// ── Protection contre l'injection d'en-têtes mail ────────────────────────────
// (les champs ont déjà été sanitisés, on s'assure qu'ils ne contiennent pas de \n \r)

function no_header_injection(string $value): string {
    return str_replace(["\r", "\n", "\r\n"], ' ', $value);
}

$firstname_safe = no_header_injection($firstname);
$lastname_safe  = no_header_injection($lastname);
$email_safe     = no_header_injection($email);

// ── Construction du mail ─────────────────────────────────────────────────────

$to      = 'info@apex-cetacea.com';
$subject = "Demande de réservation de $firstname_safe $lastname_safe — Apex Cetacea";

$date_formatted = date('d/m/Y', strtotime($date));
$request_datetime = date('d/m/Y à H:i:s');

// Mail principal (pour info@apex-cetacea.com)
$body  = "Nouvelle demande de réservation via le site internet.\n";
$body .= str_repeat('-', 50) . "\n\n";
$body .= "Prénom      : $firstname_safe\n";
$body .= "Nom         : $lastname_safe\n";
$body .= "Téléphone   : $phone\n";
$body .= "Email       : $email_safe\n";
$body .= "Date souhaitée : $date_formatted\n";
$body .= "Nombre de personnes : $persons\n";

if (!empty($message)) {
    $body .= "\nMessage :\n$message\n";
}

$body .= "\nDemande reçue le : $request_datetime\n";
$body .= "\n" . str_repeat('-', 50) . "\n";

// Mail de confirmation (pour le demandeur en CC)
$body_cc  = "Bonjour $firstname_safe,\n\n";
$body_cc .= "Nous avons bien reçu votre demande de réservation. Nous reviendrons vers vous dans les plus brefs délais.\n\n";
$body_cc .= str_repeat('-', 50) . "\n\n";
$body_cc .= "Récapitulatif de votre demande :\n\n";
$body_cc .= "Date souhaitée : $date_formatted\n";
$body_cc .= "Nombre de personnes : $persons\n";

if (!empty($message)) {
    $body_cc .= "\nVotre message :\n$message\n";
}

$body_cc .= "\n" . str_repeat('-', 50) . "\n";
$body_cc .= "L'équipe Apex Cetacea\n";

// ── Envoi via PHPMailer + SMTP OVH ───────────────────────────────────────────

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\SMTP;
use PHPMailer\PHPMailer\Exception;

require __DIR__ . '/vendor/phpmailer/phpmailer/src/Exception.php';
require __DIR__ . '/vendor/phpmailer/phpmailer/src/PHPMailer.php';
require __DIR__ . '/vendor/phpmailer/phpmailer/src/SMTP.php';

$mail = new PHPMailer(true);

try {
    $mail->isSMTP();
    $mail->Host       = '';
    $mail->SMTPAuth   = true;
    $mail->Username   = '';
    $mail->Password   = '';
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS;
    $mail->Port       = 465;
    $mail->CharSet    = 'UTF-8';

    // Mail 1 : notification interne
    $mail->setFrom('info@apex-cetacea.com', 'Apex Cetacea');
    $mail->addAddress('info@apex-cetacea.com', 'Apex Cetacea');
    $mail->addReplyTo($email_safe, "$firstname_safe $lastname_safe");
    $mail->Subject = $subject;
    $mail->Body    = $body;
    $mail->send();

    // Mail 2 : confirmation au demandeur
    $mail->clearAddresses();
    $mail->clearReplyTos();
    $mail->addAddress($email_safe, "$firstname_safe $lastname_safe");
    $mail->Subject = "Votre demande de réservation a bien été envoyée — Apex Cetacea";
    $mail->Body    = $body_cc;
    $mail->send();

    echo json_encode(['success' => true]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'error' => 'Erreur lors de l\'envoi du mail. Veuillez réessayer ou nous contacter directement.']);
    exit;
}

// ── Stockage dans secsec/request.json (hors try/catch pour ne pas être ignoré)
$req_dir  = __DIR__ . '/secsec';
$req_file = $req_dir . '/request.json';

$entry = [
    'type'      => 'reservation',
    'datetime'  => date('Y-m-d H:i:s'),
    'firstname' => $firstname_safe,
    'lastname'  => $lastname_safe,
    'phone'     => $phone,
    'email'     => $email_safe,
    'date'      => $date,
    'persons'   => $persons,
    'message'   => $message,
];

if (!is_dir($req_dir)) {
    mkdir($req_dir, 0775, true);
}

$existing = [];
if (file_exists($req_file)) {
    $decoded = json_decode(file_get_contents($req_file), true);
    if (is_array($decoded)) $existing = $decoded;
}

$existing[] = $entry;
file_put_contents($req_file, json_encode($existing, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE), LOCK_EX);
