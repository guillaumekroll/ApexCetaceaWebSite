# Site Apex Cetacea — état du projet

Site public de l'association Apex Cetacea (apex-cetacea.com) : expéditions, recherche, sauvetage de cétacés à Capbreton.
Le repo est **public** : aucun secret ni faille ouverte dans ce fichier, les mettre dans `CLAUDE.local.md` (hors Git).
Ce fichier sert de point de reprise : **le mettre à jour à la fin de chaque chantier** (section « Avancement »).

## Commandes

L'application est dans `src/` (donc le code React est dans `src/src/`).

```bash
cd src
npm ci
npm run dev      # http://localhost:5173
docker compose up -d   # PHP + MySQL locaux (facultatif) → back-office : http://localhost:8080/admin/
npm run build    # → src/dist/, à déposer sur l'hébergement
npm run lint     # 3 erreurs + 1 warning connus, antérieurs au chantier (Footer, Navbar, Booking)
```

Première fois en local : ouvrir `http://localhost:8080/admin/install.php`, code `installation-locale`. Vite relaie `/api`, `/admin` et `/uploads` vers ce PHP. Sans Docker, le site affiche `default.json`.
`docker compose down -v` efface la base locale.

Pas de tests automatisés. Les formulaires de réservation échouent en local (pas de SMTP).
Le build affiche beaucoup d'avertissements Sass de dépréciation (Bootstrap) : sans conséquence.

## Architecture

React 19, Vite 7, react-router 7 (`HashRouter`), i18next, Bootstrap 5 (grille et CSS uniquement, pas son JS). Hébergement mutualisé OVH d'après les commentaires du code.

