<?php
// Description des modules éditables. Tout en découle : tables, formulaires d'admin et API.
// Types : text, i18n, i18n_long, i18n_rich, url, bool, select, image, date, slug.
// Chaque table a en plus : id, position (ordre d'affichage), visible.
// Options d'un module : « group » et « icon » = menu du back-office (icônes dans admin/view.php), « name » = champ servant de titre dans la liste, « order » = tri imposé (sinon manuel).
// Champ « private » : jamais envoyé par l'API publique.
const MODULES = [
    'stats' => [
        'title' => 'Chiffres',
        'group' => 'Général',
        'icon'  => 'chart',
        'name'  => 'label',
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
        'group' => 'Général',
        'icon'  => 'link',
        'name'  => 'name',
        'help'  => 'Les cases à cocher de chaque fiche décident des pages où le partenaire apparaît.',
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
        'group' => 'Général',
        'icon'  => 'users',
        'name'  => 'name',
        'help'  => 'Tous les membres sont sur la page Membres ; ceux « À bord » aussi sur Expéditions.',
        'fields' => [
            'name'     => ['type' => 'text', 'label' => 'Nom', 'required' => true],
            'photo'    => ['type' => 'image', 'label' => 'Photo', 'help' => 'Format portrait conseillé'],
            'role'     => ['type' => 'i18n', 'label' => 'Rôle', 'required' => true],
            'bio'      => ['type' => 'i18n_long', 'label' => 'Présentation'],
            'on_board' => ['type' => 'bool', 'label' => 'À bord', 'help' => 'Affiché dans « Notre équipage » sur la page Expéditions'],
        ],
    ],
    'articles' => [
        'title' => 'Articles',
        'group' => 'Actualités',
        'icon'  => 'news',
        'name'  => 'title',
        'order' => 'publish_from DESC, id DESC',
        'help'  => 'Un article apparaît sur le site s\'il est « Publié », visible, et entre ses dates de début et de fin.',
        'fields' => [
            'title'           => ['type' => 'i18n', 'label' => 'Titre', 'required' => true],
            'status'          => ['type' => 'select', 'label' => 'État', 'private' => true, 'options' => ['draft' => 'Brouillon', 'published' => 'Publié']],
            'publish_from'    => ['type' => 'date', 'label' => 'Date de publication', 'required' => true, 'help' => 'Une date future programme l\'article'],
            'publish_until'   => ['type' => 'date', 'label' => 'Retirer après le', 'private' => true, 'help' => 'Facultatif'],
            'image'           => ['type' => 'image', 'label' => 'Image principale', 'help' => 'Format paysage conseillé'],
            'excerpt'         => ['type' => 'i18n_long', 'label' => 'Résumé', 'help' => 'Affiché dans la liste des actualités et en tête de l\'article'],
            'body'            => ['type' => 'i18n_rich', 'label' => 'Texte'],
            'slug'            => ['type' => 'slug', 'label' => 'Adresse', 'from' => 'title', 'help' => 'Laisser vide pour la créer depuis le titre. Ne plus la changer une fois l\'article partagé'],
            'seo_title'       => ['type' => 'i18n', 'label' => 'Titre pour Google', 'help' => 'Facultatif, remplace le titre. Environ 50 caractères'],
            'seo_description' => ['type' => 'i18n_long', 'label' => 'Description pour Google', 'help' => 'Facultatif, remplace le résumé. Environ 150 caractères'],
        ],
    ],
    'linkedin_posts' => [
        'title' => 'Posts LinkedIn',
        'group' => 'Actualités',
        'icon'  => 'share',
        'name'  => 'author',
        'help'  => 'Posts mis en avant sur la page Actualités.',
        'fields' => [
            'author'    => ['type' => 'text', 'label' => 'Auteur', 'required' => true],
            'url'       => ['type' => 'url', 'label' => 'Lien du post', 'required' => true, 'domain' => 'linkedin.com', 'help' => 'Sur LinkedIn : menu ⋯ du post, « Copier le lien »'],
            'text'      => ['type' => 'i18n_long', 'label' => 'Extrait', 'required' => true],
            'image'     => ['type' => 'image', 'label' => 'Image'],
            'posted_on' => ['type' => 'date', 'label' => 'Date du post'],
        ],
    ],
    'research_cards' => [
        'title' => 'Données collectées',
        'group' => 'Recherche',
        'icon'  => 'layers',
        'name'  => 'title',
        'help'  => 'Cartes « Les données collectées » de la page Recherche.',
        'fields' => [
            'title' => ['type' => 'i18n', 'label' => 'Titre', 'required' => true],
            'text'  => ['type' => 'i18n_long', 'label' => 'Texte'],
            'image' => ['type' => 'image', 'label' => 'Image'],
        ],
    ],
    'publications' => [
        'title' => 'Publications',
        'group' => 'Recherche',
        'icon'  => 'book',
        'name'  => 'title',
        'help'  => 'Tant que la liste est vide, le site affiche « À venir ».',
        'fields' => [
            'title'   => ['type' => 'text', 'label' => 'Titre', 'required' => true],
            'authors' => ['type' => 'text', 'label' => 'Auteurs'],
            'journal' => ['type' => 'text', 'label' => 'Revue ou conférence'],
            'year'    => ['type' => 'text', 'label' => 'Année'],
            'url'     => ['type' => 'url', 'label' => 'Lien'],
        ],
    ],
    'certifications' => [
        'title' => 'Équipe certifiée',
        'group' => 'Sauvetage',
        'icon'  => 'award',
        'name'  => 'title',
        'help'  => 'Cartes « Une équipe certifiée » de la page Sauvetage.',
        'fields' => [
            'title' => ['type' => 'i18n', 'label' => 'Titre', 'required' => true],
            'text'  => ['type' => 'i18n_long', 'label' => 'Texte'],
        ],
    ],
    'interventions' => [
        'title' => 'Interventions',
        'group' => 'Sauvetage',
        'icon'  => 'buoy',
        'name'  => 'title',
        'help'  => 'Cartes « Interventions marquantes » de la page Sauvetage.',
        'fields' => [
            'title' => ['type' => 'i18n', 'label' => 'Titre', 'required' => true],
            'text'  => ['type' => 'i18n_long', 'label' => 'Texte'],
            'image' => ['type' => 'image', 'label' => 'Image'],
        ],
    ],
    'gallery' => [
        'title' => 'Galerie',
        'group' => 'Sensibilisation',
        'icon'  => 'image',
        'name'  => 'caption',
        'help'  => 'Photos « Nos actions en images » de la page Sensibilisation.',
        'fields' => [
            'image'   => ['type' => 'image', 'label' => 'Image', 'required' => true],
            'caption' => ['type' => 'i18n', 'label' => 'Légende', 'help' => 'Facultatif'],
        ],
    ],
];

