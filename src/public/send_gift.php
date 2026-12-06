<?php
/**
 * Apex Cetacea — Traitement formulaire bon cadeau
 */

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: DENY');
header('X-XSS-Protection: 1; mode=block');

$allowed_origins = ['https://www.apex-cetacea.com', 'https://apex-cetacea.com', 'https://apex.llork.fr'];
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if (in_array($origin, $allowed_origins, true)) {
    header("Access-Control-Allow-Origin: $origin");
}
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'error' => 'Method not allowed']);
    exit;
}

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

// ── Sanitisation ─────────────────────────────────────────────────────────────

function sanitize(string $value): string {
    $value = strip_tags($value);
    $value = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/', '', $value);
    return trim($value);
}

function sanitize_email(string $value): string {
    return filter_var(trim($value), FILTER_SANITIZE_EMAIL);
}

function no_header_injection(string $value): string {
    return str_replace(["\r", "\n", "\r\n"], ' ', $value);
}

// ── Validation ───────────────────────────────────────────────────────────────

$errors = [];

$firstname      = sanitize($data['firstname']      ?? '');
$lastname       = sanitize($data['lastname']       ?? '');
$phone          = sanitize($data['phone']          ?? '');
$email          = sanitize_email($data['email']    ?? '');
$gift_firstname = sanitize($data['gift_firstname'] ?? '');
$gift_lastname  = sanitize($data['gift_lastname']  ?? '');
$gift_phone     = sanitize($data['gift_phone']     ?? '');
$gift_email     = sanitize_email($data['gift_email'] ?? '');
$message        = sanitize($data['message']        ?? '');

if (empty($firstname) || mb_strlen($firstname) > 100)   $errors[] = 'Prénom invalide';
if (empty($lastname)  || mb_strlen($lastname)  > 100)   $errors[] = 'Nom invalide';
if (empty($phone)     || !preg_match('/^\+?[\d\s\-\.()]{7,20}$/', $phone)) $errors[] = 'Téléphone invalide';
if (empty($email)     || !filter_var($email, FILTER_VALIDATE_EMAIL))        $errors[] = 'Email invalide';

if (empty($gift_firstname) || mb_strlen($gift_firstname) > 100) $errors[] = 'Prénom du bénéficiaire invalide';
if (empty($gift_lastname)  || mb_strlen($gift_lastname)  > 100) $errors[] = 'Nom du bénéficiaire invalide';
if (empty($gift_phone)     || !preg_match('/^\+?[\d\s\-\.()]{7,20}$/', $gift_phone)) $errors[] = 'Téléphone du bénéficiaire invalide';
if (empty($gift_email)     || !filter_var($gift_email, FILTER_VALIDATE_EMAIL))        $errors[] = 'Email du bénéficiaire invalide';

if (mb_strlen($message) > 2000) $errors[] = 'Message trop long (2000 caractères max)';

if (!empty($errors)) {
    http_response_code(422);
    echo json_encode(['success' => false, 'errors' => $errors]);
    exit;
}

$firstname_safe      = no_header_injection($firstname);
$lastname_safe       = no_header_injection($lastname);
$email_safe          = no_header_injection($email);
$gift_firstname_safe = no_header_injection($gift_firstname);
$gift_lastname_safe  = no_header_injection($gift_lastname);
$gift_email_safe     = no_header_injection($gift_email);

// ── Construction des mails ────────────────────────────────────────────────────

$request_datetime = date('d/m/Y à H:i:s');

// Mail interne
$body  = "Nouvelle demande de bon cadeau via le site internet.\n";
$body .= str_repeat('-', 50) . "\n\n";
$body .= "-- Acheteur --\n";
$body .= "Prénom    : $firstname_safe\n";
$body .= "Nom       : $lastname_safe\n";
$body .= "Téléphone : $phone\n";
$body .= "Email     : $email_safe\n\n";
$body .= "-- Bénéficiaire --\n";
$body .= "Prénom    : $gift_firstname_safe\n";
$body .= "Nom       : $gift_lastname_safe\n";
$body .= "Téléphone : $gift_phone\n";
$body .= "Email     : $gift_email_safe\n";
if (!empty($message)) {
    $body .= "\nMessage :\n$message\n";
}
$body .= "\nDemande reçue le : $request_datetime\n";
$body .= "\n" . str_repeat('-', 50) . "\n";

// Mail de confirmation à l'acheteur
$body_cc  = "Bonjour $firstname_safe,\n\n";
$body_cc .= "Nous avons bien reçu votre demande de bon cadeau. Nous reviendrons vers vous dans les plus brefs délais afin de traiter votre demande.\n\n";
$body_cc .= str_repeat('-', 50) . "\n\n";
$body_cc .= "Récapitulatif :\n\n";
$body_cc .= "-- Vos coordonnées --\n";
$body_cc .= "Prénom    : $firstname_safe\n";
$body_cc .= "Nom       : $lastname_safe\n";
$body_cc .= "Téléphone : $phone\n";
$body_cc .= "Email     : $email_safe\n\n";
$body_cc .= "-- Bénéficiaire --\n";
$body_cc .= "Prénom    : $gift_firstname_safe\n";
$body_cc .= "Nom       : $gift_lastname_safe\n";
$body_cc .= "Téléphone : $gift_phone\n";
$body_cc .= "Email     : $gift_email_safe\n";
if (!empty($message)) {
    $body_cc .= "\nVotre message :\n$message\n";
}
$body_cc .= "\n" . str_repeat('-', 50) . "\n";
$body_cc .= "L'équipe Apex Cetacea\n";

// ── Envoi via PHPMailer + SMTP OVH ───────────────────────────────────────────

use PHPMailer\PHPMailer\PHPMailer;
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
    $mail->Subject = "Demande de bon cadeau de $firstname_safe $lastname_safe — Apex Cetacea";
    $mail->Body    = $body;
    $mail->send();

    // Mail 2 : confirmation à l'acheteur
    $mail->clearAddresses();
    $mail->clearReplyTos();
    $mail->addAddress($email_safe, "$firstname_safe $lastname_safe");
    $mail->Subject = "Votre demande de bon cadeau a bien été envoyée — Apex Cetacea";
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
    'type'           => 'bon_cadeau',
    'datetime'       => date('Y-m-d H:i:s'),
    'firstname'      => $firstname_safe,
    'lastname'       => $lastname_safe,
    'phone'          => $phone,
    'email'          => $email_safe,
    'gift_firstname' => $gift_firstname_safe,
    'gift_lastname'  => $gift_lastname_safe,
    'gift_phone'     => $gift_phone,
    'gift_email'     => $gift_email_safe,
    'message'        => $message,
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