| Chemin (depuis `src/`) | Rôle |
| --- | --- |
| `src/App.jsx` | Toutes les routes, une par page **et par langue** |
| `src/paths.js` | `usePath()` : adresse d'une page dans la langue courante. À utiliser pour tout lien interne |
| `src/components/ui/PageHero.jsx` | Hero commun des pages intérieures (`title`, `subtitle`, `description`, `image`, `position`) |
| `src/components/ui/Icon.jsx` | Icônes SVG au trait. Pas d'emojis dans le site |
| `src/components/layout/` | Navbar (menu déroulant What's On) et Footer |
| `src/content/` | `useContent()` : contenus du back-office (`stats`, `partners`, `members`) et `tr()` pour les traduire. `default.json` = contenu d'origine, sert de repli et de données initiales |
| `public/api/content.php` | API publique, lecture seule |
| `public/api/inc/modules.php` | **Définition des modules** : tables, formulaires et API en découlent |
| `public/admin/` | Back-office PHP sans framework : connexion, liste, édition, comptes |
| `public/uploads/` | Images envoyées, converties en WebP (1600px + miniature 480px). Hors Git |
| `src/pages/` | Une page par fichier, beaucoup de styles inline |
| `src/locales/{fr,en,es,de}.json` | Presque tous les textes, **et les données** (chiffres, équipe, cartes, galerie) |
| `src/styles/custom.scss` | Variables Bootstrap, styles globaux |
| `public/send_booking.php`, `public/send_gift.php` | Réservation et bon cadeau : e-mail par PHPMailer |
| `public/images/`, `public/videos/` | Médias servis tels quels, non optimisés |

### Ajouter un module

Ajouter une entrée dans `MODULES` (`modules.php`), ses données dans `default.json`, puis lire `useContent()` dans la page. Les tables ne sont créées qu'à l'installation : si la base existe déjà, créer la table ou la colonne à la main (pas encore de système de migration).

### Où sont les contenus restant à rendre éditables

| Futur module | Source actuelle |
| --- | --- |
| Cartes | `research.data.axes`, `rescue.certifications.items`, `rescue.interventions.items`. Images en dur dans les pages, associées **par position** |
| Galerie | `education.carousel.slides` |
| Publications | `research.results.publications.items` |

## Pièges

- **Arrondis globaux** : `custom.scss` applique `border-radius: 30px` à tout élément dont le style *inline* contient `overflow: hidden` ou `border: 1px solid`. Passer par une classe CSS pour y échapper, ou `.no-radius`.
- **Navbar fixe** : sa hauteur est dans `--nav-h`, et `main` est décalé d'autant. Menu complet à partir de 1200px, burger en dessous.
- **Langue** : elle vient du `localStorage` puis du navigateur, **pas de l'URL**. Ouvrir `#/en/...` avec un navigateur français affiche la page en français.
- Changer de langue renvoie toujours à l'accueil.
- Navbar et Footer ont encore en partie leurs propres tables de liens, en plus de `paths.js` et des routes : ajouter une page impose de modifier les quatre.
- Pas de route 404 : une adresse inconnue affiche une page vide.
- Textes en dur, non traduits : Mentions légales, page Actualités, modale bon cadeau.
- Page Réservation : simple redirection vers le formulaire de la page Expéditions.
- Clés inutilisées dans les locales : `booking.*`, `*.meta`, `research.nav`, `research.results.highlights`…

## Problèmes connus, non corrigés

1. **Le formulaire de contact n'envoie rien** : `Contact.jsx` affiche « succès » sans aucun envoi.
2. Limite anti-spam désactivée (TODO) dans `send_booking.php`.
3. Identifiants SMTP vides dans le repo : ils n'existent sans doute que sur le serveur. Ne pas écraser les PHP en ligne, ne pas committer les identifiants.
4. Images très lourdes, notamment `research-observation.png` (11 Mo) et trois autres PNG de Recherche (3 à 5 Mo).
5. Mentions légales : hébergeur « À définir ».

## Avancement (brief du 4 décembre 2026)

### 1. Stabilisation — fait le 23 décembre 2026, à valider sur de vrais appareils
- [x] Hero d'accueil : vidéo en plein fond, texte par-dessus, image d'attente, version légère sous 768px
- [x] Hero commun sur toutes les pages intérieures sauf Mentions légales (qui n'en a pas)
- [x] Menu et sélecteur de langues sur une ligne, vérifiés dans les 4 langues
- [x] Emojis remplacés par des icônes dessinées
- [x] Débordements mobiles, image Entraînement réduite
- [x] Liens EN / ES / DE cassés (menaient à une page vide)

La vidéo du hero (`hero-loop.mp4`, `hero-loop-mobile.mp4`, `hero-poster.jpg`) est un montage de 8 s tiré de `hero.mp4`, dont les plans portent des bandes noires, des sous-titres et des cartons de texte. `hero.mp4` (21 Mo) n'est plus affiché mais reste dans le repo.

### 2. Socle du back-office — développé le 23 décembre 2026, pas encore en ligne
### 3. Chiffres, Partenaires, Équipage, page Membres — développés le 23 décembre 2026, pas encore en ligne
Les chiffres différaient selon la langue : les valeurs françaises ont été retenues partout.
Reste à saisir : les liens des partenaires et les autres membres (seules 3 fiches existent).

**Mise en ligne** : créer la base MySQL chez OVH ; copier `config.example.php` en `config.php` sur le serveur et le remplir (avec un `install_token` d'au moins 12 caractères) ; envoyer le build **sans écraser** les données et les fichiers propres au serveur : `secsec/`, `send_*.php`, `uploads/`, `api/inc/config.php` ; ouvrir `/admin/install.php`. Vérifier que `/api/inc/seed.json` répond 403, que PHP a GD avec WebP, et que `uploads/` est accessible en écriture.

### 4. Cartes de contenu, galerie — à faire
### 5. Actualités, SEO, LinkedIn, Publications — à faire
### 6. Mentions légales, vérification finale — à faire

### Choix faits par défaut, à confirmer
- Page nommée « Membres » ; API sur le même hébergement que le site
- Français obligatoire, les autres langues se replient dessus
- Un seul niveau de droits : chaque compte gère tout
- Icônes dessinées plutôt que simple retrait des emojis

### Décisions en attente
- Hero « Réservation » : celui de l'accueil ou une vraie page ?
- Passage des adresses `#/` aux adresses classiques : quand ? (nécessaire avant les Actualités)
- Mentions légales : points à revoir
