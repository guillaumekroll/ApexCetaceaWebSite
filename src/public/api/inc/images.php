<?php
declare(strict_types=1);

const UPLOAD_DIR = __DIR__ . '/../../uploads';
const IMAGE_SIZE = 1600;
const THUMB_SIZE = 480;

/**
 * Réencode l'image envoyée en WebP (grand format + miniature « -thumb ») et renvoie son adresse.
 * Le réencodage supprime aussi les métadonnées, dont la position GPS des photos.
 */
function store_image(array $file): string
{
    if ($file['error'] !== UPLOAD_ERR_OK) {
        throw new InvalidArgumentException(in_array($file['error'], [UPLOAD_ERR_INI_SIZE, UPLOAD_ERR_FORM_SIZE], true)
            ? 'Image trop lourde pour le serveur (maximum ' . ini_get('upload_max_filesize') . ').'
            : "L'envoi de l'image a échoué, réessayez.");
    }
    $info = is_uploaded_file($file['tmp_name']) ? @getimagesize($file['tmp_name']) : false;
    if (!$info || !in_array($info[2], [IMAGETYPE_JPEG, IMAGETYPE_PNG, IMAGETYPE_WEBP], true)) {
        throw new InvalidArgumentException('Format non accepté : utilisez une image JPG, PNG ou WebP.');
    }
    if ($info[0] * $info[1] > 50_000_000) {
        throw new InvalidArgumentException('Image trop grande : 50 mégapixels maximum.');
    }

    ini_set('memory_limit', '512M');
    $image = @imagecreatefromstring(file_get_contents($file['tmp_name']));
    if (!$image) {
        throw new InvalidArgumentException('Image illisible.');
    }
    imagepalettetotruecolor($image);

    // Les téléphones enregistrent souvent la photo couchée, avec une consigne de rotation.
    if ($info[2] === IMAGETYPE_JPEG && function_exists('exif_read_data')) {
        $angle = [3 => 180, 6 => -90, 8 => 90][@exif_read_data($file['tmp_name'])['Orientation'] ?? 0] ?? 0;
        $image = $angle ? imagerotate($image, $angle, 0) : $image;
    }

    $name = bin2hex(random_bytes(12));
    save_webp($image, IMAGE_SIZE, "$name.webp");
    save_webp($image, THUMB_SIZE, "$name-thumb.webp");
    return "/uploads/$name.webp";
}

function save_webp(GdImage $image, int $max, string $filename): void
{
    [$w, $h] = [imagesx($image), imagesy($image)];
    $ratio = min(1, $max / max($w, $h));
    [$nw, $nh] = [max(1, (int) round($w * $ratio)), max(1, (int) round($h * $ratio))];
    $resized = imagecreatetruecolor($nw, $nh);
    imagealphablending($resized, false);
    imagesavealpha($resized, true);
    imagecopyresampled($resized, $image, 0, 0, 0, 0, $nw, $nh, $w, $h);
    if (!imagewebp($resized, UPLOAD_DIR . '/' . $filename, 82)) {
        throw new RuntimeException("Écriture impossible dans uploads/ : $filename");
    }
}

/** Ne supprime que les images envoyées depuis le back-office, jamais celles du site. */
function delete_image(string $path): void
{
    if (preg_match('#^/uploads/([0-9a-f]{24})\.webp$#', $path, $m)) {
        @unlink(UPLOAD_DIR . "/$m[1].webp");
        @unlink(UPLOAD_DIR . "/$m[1]-thumb.webp");
    }
}

function thumbnail(string $path): string
{
    return preg_replace('#^(/uploads/[0-9a-f]{24})\.webp$#', '$1-thumb.webp', $path);
}
