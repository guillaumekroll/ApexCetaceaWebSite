<?php
declare(strict_types=1);
// Tout l'affichage du back-office. Styles : admin.css. Confort (onglets, éditeur, aperçus) : admin.js.

const ICONS = [
    'chart'    => '<path d="M4 20V11M10 20V4M16 20v-7M22 20H2"/>',
    'link'     => '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
    'users'    => '<circle cx="9" cy="8" r="4"/><path d="M2 21v-1a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v1M16 4.2a4 4 0 0 1 0 7.6M22 21v-1a6 6 0 0 0-4-5.6"/>',
    'news'     => '<path d="M4 4h13v16H6a2 2 0 0 1-2-2ZM17 9h3v9a2 2 0 0 1-2 2M8 8h5M8 12h5M8 16h5"/>',
    'share'    => '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 10.5 6.8-4M8.6 13.5l6.8 4"/>',
    'layers'   => '<path d="m12 3 9 5-9 5-9-5ZM3 12.5l9 5 9-5M3 17l9 5 9-5"/>',
    'book'     => '<path d="M12 7v14M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3Z"/>',
    'award'    => '<circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 8 5-3 5 3-1.5-8"/>',
    'buoy'     => '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/><path d="m4.9 4.9 4.3 4.3M14.8 9.2l4.3-4.3M14.8 14.8l4.3 4.3M9.2 14.8l-4.3 4.3"/>',
    'image'    => '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-4-4L6 21"/>',
    'key'      => '<circle cx="8" cy="15" r="5"/><path d="m11.5 11.5 9-9M17 6l3 3"/>',
    'external' => '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    'logout'   => '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
    'menu'     => '<path d="M3 6h18M3 12h18M3 18h18"/>',
    'plus'     => '<path d="M12 5v14M5 12h14"/>',
    'up'       => '<path d="m6 15 6-6 6 6"/>',
    'down'     => '<path d="m6 9 6 6 6-6"/>',
    'eye'      => '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
    'eye-off'  => '<path d="M10 5.2A9 9 0 0 1 12 5c6 0 10 7 10 7a18 18 0 0 1-2.4 3.2M6.6 6.6A17 17 0 0 0 2 12s4 7 10 7a9.5 9.5 0 0 0 5.4-1.600M3 3l18 18M10 10a3 3 0 0 0 4 4"/>',
    'back'     => '<path d="M19 12H5M12 19l-7-7 7-7"/>',
    'upload'   => '<path d="M12 16V4M7 9l5-5 5 5M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/>',
    'check'    => '<path d="m5 12 5 5L20 7"/>',
    'alert'    => '<circle cx="12" cy="12" r="10"/><path d="M12 7v6M12 16.500v.01"/>',
];

function icon(string $name): string
{
    return '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">' . ICONS[$name] . '</svg>';
}

function page_start(string $title, ?string $current = null, ?string $help = null, string $actions = ''): void
{
    echo '<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">'
        . '<title>' . e($title) . ' — Apex Cetacea</title><link rel="icon" href="/favicon.png"><link rel="stylesheet" href="admin.css"></head>';
    if ($current === null) {
        echo '<body class="auth"><main><img class="auth-logo" src="/images/logo-white.png" alt="Apex Cetacea"><h1>' . e($title) . '</h1>';
    } else {
        echo '<body class="app">';
        sidebar($current);
        $group = MODULES[$current]['group'] ?? 'Réglages';
        echo '<main><div class="page-head"><div><p class="eyebrow">' . e($group) . '</p><h1>' . e($title) . '</h1>'
            . ($help ? '<p class="hint">' . e($help) . '</p>' : '') . '</div>' . $actions . '</div>';
    }
    if (!empty($_SESSION['flash'])) {
        echo '<p class="notice" role="status">' . icon('check') . e($_SESSION['flash']) . '</p>';
        unset($_SESSION['flash']);
    }
}

function page_end(): void
{
    echo '</main><script src="admin.js"></script></body></html>';
}

