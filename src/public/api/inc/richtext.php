<?php
declare(strict_types=1);

// Balises autorisées dans les articles : celles que le style du site sait afficher.
const RICH_TAGS = ['p', 'h2', 'h3', 'strong', 'em', 'ul', 'ol', 'li', 'blockquote', 'br', 'a'];
const RICH_ALIASES = ['b' => 'strong', 'i' => 'em', 'div' => 'p', 'h1' => 'h2', 'h4' => 'h3', 'h5' => 'h3', 'h6' => 'h3'];

/** Reconstruit le HTML en ne gardant que les balises autorisées, sans attribut hormis le lien des <a>. */
function clean_html(string $html): string
{
    if (trim($html) === '') {
        return '';
    }
    $body = Dom\HTMLDocument::createFromString("<!doctype html><meta charset=utf-8><body>$html", LIBXML_NOERROR)->body;
    $clean = preg_replace('#<(p|h2|h3|li|blockquote)>(\s|\x{00A0}|<br>)*</\1>#u', '', clean_children($body));
    return trim($clean);
}

function clean_children(Dom\Node $parent): string
{
    $out = '';
    foreach ($parent->childNodes as $node) {
        if ($node instanceof Dom\Text) {
            $out .= htmlspecialchars($node->data, ENT_QUOTES);
            continue;
        }
        if (!$node instanceof Dom\Element) {
            continue;
        }
        $tag = strtolower($node->localName);
        $tag = RICH_ALIASES[$tag] ?? $tag;
        if (in_array($tag, ['script', 'style', 'template', 'iframe', 'object', 'svg', 'math', 'title'], true)) {
            continue;
        }
        $inner = clean_children($node);
        if (!in_array($tag, RICH_TAGS, true)) {
            $out .= $inner;
        } elseif ($tag === 'br') {
            $out .= '<br>';
        } elseif ($tag === 'a') {
            $href = trim($node->getAttribute('href') ?? '');
            $out .= preg_match('#^(https?://|mailto:|/(?!/))#i', $href) ? '<a href="' . htmlspecialchars($href, ENT_QUOTES) . '">' . $inner . '</a>' : $inner;
        } else {
            $out .= "<$tag>$inner</$tag>";
        }
    }
    return $out;
}
