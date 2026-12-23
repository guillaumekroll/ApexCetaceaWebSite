// Anciennes adresses « /#/expeditions » : converties pour les liens déjà partagés.
// À importer en premier dans main.jsx, avant que la langue et la page soient lues dans l'adresse.
if (window.location.hash.startsWith('#/')) {
  window.history.replaceState(null, '', window.location.hash.slice(1));
}