function sidebar(string $current): void
{
    $groups = [];
    foreach (MODULES as $key => $module) {
        $groups[$module['group']][$key] = [$module['title'], $module['icon']];
    }
    $groups['Réglages']['users'] = ['Comptes', 'key'];

    // La case à cocher ouvre le menu sur mobile, sans JavaScript (admin.css)
    echo '<header class="sidebar"><a class="brand" href="./"><img src="/images/logo-white.png" alt="Apex Cetacea"></a>'
        . '<input type="checkbox" id="menu" class="menu-toggle" aria-label="Ouvrir le menu"><label for="menu" class="menu-button">' . icon('menu') . '</label><div class="menu"><nav>';
    foreach ($groups as $group => $links) {
        echo '<p>' . e($group) . '</p>';
        foreach ($links as $key => [$label, $icon]) {
            echo "<a href=\"./?m=$key\"" . ($key === $current ? ' class="active" aria-current="page"' : '') . '>' . icon($icon) . e($label) . '</a>';
        }
    }
    echo '</nav><div class="sidebar-foot"><a href="' . e(config('site_url') ?: '/') . '" target="_blank" rel="noopener">' . icon('external') . 'Voir le site</a>'
        . '<form method="post" action="login.php">' . csrf_field() . '<button name="logout" value="1">' . icon('logout') . 'Déconnexion</button></form></div></div></header>';
}

function error_box(?string $error): void
{
    if ($error) {
        echo '<p class="error" role="alert">' . icon('alert') . e($error) . '</p>';
    }
}

function badge(string $text, string $tone = ''): string
{
    return '<span class="badge ' . $tone . '">' . e($text) . '</span>';
}

/** État d'un article : [texte, couleur du badge]. */
function article_state(array $row): array
{
    $today = date('Y-m-d');
    return match (true) {
        $row['status'] === 'draft'                              => ['Brouillon', 'amber'],
        !$row['visible']                                        => ['Masqué', ''],
        $row['publish_from'] > $today                           => ['Programmé', 'blue'],
        $row['publish_until'] && $row['publish_until'] < $today => ['Terminé', ''],
        default                                                 => ['En ligne', 'green'],
    };
}

/** Titre français d'un élément, vide s'il n'en a pas. */
function item_title(array $module, array $row): string
{
    $title = $row[$module['name']] ?? '';
    return is_array($title) ? $title['fr'] ?? '' : (string) $title;
}

