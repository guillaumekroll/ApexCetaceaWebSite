<?php
require __DIR__ . '/common.php';

const MAX_ATTEMPTS = 5;
$error = null;

if (is_post()) {
    if (isset($_POST['logout'])) {
        $_SESSION = [];
        session_regenerate_id(true);
        redirect('login.php');
    }

    $ip = hash('sha256', $_SERVER['REMOTE_ADDR'] ?? '');
    query('DELETE FROM login_attempts WHERE attempted_at < NOW() - INTERVAL 15 MINUTE');
    if (query('SELECT COUNT(*) FROM login_attempts WHERE ip_hash = ?', [$ip])->fetchColumn() >= MAX_ATTEMPTS) {
        http_response_code(429);
        $error = 'Trop de tentatives. Réessayez dans 15 minutes.';
    } else {
        // Enregistrée avant la vérification, pour que des essais simultanés soient tous comptés.
        query('INSERT INTO login_attempts VALUES (?, NOW())', [$ip]);
        $user = query('SELECT * FROM users WHERE email = ?', [mb_strtolower(post('email'))])->fetch();
        // Vérification faite même si le compte n'existe pas, pour ne pas le révéler par le temps de réponse.
        $hash = $user['password_hash'] ?? password_hash('inconnu', PASSWORD_DEFAULT);
        if (password_verify((string) post('password'), $hash) && $user) {
            query('DELETE FROM login_attempts WHERE ip_hash = ?', [$ip]);
            session_regenerate_id(true);
            $_SESSION = ['user_id' => $user['id'], 'csrf' => bin2hex(random_bytes(32))];
            redirect('./');
        }
        $error = 'E-mail ou mot de passe incorrect.';
    }
}

page_start('Connexion');
error_box($error);
?>
<form method="post" class="auth-form">
  <?= csrf_field() ?>
  <label class="field"><span>E-mail</span><input type="email" name="email" value="<?= e(post('email')) ?>" required autofocus autocomplete="username"></label>
  <label class="field"><span>Mot de passe</span><input type="password" name="password" required autocomplete="current-password"></label>
  <button>Se connecter</button>
</form>
<?php page_end();
