# Mettre à jour le site soi-même

Tout ce qui change souvent (horaires, tarifs, stages, ateliers, soirées, carrousel, fermetures) se trouve dans le dossier **`_data/`**, dans des fichiers texte faciles à lire. **On ne touche jamais au code des pages** pour ces mises à jour.

---

## 1. Comment modifier un fichier

### Depuis le navigateur (le plus simple, aucun logiciel)
1. Aller sur github.com, se connecter, ouvrir le dépôt du site.
2. Cliquer sur le dossier `_data`, puis sur le fichier à modifier (ex. `tarifs.yml`).
3. Cliquer sur l'icône **crayon** (« Edit this file ») en haut à droite du fichier.
4. Faire la modification.
5. Cliquer sur le bouton vert **« Commit changes… »**, écrire en une phrase ce qui a changé (ex. « Horaire salsa intermédiaire »), puis valider.
6. Le site se met à jour tout seul **en 1 à 2 minutes**. Recharger la page du site pour vérifier.

### Depuis l'ordinateur (Atom, VS Code, GitHub Desktop)
Ouvrir le dossier du site, modifier le fichier dans `_data/`, enregistrer, puis « Commit » et « Push » dans GitHub Desktop.

---

## 2. Les 4 règles d'or (sinon la mise à jour ne passe pas)

1. **Garder les mêmes espaces en début de ligne** que les lignes voisines. Ne jamais utiliser la touche **Tab**.
2. **Garder les guillemets droits** `"…"` autour des textes qui en ont déjà.
3. **Dates toujours au format `AAAA-MM-JJ`** (ex. `2027-03-06` pour le 6 mars 2027).
4. Une ligne qui commence par **`#`** est un commentaire : elle est ignorée par le site. C'est pratique pour **cacher** un élément sans l'effacer.

**En cas d'erreur** : sur GitHub, l'onglet **Actions** affiche une croix rouge si la mise à jour a échoué ; le site reste alors dans son état précédent (rien ne casse). Pour annuler, ouvrir le fichier, cliquer sur **History**, et recopier l'ancienne version.

---

## 3. Horaires des cours → `_data/danses.yml`

Chaque danse a une liste `horaires:` où **une ligne = un cours** :

```yaml
  horaires:
    - { niveau: "Débutant", jour: "Mercredi", heure: "19h30", duree: "1h", salle: "Elvis" }
    - { niveau: "Intermédiaire 1", jour: "Jeudi", heure: "19h30", duree: "1h", salle: "Compay" }
```

- **Changer un horaire** : modifier le texte entre guillemets.
- **Ajouter un cours** : copier une ligne entière, la coller juste en dessous, puis la modifier.
- **Supprimer un cours** : effacer la ligne.
- `salle` : `"Pugliese"` (Studio 201), `"Compay"` ou `"Elvis"` (Annexe).
- Pastille facultative : ajouter `, debut: "À partir du 22 janvier"` avant la `}` finale.
- **Bouton jaune d'inscription** : ligne `inscription:` de la danse. Mettre un `#` devant (et devant `inscription_libelle:`) pour le cacher.

Les textes de présentation de chaque danse sont aussi dans ce fichier (`citation`, `description`, `note`).

---

## 4. Tarifs → `_data/tarifs.yml`

```yaml
saison: "2026-2027"
collectifs:
  - heures: "1 h"
    saison: 318
    trimestre: 130
```

- Changer simplement les nombres (sans le signe €, il s'ajoute tout seul).
- À la rentrée, changer aussi `saison: "2027-2028"`.
- Cours particuliers : `prix`, `supplement` et le contact sous `particuliers:`.
- `reduction:` : pourcentage de réduction étudiants / demandeurs d'emploi.
- `conditions:` : une ligne par condition, entre guillemets.

---

## 5. Stages → `_data/stages.yml`

Un modèle à copier se trouve en haut du fichier. Pour chaque stage :

| Ligne | Ce qu'il faut mettre |
|---|---|
| `nom` | Le nom affiché |
| `id` | Le nom en minuscules, sans espace ni accent (ex. `west-ur-day`) |
| `date` | Premier jour, format `2027-03-06` |
| `fin` | (facultatif) dernier jour si le stage dure plusieurs jours |
| `quand` | La date écrite en toutes lettres, telle qu'affichée |
| `danses` | Liste entre crochets : `[Rock, Salsa, Bachata]` |
| `texte` | Une phrase de présentation |
| `inscription` | Lien du formulaire Google ; laisser `""` tant que ce n'est pas ouvert |
| `programme` | (facultatif) lien d'un PDF, ex. `/pdf/stages/mon-stage.pdf` |

- Les stages **passés disparaissent tout seuls** de la page : inutile de les supprimer tout de suite.
- **Réactiver le Sabado Latino** : enlever les `#` devant `page:`, `image:` et la deuxième ligne `inscription:`, et supprimer la ligne `inscription: ""`. Puis, dans `stages/sabado-latino.html`, passer `published: false` à `published: true`.
- Une page détaillée de stage (planning, niveaux, tarifs) demande un peu plus de travail : copier `stages/sabado-latino.html` et modifier ses informations en tête de fichier.

## 6. Ateliers du vendredi → `_data/ateliers.yml`

Même principe : `nom`, `format` (« En couple » / « En solo »), `dates: [2027-01-08, 2027-01-15, 2027-01-22]`, `prix`, `texte`, `inscription`. Un atelier disparaît une fois sa dernière date passée.

## 7. Soirées → `_data/soirees.yml`

Une ligne par date :

```yaml
- date: 2027-01-08
  soirees: [{salle: Compay, theme: West Coast Swing}, {salle: Elvis, theme: Rock'n'roll}]
- date: 2027-01-30
  evenement: "Soirée déguisée : toutes danses"
```

Les dates passées disparaissent seules. Quand il n'y a plus de date à venir, la page affiche « Le prochain agenda arrive très bientôt ».

## 8. Carrousel « À la une » → `_data/une.yml`

- Mettre des `#` devant un bloc pour le retirer du carrousel, les enlever pour le remettre.
- Ajouter une affiche : déposer la vidéo `.mp4` (format 1400 × 560) et une image fixe `.jpg` dans `images/une/`, puis copier un bloc existant et changer les noms de fichiers.

## 9. Fermetures et dates clés → `_data/fermetures.yml`

Textes libres entre guillemets ; à mettre à jour à chaque rentrée.

---

## Autres fichiers utiles
- `_config.yml` : adresse, téléphones, e-mail, réseaux sociaux, lien du formulaire d'inscription général.
- `_data/equipe.yml` : les professeurs. `_data/galerie.yml` : photos et vidéos de l'accueil.
- `pdf/` : règlement intérieur, plan, programmes. Remplacer un PDF en gardant **le même nom de fichier** suffit à mettre le lien à jour.
