// Éditeur d'article : uniquement les styles que le site sait afficher.
// Le serveur refait le tri à l'enregistrement (api/inc/richtext.php).
const TOOLS = [
  ['Titre', 'formatBlock', 'h2'],
  ['Sous-titre', 'formatBlock', 'h3'],
  ['Texte', 'formatBlock', 'p'],
  ['Gras', 'bold'],
  ['Italique', 'italic'],
  ['Liste', 'insertUnorderedList'],
  ['Liste numérotée', 'insertOrderedList'],
  ['Citation', 'formatBlock', 'blockquote'],
  ['Lien', 'link'],
  ['Retirer le lien', 'unlink'],
];

document.execCommand('defaultParagraphSeparator', false, 'p');

document.querySelectorAll('textarea.rich').forEach(textarea => {
  const editor = document.createElement('div');
  editor.className = 'rich-editor';
  editor.contentEditable = 'true';
  editor.lang = textarea.lang;
  editor.setAttribute('role', 'textbox');
  editor.setAttribute('aria-multiline', 'true');
  editor.setAttribute('aria-label', textarea.getAttribute('aria-label'));
  editor.innerHTML = textarea.value || '<p><br></p>'; // déjà nettoyé par le serveur

  const sync = () => { textarea.value = editor.innerHTML; };
  editor.addEventListener('input', sync);
  editor.addEventListener('paste', event => {
    event.preventDefault();
    document.execCommand('insertText', false, event.clipboardData.getData('text/plain'));
  });

  const toolbar = document.createElement('div');
  toolbar.className = 'rich-toolbar';
  TOOLS.forEach(([label, command, value]) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    button.addEventListener('mousedown', event => event.preventDefault()); // garde la sélection
    button.addEventListener('click', () => {
      editor.focus();
      if (command === 'link') {
        const url = prompt('Adresse du lien (sélectionnez d\'abord le texte) :', 'https://');
        if (url) document.execCommand('createLink', false, url);
      } else {
        document.execCommand(command, false, value);
      }
      sync();
    });
    toolbar.append(button);
  });

  textarea.hidden = true;
  textarea.before(toolbar, editor);
});
