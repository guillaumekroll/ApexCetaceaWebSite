<?php
// Première installation : crée les tables, y met le contenu d'origine du site et crée le premier compte.
// Se bloque dès qu'un compte existe.
require __DIR__ . '/common.php';

sync_schema();
if (query('SELECT COUNT(*) FROM users')->fetchColumn() > 0) {
    http_response_code(404);
    exit('Déjà installé.');
}

$error = null;
if (is_post()) {
    $token = config('install_token');
    $email = mb_strtolower(post('email'));
    if (strlen($token) < 12 || !hash_equals($token, post('token'))) {
        sleep(1);
        $error = "Code d'installation incorrect (install_token dans config.php, 12 caractères minimum).";
    } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $error = 'E-mail invalide.';
    } elseif (!($error = check_password_rules(post('password')))) {
        query('INSERT INTO users (email, password_hash) VALUES (?, ?)', [$email, password_hash(post('password'), PASSWORD_DEFAULT)]);
        redirect('login.php', 'Installation terminée, connectez-vous.');
    }
}

page_start('Installation');
error_box($error);
?>
<form method="post" class="auth-form">
  <?= csrf_field() ?>
  <label class="field"><span>Code d'installation</span><input type="password" name="token" required autocomplete="off"></label>
  <label class="field"><span>Votre e-mail</span><input type="email" name="email" value="<?= e(post('email')) ?>" required autocomplete="username"></label>
  <label class="field"><span>Mot de passe</span><small>12 caractères minimum</small><input type="password" name="password" required minlength="12" autocomplete="new-password"></label>
  <button>Installer</button>
</form>
<?php page_end();
