# Portfolio — Fatima Zohrae Berghazi

Site statique en HTML, CSS et JavaScript, sans dépendance ni étape de compilation.

## Structure

```
index.html              Contenu (français) et structure de la page
css/style.css           Styles, thème clair/sombre, responsive
js/script.js             Langues, thème, menu, filtre des projets, formulaire
assets/images/          Portrait, icône de l'onglet et QR code
assets/cv/              CV en français et en anglais (PDF)
robots.txt              Règles pour les robots des moteurs de recherche
sitemap.xml             Adresse du site pour Google
```

## Modifier le site

- **Un texte français** : dans `index.html`.
- **Une traduction** : dans `js/script.js`, objet `translations`, avec la clé indiquée par `data-i18n`.
- **Une couleur ou une dimension** : en haut de `css/style.css`, dans `:root`.
- **Ajouter un projet** : dupliquer un bloc `<article class="project">`, choisir sa catégorie (`data-category`), puis ajouter ses clés en anglais et en arabe.
- **Mettre à jour un CV** : remplacer le PDF dans `assets/cv/` en gardant le même nom.

## Formulaire de contact

Le JavaScript vérifie les champs, puis ouvre la messagerie du visiteur avec le
message prêt à envoyer. Aucun serveur n'est nécessaire.

## Mettre en ligne

`index.html` doit rester à la racine du site. Après la publication, ajouter
`og:url` et `og:image` (adresses complètes) dans le `<head>`.

Le QR code ouvre `https://fatimazohraeberghazi.github.io/`. Si l'adresse finale est
différente, remplacer `assets/images/portfolio-qr.png`.