function render_list(string $table, array $rows): void
{
    $module = MODULES[$table];
    $list = "./?m=$table";
    $add = '<a class="button" href="' . e($list) . '&amp;id=0">' . icon('plus') . 'Ajouter</a>';
    page_start($module['title'], $table, $module['help'] ?? null, $add);

    if (!$rows) {
        echo '<div class="empty">' . icon($module['icon']) . '<h2>Rien pour l\'instant</h2><p>Ce que vous ajoutez ici apparaît sur le site.</p>' . $add . '</div>';
        page_end();
        return;
    }
    if (count($rows) > 8 && $table !== 'gallery') {
        echo '<input type="search" class="filter" placeholder="Rechercher…" aria-label="Rechercher dans la liste" hidden>';
    }

    $imageField = array_find_key($module['fields'], fn($f) => $f['type'] === 'image');
    echo '<ul class="rows' . ($table === 'gallery' ? ' grid' : '') . '">';
    foreach ($rows as $i => $row) {
        $row = decode_row($table, $row);
        $title = item_title($module, $row);

        $badges = '';
        if ($table === 'articles') {
            $badges = badge(...article_state($row)) . '<span class="meta">' . date('d/m/Y', strtotime($row['publish_from'])) . '</span>';
        } elseif (!$row['visible']) {
            $badges = badge('Masqué');
        }
        foreach ($module['fields'] as $name => $field) {
            if ($field['type'] === 'bool' && $row[$name]) {
                $badges .= badge(str_replace(['Afficher sur la page ', 'Afficher sur '], '', $field['label']), 'cyan');
            }
        }

        $lead = '';
        if ($table === 'stats') {
            $lead = '<span class="figure">' . e(trim("$row[value] $row[unit]")) . '</span>';
        } elseif ($imageField) {
            $lead = "<span class=\"thumb $table\">" . ($row[$imageField] ? '<img src="' . e(thumbnail($row[$imageField])) . '" alt="" loading="lazy">' : icon('image')) . '</span>';
        }

        $button = fn(string $action, string $icon, string $label, bool $disabled = false) =>
            "<button name=\"action\" value=\"$action\" class=\"icon-button\" aria-label=\"$label\" title=\"$label\"" . ($disabled ? ' disabled' : '') . '>' . icon($icon) . '</button>';
        echo "<li id=\"row-$row[id]\"" . ($row['visible'] ? '' : ' class="hidden-row"') . '>' . $lead
            . '<div class="row-title"><a href="' . e("$list&id=$row[id]") . '"' . ($title === '' ? ' class="untitled"' : '') . '>' . e($title ?: ($table === 'gallery' ? 'Sans légende' : 'Sans titre')) . '</a>' . ($badges ? "<div class=\"badges\">$badges</div>" : '') . '</div>'
            . '<form method="post">' . csrf_field() . "<input type=\"hidden\" name=\"id\" value=\"$row[id]\">"
            . $button('toggle', $row['visible'] ? 'eye' : 'eye-off', $row['visible'] ? 'Masquer' : 'Afficher')
            . (isset($module['order']) ? '' : $button('up', 'up', 'Monter', $i === 0) . $button('down', 'down', 'Descendre', $i === count($rows) - 1))
            . '</form></li>';
    }
    echo '</ul>';
    page_end();
}

function render_form(string $table, int $id, ?array $item, array $errors): void
{
    $module = MODULES[$table];
    $list = "./?m=$table";
    $isTranslated = (bool) array_filter($module['fields'], fn($f) => str_starts_with($f['type'], 'i18n'));

    // À droite : réglages et image. Au centre : le contenu. Replié : le référencement.
    $side = $main = $seo = [];
    foreach ($module['fields'] as $name => $field) {
        if (str_starts_with($name, 'seo_') || $field['type'] === 'slug') {
            $seo[$name] = $field;
        } elseif (in_array($field['type'], ['bool', 'select', 'date', 'image'], true)) {
            $side[$name] = $field;
        } else {
            $main[$name] = $field;
        }
    }
    $render = function (array $fields) use ($item): void {
        foreach ($fields as $name => $field) {
            render_field($name, $field, $item[$name] ?? ($field['default'] ?? ($name === 'publish_from' ? date('Y-m-d') : '')));
        }
    };

    page_start($id ? item_title($module, $item) ?: 'Modifier' : 'Ajouter', $table);
    array_map('error_box', $errors);
    echo '<form method="post" enctype="multipart/form-data" class="editor">' . csrf_field()
        . '<div class="form-bar"><a class="back" href="' . e($list) . '">' . icon('back') . e($module['title']) . '</a>'
        . '<button name="action" value="save">Enregistrer</button></div><div class="columns"><section class="card">';
    if ($isTranslated) {
        echo '<div class="lang-tabs" role="group" aria-label="Langue du texte" hidden>';
        foreach (['fr' => 'Français', 'en' => 'English', 'es' => 'Español', 'de' => 'Deutsch'] as $lang => $label) {
            echo "<button type=\"button\" data-tab=\"$lang\" aria-pressed=\"false\">$label</button>";
        }
        echo '</div><p class="hint">Seul le français est obligatoire. Un point orange signale une traduction manquante : le site affiche alors le français.</p>';
    }
    $render($main);
    if ($seo) {
        echo '<details class="seo"><summary>Référencement Google</summary><div>';
        $render($seo);
        echo '</div></details>';
    }
    echo '</section><aside class="card">';
    render_field('visible', ['type' => 'bool', 'label' => 'Visible sur le site'], $item['visible'] ?? 1);
    $render($side);
    echo '</aside></div></form>';
    if ($id) {
        echo '<details class="danger"><summary>Supprimer définitivement</summary><form method="post">' . csrf_field()
            . '<p>Pour le retirer du site sans le perdre, décochez plutôt « Visible sur le site ».</p>'
            . '<button name="action" value="delete" class="delete">Oui, supprimer</button></form></details>';
    }
    page_end();
}

