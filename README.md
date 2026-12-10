# Octopus

Octopus is a small, Jeopardy-style daily quiz that runs in a browser with no build step or dependencies.

## Play

Open `index.html` in a browser. Choose a category and point value, then enter your answer. Correct answers add the clue's points; incorrect answers subtract them. Played clues and your score are saved in the browser for that day.

The board is generated from the local calendar date, so it refreshes at midnight local time. Clues are generated on demand rather than drawn from a dated schedule.

## Customize

Edit the category list and clue generators in `game.js`. The layout and colors are in `style.css`.
