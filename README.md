# Nouveau site de l'École de danse Moioli (2027)

Site statique Jekyll, prévu pour être publié par GitHub Pages à la place de l'ancien site (dépôt `dansemoioli`).

## Pages
- Accueil (`index.html`) : carrousel « À la une », disciplines, valeurs, histoire, équipe, galerie
- Une page par danse (`cours/*.html`, mise en page `_layouts/danse.html`), accessibles par le menu déroulant « Cours »
- Milonga (`cours/tango/milonga.html`)
- Soirées (`soirees.html`), Stages & ateliers (`stages/index.html`), page d'un stage (`stages/sabado-latino.html`, mise en page `_layouts/stage.html`)
- Tarifs, Infos pratiques, Cours particuliers et prestations (`cours-prives/`), Mentions légales

## Où modifier quoi
**Guide pas à pas pour les mises à jour courantes (horaires, tarifs, stages, soirées…) : voir `MODIFIER-LE-SITE.md`.**

- `_data/une.yml` : carrousel « À la une » (affiches animées en vidéo 1400 × 560, ou actualités avec texte)
- `_data/danses.yml` : disciplines, textes, horaires, bouton et lien d'inscription de chaque danse
- `_data/salles.yml` : salles et bâtiments
- `_data/tarifs.yml` : tarifs des cours collectifs, cours particuliers, conditions
- `_data/soirees.yml` : agenda des soirées (les dates passées se masquent seules)
- `_data/stages.yml` : stages de la saison (carte, visuel, lien vers la page détaillée)
- `_data/ateliers.yml` : ateliers du vendredi
- `_data/fermetures.yml` : dates de fermeture de la saison
- `_data/equipe.yml`, `_data/galerie.yml`, `_data/valeurs.yml`, `_data/menu.yml`
- `_config.yml` : coordonnées, réseaux sociaux, formulaire d'inscription général
- `assets/css/site.css` : couleurs et mise en forme (couleurs en tête de fichier)

## Ajouter un stage détaillé
Copier `stages/sabado-latino.html`, changer les informations en tête du fichier (date, planning, niveaux, tarifs, lien d'inscription), puis ajouter `page:` et `image:` à la carte correspondante dans `_data/stages.yml`.

## Fichiers techniques
- `CNAME` : nom de domaine www.dansemoioli.com (à garder)
- `robots.txt` et plan du site `/sitemap.xml` (généré automatiquement) pour Google
- `404.html` : page affichée quand une adresse n'existe pas
- `favicon.ico`, `favicon-32.png`, `apple-touch-icon.png` : icônes de l'onglet et des téléphones

## Voir le site en local
    jekyll serve

ou avec docker

    docker run --rm -it \
      -p 4000:4000 \
      -v "$PWD:/srv/jekyll" \
      jekyll/jekyll \
      jekyll serve --host 0.0.0.0
