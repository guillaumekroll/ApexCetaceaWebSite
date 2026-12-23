<?php
require __DIR__ . '/common.php';

$user = isset($_SESSION['user_id']) ? query('SELECT id, email FROM users WHERE id = ?', [$_SESSION['user_id']])->fetch() : null;
if (!$user) {
    redirect('login.php');
}

sync_schema();

$table = is_string($_GET['m'] ?? null) ? $_GET['m'] : 'stats';
if ($table === 'users') {
    require __DIR__ . '/users.php';
    exit;
}
if (!isset(MODULES[$table])) {
    redirect('./');
}
$module = MODULES[$table];
$list = "./?m=$table";

function find_item(string $table, int $id): ?array
{
    $row = query("SELECT * FROM `$table` WHERE id = ?", [$id])->fetch();
    return $row ? decode_row($table, $row) : null;
}

function post_i18n_fr(string $name): string
{
    return is_string($_POST[$name]['fr'] ?? null) ? $_POST[$name]['fr'] : '';
}

/** « Été à Capbreton ! » → « ete-a-capbreton » */
function slugify(string $text): string
{
    $text = strtr(mb_strtolower($text), ['œ' => 'oe', 'æ' => 'ae', 'ß' => 'ss', 'à' => 'a', 'â' => 'a', 'ä' => 'a', 'á' => 'a', 'ç' => 'c',
        'é' => 'e', 'è' => 'e', 'ê' => 'e', 'ë' => 'e', 'î' => 'i', 'ï' => 'i', 'í' => 'i', 'ñ' => 'n', 'ô' => 'o', 'ö' => 'o', 'ó' => 'o',
        'ù' => 'u', 'û' => 'u', 'ü' => 'u', 'ú' => 'u']);
    return trim(substr(preg_replace('/[^a-z0-9]+/', '-', $text), 0, 80), '-');
}

/** Ajoute -2, -3… si l'adresse est déjà prise. */
function unique_slug(string $table, string $column, string $slug, int $id): string
{
    $slug = $slug ?: 'article';
    for ($n = 1, $try = $slug; query("SELECT 1 FROM `$table` WHERE `$column` = ? AND id <> ?", [$try, $id])->fetch(); ) {
        $try = $slug . '-' . ++$n;
    }
    return $try;
}

