# 🗣️ Blabla Land

Apprendre à **parler anglais** en s'amusant : test de niveau, mini-jeux qui alternent
(quiz, paires, mot mélangé, prononciation), XP, pièces, badges et une *punchline du jour*.

## Lancer l'appli
Ouvre simplement `index.html` dans Chrome, Edge ou Safari. Aucune installation.

## Comment ça marche
- `index.html` : la page · `style.css` : l'apparence (couleurs dans `:root`)
- `data/words.js` : le glossaire (niveau CECRL, catégorie, exemple) et les punchlines
- `app.js` : les jeux, la progression et les récompenses
- Ta progression reste dans **ton navigateur** (localStorage) : aucune donnée n'est envoyée.
- Le micro : sur Chrome, la reconnaissance vocale peut passer par un service de Google.

## Ajouter un mot
Ajoute une ligne dans `data/words.js`, par exemple :
`{en:"deadline", fr:"date limite", cat:"work", lvl:2, ex:"The deadline is Friday."}`
