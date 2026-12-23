<?php
// À copier en config.php SUR LE SERVEUR uniquement (jamais dans le repo), avec les accès MySQL d'OVH.
return [
    'db_host'       => 'xxxx.mysql.db',
    'db_name'       => '',
    'db_user'       => '',
    'db_password'   => '',
    'site_url'      => 'https://apex-cetacea.com',
    // Envoi du formulaire de contact : mêmes accès que dans send_booking.php sur le serveur.
    'smtp_host'     => '',
    'smtp_port'     => '465',
    'smtp_user'     => '',
    'smtp_password' => '',
    // Mot de passe à usage unique, demandé par /admin/install.php pour créer le premier compte.
    'install_token' => '',
];
