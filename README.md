# High Frequency Movies (v1)

Site web éditorial dédié à une sélection de films psychologiques, conçu avec une ambiance visuelle dynamique réagissant à l'interaction de l'utilisateur.

**Voir le site web en ligne :** [https://janna0508.github.io/high_frequency_movies/](https://janna0508.github.io/high_frequency_movies/)

## Fonctionnalités
- **Accueil interactif :** liste des films accompagnée d'une onde animée centrale.
- **Thèmes dynamiques :** au survol de la souris ou à la navigation au clavier (`Tab`), le thème visuel (`theme-climax`, `theme-american`, `theme-seven`, `theme-harakiri`) adapte les couleurs, l'animation de l'onde et l'effet lumineux sur l'onde centrale.
- **Fiches films dédiées :** résumé, analyse de la mise en scène et œuvres en résonance pour chaque film, avec retour vers l'accueil.
- **Responsive design :** adaptation de la mise en page sur les écrans mobiles.

## Technologies utilisées
- **HTML5** (balises sémantiques, attributs d'accessibilité `aria-label` / `aria-hidden`)
- **CSS3** (variables CSS, Flexbox, `@keyframes`, media queries)
- **JavaScript (Vanilla JS)** (gestion des événements `mouseenter`, `mouseleave`, `focus`, `blur` et `classList`)

## Structure du projet
- `index.html` : page d'accueil et liste des films
- `climax.html` : fiche consacrée à *Climax* (2018)
- `american.html` : fiche consacrée à *American History X* (1998)
- `se7en.html` : fiche consacrée à *Seven* (1995)
- `harakiri.html` : fiche consacrée à *Hara-Kiri* (1962)
- `style.css` : styles globaux, thèmes et adaptation mobile
- `script.js` : gestion dynamique des thèmes au survol et au clavier

## Évolutions envisagées (v2)
- Approfondir le contenu éditorial des fiches existantes (analyses plus poussées de la mise en scène, décryptage de séquences clés).
- Intégrer des éléments multimédias sur chaque fiche (illustrations).