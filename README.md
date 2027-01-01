# Ma Routine 🌱

Application mobile-first de suivi d'habitudes, en français, 100 % stockage local
(données conservées dans le navigateur, aucune inscription ni serveur).

## Fonctionnalités

- **Aujourd'hui** : affiche uniquement la séance sportive du jour et les habitudes programmées pour ce jour dans Semaine
- **Ma routine sportive** 🏃 : onglet dédié — les 7 jours de la semaine (lundi → dimanche) avec une couleur par jour ; touchez ＋ sur un jour pour écrire un exercice avec son nom, ses séries, ses répétitions et le poids (ex. « Tirage dorsal · 4 séries × 10 répétitions · 60 kg »). La routine est la même toutes les semaines, sans distinction avec/sans enfants
- **Programme prise de masse** 💪 : les exercices du vendredi au lundi, avec repos et consignes, sont importés une seule fois dans l’onglet Sport sans supprimer les exercices existants ; les règles, l’échauffement et la nutrition sont accessibles dans les conseils du programme
- **Planning hebdomadaire sans dates** 🗓️ : deux modèles de semaine — « Avec les enfants » et « Sans les enfants » — où l'on place ses habitudes sur les jours de la semaine (lundi→dimanche) ; les modèles s'appliquent à toutes les semaines du même type
- **Habitudes** : créer, modifier ou supprimer des habitudes (nom, emoji, couleur)
- **Compléments alimentaires** 💊 : gérez vos compléments avec leur nom, leur dose, leur moment de prise, leur fréquence et leur date de début ; les prochaines prises sont calculées automatiquement et vous pouvez cocher chaque prise dans Aujourd’hui
- **PWA installable** : ajoutez-la à votre écran d'accueil, elle fonctionne hors ligne

## Démarrage

C'est un site statique : ouvrez simplement `index.html` dans un navigateur,
ou servez le dossier :

```bash
npx serve .
# ou
python3 -m http.server 8080
```

Puis sur mobile : `http://<adresse-de-votre-serveur>` → « Ajouter à l'écran d'accueil ».

## Données

- Clés `localStorage` : `ma-routine-habits`, `ma-routine-checks`, `ma-routine-plan`, `ma-routine-sport-entries`, `ma-routine-supplements` et `ma-routine-sport-programme-v1`
- Format des vérifications : `{ "2025-01-31": { "<habitId>": 1 } }`
- Tout est local ; changer de navigateur ou d'appareil ne synchronise pas les données
- Export possible via la console : `JSON.stringify(localStorage)`

## Structure

```
index.html            # Page unique (3 vues : aujourd'hui, habitudes, stats)
styles.css            # Thème sombre/clair automatique, design mobile
app.js                # Logique : rendu, streaks, stats, localStorage
manifest.webmanifest  # Manifest PWA
sw.js                 # Service worker (cache hors ligne)
icons/                # Icônes application
```

Aucune dépendance, aucun build.
