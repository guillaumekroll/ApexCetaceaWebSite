<?php
// Description des modules éditables. Tout en découle : tables, formulaires d'admin et API.
// Types : text, i18n, i18n_long, url, bool, select, image.
// Chaque table a en plus : id, position (ordre d'affichage), visible.
const MODULES = [
    'stats' => [
        'title' => 'Chiffres',
        'help'  => 'Un chiffre modifié ici change sur toutes les pages cochées, dans toutes les langues.',
        'fields' => [
            'value'       => ['type' => 'text', 'label' => 'Valeur', 'required' => true, 'help' => 'Ex. : 34 ou +600'],
            'unit'        => ['type' => 'text', 'label' => 'Unité', 'help' => 'Facultatif, affichée après la valeur. Ex. : h, km'],
            'label'       => ['type' => 'i18n', 'label' => 'Libellé', 'required' => true],
            'on_home'     => ['type' => 'bool', 'label' => 'Afficher sur Accueil'],
            'on_research' => ['type' => 'bool', 'label' => 'Afficher sur Recherche'],
            'on_rescue'   => ['type' => 'bool', 'label' => 'Afficher sur Sauvetage'],
        ],
    ],
    'partners' => [
        'title' => 'Partenaires',
        'fields' => [
            'name'              => ['type' => 'i18n', 'label' => 'Nom', 'required' => true],
            'logo'              => ['type' => 'image', 'label' => 'Logo'],
            'url'               => ['type' => 'url', 'label' => 'Site web', 'help' => 'Rend le partenaire cliquable'],
            'category'          => ['type' => 'select', 'label' => 'Catégorie', 'help' => 'Pour votre classement, non affichée sur le site', 'options' => [
                'institutions' => 'Institutions', 'science' => 'Science', 'associations' => 'Associations et organismes',
                'education' => 'Éducation', 'partenaires' => 'Entreprises et autres',
            ]],
            'subcategory'       => ['type' => 'i18n', 'label' => 'Sous-catégorie', 'help' => 'Facultatif, affichée sous le nom'],
            'on_partners_page'  => ['type' => 'bool', 'label' => 'Afficher sur la page Partenaires', 'default' => true],
            'is_scientific'     => ['type' => 'bool', 'label' => 'Partenaire scientifique', 'help' => 'Affiché aussi sur la page Recherche'],
            'is_operational'    => ['type' => 'bool', 'label' => 'Réseau opérationnel', 'help' => 'Affiché aussi sur la page Sauvetage'],
            'operational_label' => ['type' => 'i18n', 'label' => 'Nom sur la page Sauvetage', 'help' => 'Facultatif, remplace le nom. Ex. : BDMLR – cétacés & pinnipèdes'],
        ],
    ],
    'members' => [
        'title' => 'Équipage et membres',
        'fields' => [
            'name'     => ['type' => 'text', 'label' => 'Nom', 'required' => true],
            'photo'    => ['type' => 'image', 'label' => 'Photo', 'help' => 'Format portrait conseillé'],
            'role'     => ['type' => 'i18n', 'label' => 'Rôle', 'required' => true],
            'bio'      => ['type' => 'i18n_long', 'label' => 'Présentation'],
            'on_board' => ['type' => 'bool', 'label' => 'À bord', 'help' => 'Affiché dans « Notre équipage » sur la page Expéditions'],
        ],
    ],
];

function column_type(string $type): string
{
    return match ($type) {
        'i18n', 'i18n_long' => 'JSON NOT NULL',
        'bool'              => 'TINYINT(1) NOT NULL DEFAULT 0',
        default             => "VARCHAR(500) NOT NULL DEFAULT ''",
    };
}

/** Crée les tables manquantes. */
function create_tables(): void
{
    foreach (MODULES as $table => $module) {
        $columns = '';
        foreach ($module['fields'] as $name => $field) {
            $columns .= "`$name` " . column_type($field['type']) . ', ';
        }
        db()->exec("CREATE TABLE IF NOT EXISTS `$table` (id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY, $columns
            position INT NOT NULL DEFAULT 0, visible TINYINT(1) NOT NULL DEFAULT 1) DEFAULT CHARSET=utf8mb4");
    }
    db()->exec('CREATE TABLE IF NOT EXISTS users (id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
        email VARCHAR(190) NOT NULL UNIQUE, password_hash VARCHAR(255) NOT NULL) DEFAULT CHARSET=utf8mb4');
    db()->exec('CREATE TABLE IF NOT EXISTS login_attempts (ip_hash CHAR(64) NOT NULL,
        attempted_at DATETIME NOT NULL, INDEX (ip_hash, attempted_at)) DEFAULT CHARSET=utf8mb4');
}

/** Remplit les tables vides avec le contenu d'origine du site. */
function seed_tables(): void
{
    $seed = json_decode(file_get_contents(getenv('SEED_FILE') ?: __DIR__ . '/seed.json'), true, flags: JSON_THROW_ON_ERROR);
    foreach (MODULES as $table => $module) {
        if (query("SELECT COUNT(*) FROM `$table`")->fetchColumn() > 0) {
            continue;
        }
        foreach ($seed[$table] ?? [] as $i => $row) {
            save_item($table, null, $row + ['position' => $i + 1, 'visible' => 1]);
        }
    }
}

/** Les noms de colonnes viennent de MODULES, jamais de l'utilisateur. */
function save_item(string $table, ?int $id, array $values): int
{
    $values = array_map(fn($v) => is_array($v) ? json_encode($v, JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR) : $v, $values);
    $set = implode(', ', array_map(fn($c) => "`$c` = ?", array_keys($values)));
    if ($id !== null) {
        query("UPDATE `$table` SET $set WHERE id = ?", [...array_values($values), $id]);
        return $id;
    }
    query("INSERT INTO `$table` SET $set", array_values($values));
    return (int) db()->lastInsertId();
}

function decode_row(string $table, array $row): array
{
    foreach (MODULES[$table]['fields'] as $name => $field) {
        if (str_starts_with($field['type'], 'i18n')) {
            $row[$name] = json_decode($row[$name], true) ?: [];
        } elseif ($field['type'] === 'bool') {
            $row[$name] = (int) $row[$name];
        }
    }
    return $row;
}