function render_field(string $name, array $field, mixed $value): void
{
    $label = e($field['label']) . (!empty($field['required']) ? ' <span class="required" title="Obligatoire">*</span>' : '');
    $plain = e($field['label']);
    $help = isset($field['help']) ? '<small>' . e($field['help']) . '</small>' : '';

    if (str_starts_with($field['type'], 'i18n')) {
        echo "<fieldset class=\"i18n\"><legend>$label</legend>$help";
        foreach (LANGS as $lang) {
            $text = e($value[$lang] ?? '');
            $code = strtoupper($lang);
            $attrs = "name=\"{$name}[$lang]\" lang=\"$lang\" aria-label=\"$plain $code\"";
            $short = " maxlength=\"2000\"" . ($lang === 'fr' && !empty($field['required']) ? ' required' : '');
            // Toutes les langues sont visibles sans JavaScript ; admin.js les range en onglets.
            echo "<div data-lang=\"$lang\"><span class=\"lang-code\">$code</span>" . match ($field['type']) {
                'i18n_rich' => "<textarea class=\"rich\" rows=\"14\" $attrs>$text</textarea>",
                'i18n_long' => "<textarea rows=\"4\" $attrs$short>$text</textarea>",
                default     => "<input type=\"text\" $attrs$short value=\"$text\">",
            } . '</div>';
        }
        echo '</fieldset>';
        return;
    }
    switch ($field['type']) {
        case 'bool':
            echo "<label class=\"switch\"><span>$label$help</span><input type=\"checkbox\" name=\"$name\"" . ($value ? ' checked' : '') . '></label>';
            break;
        case 'select':
            echo "<label class=\"field\"><span>$label</span>$help<select name=\"$name\">";
            foreach ($field['options'] as $key => $text) {
                echo '<option value="' . e($key) . '"' . ($key === $value ? ' selected' : '') . '>' . e($text) . '</option>';
            }
            echo '</select></label>';
            break;
        case 'image':
            // Le champ couvre toute la zone : le glisser-déposer du navigateur fonctionne sans code.
            echo "<fieldset class=\"field\"><legend>$label</legend>$help<div class=\"drop" . ($value ? ' filled' : '') . '">'
                . '<img class="preview"' . ($value ? ' src="' . e(thumbnail($value)) . '"' : ' hidden') . ' alt="Aperçu">'
                . '<span class="drop-text">' . icon('upload') . '<b>' . ($value ? "Remplacer l'image" : 'Choisir une image') . '</b><small>ou la déposer ici</small></span>'
                . "<input type=\"file\" name=\"$name\" accept=\"image/jpeg,image/png,image/webp\" aria-label=\"$plain\"></div>"
                . '<small>JPG, PNG ou WebP, ' . e(str_replace('M', ' Mo', ini_get('upload_max_filesize'))) . ' maximum. Compressée automatiquement.</small>'
                . ($value && empty($field['required']) ? "<label class=\"switch\"><span>Retirer l'image</span><input type=\"checkbox\" name=\"{$name}_remove\"></label>" : '') . '</fieldset>';
            break;
        default:
            $type = in_array($field['type'], ['url', 'date'], true) ? $field['type'] : 'text';
            echo "<label class=\"field\"><span>$label</span>$help<input type=\"$type\" name=\"$name\" maxlength=\"500\" value=\"" . e($value) . '"'
                . ($type === 'url' ? ' placeholder="https://"' : '') . (!empty($field['required']) ? ' required' : '') . '></label>';
    }
}
