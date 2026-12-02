# htmlcheck

Un petit vérificateur de pages HTML en ligne de commande. Il lit un fichier HTML, vérifie trois règles simples et affiche les erreurs trouvées avec leur numéro de ligne.

## Prérequis

- [Node.js](https://nodejs.org/) version 18 ou plus
- npm (installé avec Node.js)

Pour vérifier ta version :

```bash
node --version
```

## Installation

```bash
git clone <url-du-depot>
cd htmlcheck
npm install
```

`npm install` installe la seule dépendance du projet : [jsdom](https://github.com/jsdom/jsdom), qui transforme le texte HTML en DOM.

## Utilisation

```bash
node htmlcheck.js <fichier.html>
```

### Exemple

Avec ce fichier `page.html` :

```html
<!DOCTYPE html>
<html>
<head><title>Ma page</title></head>
<body>
  <img src="logo.png">
  <a>Cliquez ici</a>
  <div id="menu"></div>
  <div id="menu"></div>
</body>
</html>
```

```
$> node htmlcheck.js page.html
ligne 5 : [img-alt] image sans attribut alt (logo.png)
ligne 6 : [link-href] lien sans href ("Cliquez ici")
ligne 8 : [id-unique] id "menu" déjà utilisé
3 erreur(s) trouvée(s)
```

Si la page ne contient aucune erreur, le programme affiche `Aucune erreur`.

### Messages possibles

| Situation | Message affiché |
|---|---|
| Aucun argument, ou plus d'un | `usage : node htmlcheck.js <fichier.html>` |
| Fichier introuvable, ou dossier à la place d'un fichier | `erreur : impossible de lire <nom>` |
| Page sans erreur | `Aucune erreur` |

## Les règles

| Identifiant | Ce qu'elle vérifie | Exemple de HTML fautif |
|---|---|---|
| `img-alt` | Chaque `<img>` a un attribut `alt`. Un `alt=""` vide est accepté : seule l'absence de l'attribut est une erreur. | `<img src="logo.png">` |
| `link-href` | Chaque `<a>` a un attribut `href` non vide. Un `href` qui ne contient que des espaces compte comme vide. | `<a>Contact</a>` ou `<a href="  ">Accueil</a>` |
| `id-unique` | Une même valeur d'`id` n'apparaît qu'une fois. La première occurrence est valide, chaque suivante est une erreur. Les `id` sont sensibles à la casse (`menu` et `Menu` sont différents). | `<div id="menu"></div>` puis `<div id="menu"></div>` |

## Lancer les tests

```bash
npm test
```

Les tests utilisent le module de test intégré à Node.js (`node:test`), sans bibliothèque externe. Ils se trouvent dans le dossier `tests/` :

| Fichier | Rôle |
|---|---|
| `tests/htmlcheck.test.js` | Les tests automatiques |
| `tests/images.html` | Cas de test pour `img-alt` |
| `tests/liens.html` | Cas de test pour `link-href` |
| `tests/ids.html` | Cas de test pour `id-unique` |

Pour chaque règle, les tests vérifient que `analyser` trouve le bon nombre d'erreurs et les bons numéros de ligne.

## Structure du projet

```
htmlcheck/
├── htmlcheck.js      # le programme et la fonction analyser
├── package.json
├── README.md
└── tests/
    ├── htmlcheck.test.js
    ├── images.html
    ├── liens.html
    └── ids.html
```