function column_type(string $type): string
{
    return match ($type) {
        'i18n', 'i18n_long', 'i18n_rich' => 'JSON NOT NULL',
        'date'              => 'DATE NULL',
        'bool'              => 'TINYINT(1) NOT NULL DEFAULT 0',
        default             => "VARCHAR(500) NOT NULL DEFAULT ''",
    };
}

/** Met la base au niveau de MODULES : crée tables et colonnes manquantes. Ne supprime et n'écrase jamais rien. */
function sync_schema(): void
{
    db()->exec('CREATE TABLE IF NOT EXISTS users (id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
        email VARCHAR(190) NOT NULL UNIQUE, password_hash VARCHAR(255) NOT NULL) DEFAULT CHARSET=utf8mb4');
    db()->exec('CREATE TABLE IF NOT EXISTS login_attempts (ip_hash CHAR(64) NOT NULL,
        attempted_at DATETIME NOT NULL, INDEX (ip_hash, attempted_at)) DEFAULT CHARSET=utf8mb4');

    $existing = [];
    foreach (query('SELECT TABLE_NAME AS t, COLUMN_NAME AS c FROM information_schema.COLUMNS WHERE TABLE_SCHEMA = DATABASE()') as $row) {
        $existing[$row['t']][] = $row['c'];
    }
    foreach (MODULES as $table => $module) {
        $columns = array_map(fn($field) => column_type($field['type']), $module['fields']);
        if (!isset($existing[$table])) {
            $sql = implode(', ', array_map(fn($name, $type) => "`$name` $type", array_keys($columns), $columns));
            db()->exec("CREATE TABLE `$table` (id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY, $sql,
                position INT NOT NULL DEFAULT 0, visible TINYINT(1) NOT NULL DEFAULT 1) DEFAULT CHARSET=utf8mb4");
            seed_table($table);
            continue;
        }
        foreach (array_diff_key($columns, array_flip($existing[$table])) as $name => $type) {
            db()->exec("ALTER TABLE `$table` ADD `$name` $type");
        }
    }
}

/** Remplit une table neuve avec le contenu d'origine du site. */
function seed_table(string $table): void
{
    static $seed = null;
    $seed ??= json_decode(file_get_contents(getenv('SEED_FILE') ?: __DIR__ . '/seed.json'), true, flags: JSON_THROW_ON_ERROR);
    foreach ($seed[$table] ?? [] as $i => $row) {
        save_item($table, null, $row + ['position' => $i + 1, 'visible' => 1]);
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
        if (!array_key_exists($name, $row)) {
            continue;
        }
        if (str_starts_with($field['type'], 'i18n')) {
            $row[$name] = json_decode($row[$name], true) ?: [];
        } elseif ($field['type'] === 'bool') {
            $row[$name] = (int) $row[$name];
        }
    }
    return $row;
}

/** Lignes visibles d'un module, prêtes pour le site public. Sans les textes longs, sauf si $full. */
function public_items(string $table, bool $full = false, string $where = '1', array $params = []): array
{
    $module = MODULES[$table];
    $columns = array_keys(array_filter($module['fields'], fn($f) => empty($f['private']) && ($full || $f['type'] !== 'i18n_rich')));
    if ($table === 'articles') {
        $today = date('Y-m-d');
        $where .= " AND status = 'published' AND publish_from <= '$today' AND (publish_until IS NULL OR publish_until >= '$today')";
    }
    $rows = query('SELECT id, `' . implode('`, `', $columns) . "` FROM `$table` WHERE visible = 1 AND $where ORDER BY " . ($module['order'] ?? 'position, id'), $params);
    return array_map(fn($row) => decode_row($table, $row), $rows->fetchAll());
}

function find_article(string $slug): ?array
{
    return public_items('articles', true, 'slug = ?', [$slug])[0] ?? null;
}
