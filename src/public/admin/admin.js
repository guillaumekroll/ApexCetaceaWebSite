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

  const sync = () => {
    textarea.value = editor.textContent.trim() ? editor.innerHTML : '';
    textarea.dispatchEvent(new Event('input', { bubbles: true }));
  };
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
    button.dataset.tool = value ?? command;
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

  const box = document.createElement('div');
  box.className = 'rich-box';
  box.append(toolbar, editor);
  textarea.hidden = true;
  textarea.before(box);
});

// Onglets de langue, avec un repère sur les traductions manquantes
document.querySelectorAll('.lang-tabs').forEach(tabs => {
  const form = tabs.closest('form');
  const buttons = [...tabs.querySelectorAll('button')];
  const show = lang => {
    form.dataset.lang = lang;
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.tab === lang)));
  };
  const markMissing = () => buttons.forEach(button => {
    const missing = [...form.querySelectorAll('.i18n')].some(field => {
      const text = lang => field.querySelector(`[name$="[${lang}]"]`).value.trim();
      return text('fr') && !text(button.dataset.tab);
    });
    button.classList.toggle('missing', missing);
    button.title = missing ? 'Traduction incomplète' : '';
  });

  buttons.forEach(button => button.addEventListener('click', () => show(button.dataset.tab)));
  form.addEventListener('input', markMissing);
  // Champ obligatoire vide dans un onglet caché : on l'affiche, sinon le navigateur bloque sans rien dire
  form.addEventListener('invalid', event => {
    const lang = event.target.closest('[data-lang]')?.dataset.lang;
    if (lang && event.target.closest('.i18n')) show(lang);
  }, true);

  tabs.hidden = false;
  form.classList.add('tabbed');
  show('fr');
  markMissing();
});

// Aperçu de l'image choisie, avant l'envoi
document.querySelectorAll('.drop').forEach(drop => {
  const input = drop.querySelector('input');
  const preview = drop.querySelector('img');
  input.addEventListener('change', () => {
    const file = input.files[0];
    if (!file) return;
    preview.src = URL.createObjectURL(file);
    preview.hidden = false;
    drop.classList.add('filled');
    drop.querySelector('b').textContent = file.name;
  });
  ['dragenter', 'dragover'].forEach(type => drop.addEventListener(type, () => drop.classList.add('over')));
  ['dragleave', 'drop'].forEach(type => drop.addEventListener(type, () => drop.classList.remove('over')));
});

// Recherche dans les longues listes, sans tenir compte des accents
document.querySelectorAll('.filter').forEach(filter => {
  const normalize = text => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
  const rows = [...document.querySelectorAll('.rows li')];
  filter.hidden = false;
  filter.addEventListener('input', () => {
    rows.forEach(row => { row.hidden = !normalize(row.textContent).includes(normalize(filter.value)); });
  });
});
