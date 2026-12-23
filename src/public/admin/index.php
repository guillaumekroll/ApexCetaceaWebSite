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

function render_field(string $name, array $field, mixed $value): void
{
    $label = e($field['label']) . (!empty($field['required']) ? ' *' : '');
    $help = isset($field['help']) ? '<small>' . e($field['help']) . '</small>' : '';
    if ($field['type'] === 'i18n_rich') {
        echo "<fieldset><legend>$label</legend>$help";
        foreach (LANGS as $lang) {
            // Texte d'origine lisible sans JavaScript ; editor.js le remplace par un éditeur.
            echo '<details' . ($lang === 'fr' || !empty($value[$lang]) ? ' open' : '') . '><summary>' . strtoupper($lang) . '</summary>'
                . "<textarea class=\"rich\" rows=\"14\" name=\"{$name}[$lang]\" lang=\"$lang\" aria-label=\"$label " . strtoupper($lang) . '">' . e($value[$lang] ?? '') . '</textarea></details>';
        }
        echo '</fieldset>';
        return;
    }
    if (str_starts_with($field['type'], 'i18n')) {
        echo "<fieldset><legend>$label</legend>$help<div class=\"langs\">";
        foreach (LANGS as $lang) {
            $attrs = "name=\"{$name}[$lang]\" lang=\"$lang\" maxlength=\"2000\"" . ($lang === 'fr' && !empty($field['required']) ? ' required' : '');
            $text = e($value[$lang] ?? '');
            echo '<label><span>' . strtoupper($lang) . '</span>'
                . ($field['type'] === 'i18n_long' ? "<textarea rows=\"4\" $attrs>$text</textarea>" : "<input type=\"text\" $attrs value=\"$text\">") . '</label>';
        }
        echo '</div></fieldset>';
        return;
    }
    switch ($field['type']) {
        case 'bool':
            echo "<label class=\"check\"><input type=\"checkbox\" name=\"$name\"" . ($value ? ' checked' : '') . "> $label $help</label>";
            break;
        case 'select':
            echo "<label>$label $help<select name=\"$name\">";
            foreach ($field['options'] as $key => $text) {
                echo '<option value="' . e($key) . '"' . ($key === $value ? ' selected' : '') . '>' . e($text) . '</option>';
            }
            echo '</select></label>';
            break;
        case 'image':
            echo "<fieldset><legend>$label</legend>$help";
            if ($value) {
                echo '<img class="preview" src="' . e(thumbnail($value)) . '" alt="Image actuelle">'
                    . "<label class=\"check\"><input type=\"checkbox\" name=\"{$name}_remove\"> Retirer l'image</label>";
            }
            echo "<input type=\"file\" name=\"$name\" accept=\"image/jpeg,image/png,image/webp\" aria-label=\"$label\">"
                . '<small>JPG, PNG ou WebP, ' . e(ini_get('upload_max_filesize')) . ' maximum. Redimensionnée et compressée automatiquement.</small></fieldset>';
            break;
        default:
            echo "<label>$label $help<input type=\"" . (in_array($field['type'], ['url', 'date'], true) ? $field['type'] : 'text') . "\" name=\"$name\" maxlength=\"500\" value=\"" . e($value) . '"'
                . (!empty($field['required']) ? ' required' : '') . '></label>';
    }
}

if ($editing) {
    page_start($id ? 'Modifier' : 'Ajouter', $table);
    foreach ($errors as $error) {
        error_box($error);
    }
    echo '<form method="post" enctype="multipart/form-data" class="card">' . csrf_field();
    if (array_filter($module['fields'], fn($f) => str_starts_with($f['type'], 'i18n'))) {
        echo '<p class="hint">Seul le français est obligatoire : une langue laissée vide affiche le texte français.</p>';
    }
    foreach ($module['fields'] as $name => $field) {
        render_field($name, $field, $item[$name] ?? ($field['default'] ?? ($name === 'publish_from' ? date('Y-m-d') : '')));
    }
    render_field('visible', ['type' => 'bool', 'label' => 'Visible sur le site'], $item['visible'] ?? 1);
    echo '<div class="actions"><button name="action" value="save">Enregistrer</button><a href="' . e($list) . '">Annuler</a></div></form>';
    if ($id) {
        echo '<details class="danger"><summary>Supprimer définitivement</summary><form method="post">' . csrf_field()
            . '<p>Pour le retirer du site sans le perdre, décochez plutôt « Visible sur le site ».</p>'
            . '<button name="action" value="delete" class="delete">Oui, supprimer</button></form></details>';
    }
    echo '</main><script src="editor.js"></script></body></html>';
    exit;
}

page_start($module['title'], $table);
if (isset($module['help'])) {
    echo '<p class="hint">' . e($module['help']) . '</p>';
}
echo '<p><a class="button" href="' . e($list) . '&amp;id=0">Ajouter</a></p><ul class="rows">';
function article_state(array $row): string
{
    $today = date('Y-m-d');
    return match (true) {
        $row['status'] === 'draft'                                 => 'Brouillon',
        !$row['visible']                                           => 'Masqué',
        $row['publish_from'] > $today                              => 'Programmé',
        $row['publish_until'] && $row['publish_until'] < $today    => 'Terminé',
        default                                                    => 'En ligne',
    };
}

$rows = query("SELECT * FROM `$table` ORDER BY " . ($module['order'] ?? 'position, id'))->fetchAll();
foreach ($rows as $i => $row) {
    $row = decode_row($table, $row);
    $imageField = array_find_key($module['fields'], fn($f) => $f['type'] === 'image');
    $image = $imageField ? $row[$imageField] : null;
    $title = $row[$module['name']];
    $title = (is_array($title) ? $title['fr'] ?? '' : $title) ?: "Sans titre (n° $row[id])";
    $tags = [];
    if ($table === 'stats') {
        $title = trim("$row[value] $row[unit]") . " — $title";
    } elseif ($table === 'articles') {
        $tags[] = article_state($row);
        $tags[] = date('d/m/Y', strtotime($row['publish_from']));
    }
    foreach ($module['fields'] as $name => $field) {
        if ($field['type'] === 'bool' && $row[$name]) {
            $tags[] = str_replace(['Afficher sur la page ', 'Afficher sur '], '', $field['label']);
        }
    }
    echo "<li id=\"row-$row[id]\"" . ($row['visible'] ? '' : ' class="hidden-row"') . '>'
        . ($image === null ? '' : '<span class="thumb">' . ($image ? '<img src="' . e(thumbnail($image)) . '" alt="" loading="lazy">' : '') . '</span>')
        . '<div class="row-title"><a href="' . e("$list&id=$row[id]") . '">' . e($title) . '</a><small>' . e(implode(' · ', $tags)) . '</small></div>'
        . '<form method="post">' . csrf_field() . "<input type=\"hidden\" name=\"id\" value=\"$row[id]\">"
        . '<button name="action" value="toggle" class="link">' . ($row['visible'] ? 'Masquer' : 'Afficher') . '</button>'
        . (isset($module['order']) ? '' : '<button name="action" value="up" class="link" aria-label="Monter"' . ($i === 0 ? ' disabled' : '') . '>↑</button>'
        . '<button name="action" value="down" class="link" aria-label="Descendre"' . ($i === count($rows) - 1 ? ' disabled' : '') . '>↓</button>') . '</form></li>';
}
echo '</ul></main></body></html>';
