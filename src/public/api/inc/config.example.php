<?php
// À copier en config.php SUR LE SERVEUR uniquement (jamais dans le repo), avec les accès MySQL d'OVH.
return [
    'db_host'       => 'xxxx.mysql.db',
    'db_name'       => '',
    'db_user'       => '',
    'db_password'   => '',
    'site_url'      => 'https://apex-cetacea.com',
    // Mot de passe à usage unique, demandé par /admin/install.php pour créer le premier compte.
    'install_token' => '',
];
