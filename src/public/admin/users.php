<?php
// Gestion des comptes, chargée par index.php une fois l'utilisateur connecté.
if (!isset($user)) {
    http_response_code(404);
    exit;
}

$error = null;
if (is_post()) {
    $email = mb_strtolower(post('email'));
    if (post('action') === 'delete' && (int) post('id') !== (int) $user['id']) {
        query('DELETE FROM users WHERE id = ?', [(int) post('id')]);
        redirect('./?m=users', 'Compte supprimé.');
    } elseif (post('action') === 'password') {
        $hash = query('SELECT password_hash FROM users WHERE id = ?', [$user['id']])->fetchColumn();
        if (!password_verify(post('current'), $hash)) {
            sleep(1);
            $error = 'Mot de passe actuel incorrect.';
        } elseif (!($error = check_password_rules(post('password')))) {
            query('UPDATE users SET password_hash = ? WHERE id = ?', [password_hash(post('password'), PASSWORD_DEFAULT), $user['id']]);
            redirect('./?m=users', 'Mot de passe modifié.');
        }
    } elseif (post('action') === 'add') {
        if (!filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($email) > 190) {
            $error = 'E-mail invalide.';
        } elseif (query('SELECT 1 FROM users WHERE email = ?', [$email])->fetch()) {
            $error = 'Ce compte existe déjà.';
        } elseif (!($error = check_password_rules(post('password')))) {
            query('INSERT INTO users (email, password_hash) VALUES (?, ?)', [$email, password_hash(post('password'), PASSWORD_DEFAULT)]);
            redirect('./?m=users', 'Compte créé. Transmettez le mot de passe à la personne, qui pourra le changer ici.');
        }
    }
}

page_start('Comptes', 'users', 'Chaque compte peut modifier tous les contenus et gérer les comptes.');
error_box($error);
echo '<ul class="rows">';
foreach (query('SELECT id, email FROM users ORDER BY email')->fetchAll() as $row) {
    echo '<li><span class="avatar" aria-hidden="true">' . e(mb_strtoupper(mb_substr($row['email'], 0, 1))) . '</span><div class="row-title">' . e($row['email']) . '</div>';
    if ($row['id'] === $user['id']) {
        echo badge('Vous', 'cyan');
    } else {
        echo '<details class="danger"><summary>Supprimer</summary><form method="post">' . csrf_field() . "<input type=\"hidden\" name=\"id\" value=\"$row[id]\">"
            . '<button name="action" value="delete" class="delete">Confirmer</button></form></details>';
    }
    echo '</li>';
}
?>
</ul>
<div class="columns even">
  <form method="post" class="card">
    <h2>Ajouter un compte</h2>
    <?= csrf_field() ?>
    <label class="field"><span>E-mail</span><input type="email" name="email" required autocomplete="off"></label>
    <label class="field"><span>Mot de passe provisoire</span><small>12 caractères minimum</small><input type="password" name="password" required minlength="12" autocomplete="new-password"></label>
    <button name="action" value="add">Créer le compte</button>
  </form>
  <form method="post" class="card">
    <h2>Changer mon mot de passe</h2>
    <?= csrf_field() ?>
    <label class="field"><span>Mot de passe actuel</span><input type="password" name="current" required autocomplete="current-password"></label>
    <label class="field"><span>Nouveau mot de passe</span><small>12 caractères minimum</small><input type="password" name="password" required minlength="12" autocomplete="new-password"></label>
    <button name="action" value="password">Modifier</button>
  </form>
</div>
<?php page_end();
