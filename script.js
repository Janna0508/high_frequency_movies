// On sélectionne tous les liens de films
const filmLinks = document.querySelectorAll('.film-link');

// Pour chaque lien, on écoute le survol et le focus clavier
filmLinks.forEach(link => {
    const theme = link.getAttribute('data-theme');
    if (!theme) return;

    const themeClass = `theme-${theme}`;

    link.addEventListener('mouseenter', () => {
        document.body.classList.add(themeClass);
    });

    link.addEventListener('mouseleave', () => {
        document.body.classList.remove(themeClass);
    });

    link.addEventListener('focus', () => {
        document.body.classList.add(themeClass);
    });

    link.addEventListener('blur', () => {
        document.body.classList.remove(themeClass);
    });
});