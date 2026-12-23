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
npm run lint     # doit passer sans erreur
```

Première fois en local : ouvrir `http://localhost:8080/admin/install.php`, code `installation-locale`. Vite relaie `/api`, `/admin` et `/uploads` vers ce PHP. Sans Docker, le site affiche `default.json`.
`docker compose down -v` efface la base locale.

Pas de tests automatisés. Les formulaires de réservation échouent en local (pas de SMTP). Celui de contact marche : messages visibles sur http://localhost:8025 (fausse boîte mail).
Le build affiche beaucoup d'avertissements Sass de dépréciation (Bootstrap) : sans conséquence.

## Architecture

React 19, Vite 7, react-router 7 (`BrowserRouter`, adresses classiques), i18next, Bootstrap 5 (grille et CSS uniquement, pas son JS). Hébergement mutualisé OVH d'après les commentaires du code.

| Chemin (depuis `src/`) | Rôle |
| --- | --- |
| `src/pages.json` | **Adresse, titre et description SEO de chaque page dans chaque langue.** Sert au routage React, à `app.php` et au sitemap |
| `src/App.jsx` | Associe chaque page de `pages.json` à son composant |
| `src/paths.js` | `usePath()` : adresse d'une page dans la langue courante. À utiliser pour tout lien interne |
| `public/app.php` | En ligne, sert `index.html` avec les balises SEO de la page (et le texte des articles). `.htaccess` y envoie toutes les adresses |
| `public/sitemap.php` | `/sitemap.xml`, articles compris |
| `src/components/ui/PageHero.jsx` | Hero commun des pages intérieures (`title`, `subtitle`, `description`, `image`, `position`) |
| `src/components/ui/Icon.jsx` | Icônes SVG au trait. Pas d'emojis dans le site |
| `src/components/layout/` | Navbar (menu déroulant What's On) et Footer |
| `src/content/` | `useContent()` : contenus du back-office, une liste par module et `tr()` pour les traduire. `default.json` = contenu d'origine, sert de repli et de données initiales |
| `public/api/content.php`, `article.php` | API publique, lecture seule |
| `public/api/inc/richtext.php` | Nettoie le HTML des articles à l'enregistrement (liste blanche de balises) |
| `public/api/inc/modules.php` | **Définition des modules** : tables, formulaires et API en découlent |
| `public/admin/` | Back-office PHP sans framework. `index.php` = logique, `view.php` = affichage et icônes, `admin.css`, `admin.js` = onglets de langue, éditeur, aperçus |
| `public/uploads/` | Images envoyées, converties en WebP (1600px + miniature 480px). Hors Git |
| `src/pages/` | Une page par fichier, beaucoup de styles inline |
| `src/locales/{fr,en,es,de}.json` | Presque tous les textes, **et les données** (chiffres, équipe, cartes, galerie) |
| `src/styles/custom.scss` | Variables Bootstrap, styles globaux |
| `public/send_booking.php`, `public/send_gift.php` | Réservation et bon cadeau : e-mail par PHPMailer |
| `public/send_contact.php` | Formulaire de contact. Accès SMTP dans `api/inc/config.php` (`smtp_*`) |
| `public/images/`, `public/videos/` | Médias servis tels quels, non optimisés |

### Ajouter un module ou un champ

L'ajouter dans `MODULES` (`modules.php`) et dans `default.json`, puis lire `useContent()` dans la page. La base se met à jour seule à la prochaine ouverture du back-office (`sync_schema`) : tables et colonnes manquantes créées, rien de supprimé.

Pour ajouter une page : `pages.json`, `COMPONENTS` dans `App.jsx`, puis le menu et le pied de page.

## Pièges

- **Arrondis globaux** : `custom.scss` applique `border-radius: 30px` à tout élément dont le style *inline* contient `overflow: hidden` ou `border: 1px solid`. Passer par une classe CSS pour y échapper, ou `.no-radius`.
- **Navbar fixe** : sa hauteur est dans `--nav-h`, et `main` est décalé d'autant. Menu complet à partir de 1200px, burger en dessous.
- **Langue** : elle vient de l'adresse (`/en/...`), jamais du navigateur. `/` est toujours en français.
- Les anciennes adresses `/#/...` sont converties par `src/legacyUrls.js`, à garder en premier import de `main.jsx`.
- Le site doit être à la racine du domaine. `npm run dev` n'utilise ni `app.php` ni `.htaccess` : pour tester le SEO, servir `dist/` avec Apache et PHP.
- Ne pas passer `App` en import dynamique : le site resterait blanc si Google Fonts est bloqué.
- Textes en dur, non traduits : Mentions légales, modale bon cadeau.
- Page Réservation : simple redirection vers le formulaire de la page Expéditions.
- Clés inutilisées dans les locales : `booking.*`, `*.meta`, `research.nav`, `research.results.highlights`…

## Problèmes connus, non corrigés

1. Formulaire de contact : corrigé dans le code (`send_contact.php`), **pas encore en ligne** ni testé avec la vraie messagerie OVH.
2. Limite anti-spam désactivée (TODO) dans `send_booking.php`.
3. Identifiants SMTP vides dans le repo : ils n'existent sans doute que sur le serveur. Ne pas écraser les PHP en ligne, ne pas committer les identifiants.
4. Photos de fond très lourdes (`rescue-boat.jpg`, `marcos-stats-bg.jpg`, `waves-bg.jpg`, `observation-hero.jpg`… 2 à 4 Mo). Les images de Recherche sont passées en WebP ; les PNG d'origine ne servent plus.
5. Mentions légales : le téléphone de l'hébergeur manque ; texte en français seulement.
6. Polices chargées depuis Google Fonts : à héberger soi-même (RGPD, bloqueurs).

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

**Mise en ligne** : créer la base MySQL chez OVH ; copier `config.example.php` en `config.php` sur le serveur et le remplir (base, `smtp_*` repris du `send_booking.php` du serveur, `install_token` d'au moins 12 caractères) ; envoyer le build **sans écraser** les données et les fichiers propres au serveur : `secsec/`, `send_booking.php`, `send_gift.php`, `uploads/`, `api/inc/config.php` ; ouvrir `/admin/install.php`. Vérifier que `/api/inc/seed.json` répond 403, que PHP a GD avec WebP, et que `uploads/` est accessible en écriture.

### 4. Cartes de Recherche et Sauvetage, galerie de Sensibilisation — développées le 23 décembre 2026
### 5. Actualités, LinkedIn, Publications, adresses classiques et SEO — développés le 23 décembre 2026
Articles : brouillon, masqué, programmé, date de fin. Pas d'images dans le corps du texte (image principale seulement). Les posts LinkedIn sont des cartes avec lien, sans module LinkedIn intégré (cookies).
Après la mise en ligne : vérifier `/en/rescue`, une adresse inconnue (404) et `/sitemap.xml`, puis déclarer le sitemap dans la Search Console. Si le serveur a déjà un `.htaccess` à la racine, fusionner les deux.

### 6. Finitions — en cours
- [x] Hébergeur ajouté aux mentions légales
- [x] Débordements vérifiés sur toutes les pages, 4 langues, de 320 à 1920px (navigateur simulé)
- [ ] Vérification sur de vrais téléphones et tablettes

### Habillage du back-office — refait le 23 décembre 2026
Menu latéral par page du site, onglets de langue avec repère des traductions manquantes, aperçu des images. PHP conservé : shadcn/ui a été écarté (il aurait fallu tout refaire en React).

### Choix faits par défaut, à confirmer
- Page nommée « Membres » ; API sur le même hébergement que le site
- Français obligatoire, les autres langues se replient dessus
- Un seul niveau de droits : chaque compte gère tout
- Icônes dessinées plutôt que simple retrait des emojis

### Questions à poser à l'association
- Hero « Réservation » : que veut dire la demande ? Celui de l'accueil, ou une vraie page Réservation ? **Rien de fait en attendant.**
- « Cartes vertes à onglets » (Sauvetage) : que doit contenir chaque onglet ? **Pas d'onglets en attendant**, les 4 cartes sont éditables.
- Mentions légales : autres points à revoir que l'hébergeur ?