/** Lit et vérifie le formulaire. Renvoie [valeurs, erreurs]. */
function read_form(array $fields, ?array $current): array
{
    $values = $errors = [];
    foreach ($fields as $name => $field) {
        $label = $field['label'];
        if (str_starts_with($field['type'], 'i18n')) {
            $raw = is_array($_POST[$name] ?? null) ? $_POST[$name] : [];
            foreach (LANGS as $lang) {
                $values[$name][$lang] = is_string($raw[$lang] ?? null) ? trim($raw[$lang]) : '';
            }
            if (!empty($field['required']) && $values[$name]['fr'] === '') {
                $errors[] = "« $label » est obligatoire en français.";
            }
            if ($field['type'] === 'i18n_rich') {
                $values[$name] = array_map('clean_html', $values[$name]);
            }
            if (max(array_map('mb_strlen', $values[$name])) > ($field['type'] === 'i18n_rich' ? 100_000 : 2000)) {
                $errors[] = "« $label » est trop long.";
            }
            continue;
        }
        $values[$name] = match ($field['type']) {
            'bool'  => isset($_POST[$name]) ? 1 : 0,
            'image' => isset($_POST["{$name}_remove"]) ? '' : ($current[$name] ?? ''),
            'date'  => post($name) ?: null,
            'slug'  => slugify(post($name) ?: post_i18n_fr($field['from'])),
            default => post($name),
        };
        if ($field['type'] === 'date' && $values[$name] && DateTime::createFromFormat('!Y-m-d', $values[$name])?->format('Y-m-d') !== $values[$name]) {
            $errors[] = "« $label » : date invalide.";
        }
        if ($field['type'] === 'select' && !isset($field['options'][$values[$name]])) {
            $errors[] = "« $label » : choix invalide.";
        }
        if ($field['type'] === 'url' && $values[$name] !== '' && !(filter_var($values[$name], FILTER_VALIDATE_URL) && preg_match('#^https?://#i', $values[$name]))) {
            $errors[] = "« $label » doit commencer par https://";
        }
        if (isset($field['domain']) && $values[$name] !== '' && !preg_match('/(^|\.)' . preg_quote($field['domain'], '/') . '$/i', (string) parse_url($values[$name], PHP_URL_HOST))) {
            $errors[] = "« $label » doit être un lien $field[domain].";
        }
        $uploading = $field['type'] === 'image' && ($_FILES[$name]['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_NO_FILE;
        if (!empty($field['required']) && !$uploading && ($values[$name] ?? '') === '') {
            $errors[] = "« $label » est obligatoire.";
        }
        if (is_string($values[$name]) && mb_strlen($values[$name]) > 500) {
            $errors[] = "« $label » est trop long.";
        }
    }
    $values['visible'] = isset($_POST['visible']) ? 1 : 0;

    // Les images en dernier : rien n'est écrit sur le disque si un autre champ est en erreur.
    foreach ($fields as $name => $field) {
        if (!$errors && $field['type'] === 'image' && ($_FILES[$name]['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_NO_FILE) {
            try {
                $values[$name] = store_image($_FILES[$name]);
            } catch (InvalidArgumentException $e) {
                $errors[] = $e->getMessage();
            }
        }
    }
    return [$values, $errors];
}

function delete_replaced_images(array $fields, array $old, array $new = []): void
{
    foreach ($fields as $name => $field) {
        if ($field['type'] === 'image' && $old[$name] !== ($new[$name] ?? '')) {
            delete_image($old[$name]);
        }
    }
}

/** Échange la ligne avec sa voisine, puis renumérote tout. */
function move_item(string $table, int $id, int $direction): void
{
    $ids = array_map('intval', query("SELECT id FROM `$table` ORDER BY position, id")->fetchAll(PDO::FETCH_COLUMN));
    $from = array_search($id, $ids, true);
    $to = $from + $direction;
    if ($from === false || !isset($ids[$to])) {
        return;
    }
    [$ids[$from], $ids[$to]] = [$ids[$to], $ids[$from]];
    db()->beginTransaction();
    foreach ($ids as $i => $rowId) {
        query("UPDATE `$table` SET position = ? WHERE id = ?", [$i + 1, $rowId]);
    }
    db()->commit();
}

$errors = [];
$editing = isset($_GET['id']);
$id = (int) ($_GET['id'] ?? 0);
$item = $id ? find_item($table, $id) : null;
if ($id && !$item) {
    redirect($list, "Cet élément n'existe plus.");
}

if (is_post()) {
    $rowId = (int) post('id');
    switch (post('action')) {
        case 'up':
        case 'down':
            move_item($table, $rowId, post('action') === 'up' ? -1 : 1);
            redirect("$list#row-$rowId");
        case 'toggle':
            query("UPDATE `$table` SET visible = 1 - visible WHERE id = ?", [$rowId]);
            redirect("$list#row-$rowId");
        case 'delete':
            if ($item) {
                query("DELETE FROM `$table` WHERE id = ?", [$id]);
                delete_replaced_images($module['fields'], $item);
            }
            redirect($list, 'Supprimé.');
        case 'save':
            [$values, $errors] = read_form($module['fields'], $item);
            if (!$errors) {
                foreach ($module['fields'] as $name => $field) {
                    if ($field['type'] === 'slug') {
                        $values[$name] = unique_slug($table, $name, $values[$name], $id);
                    }
                }
                if (!$item) {
                    $values['position'] = 1 + (int) query("SELECT MAX(position) FROM `$table`")->fetchColumn();
                }
                save_item($table, $item ? $id : null, $values);
                if ($item) {
                    delete_replaced_images($module['fields'], $item, $values);
                }
                redirect($list, 'Enregistré. Le site est à jour.');
            }
            $item = $values + ['id' => $id];
            $editing = true;
    }
}

if ($editing) {
    render_form($table, $id, $item, $errors);
} else {
    render_list($table, query("SELECT * FROM `$table` ORDER BY " . ($module['order'] ?? 'position, id'))->fetchAll());
}
