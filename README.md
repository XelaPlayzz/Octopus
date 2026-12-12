# Octo

Octo is a small, Jeopardy-style daily quiz that runs in a browser with no build step. Each daily board draws five categories from a growing trivia pool.

## Play

Open `index.html` in a browser. Choose a category and point value, then enter your answer. Correct answers add the clue's points; incorrect answers subtract them. Played clues and your score are saved in the browser for that day.

The board and its five categories are generated from the local calendar date, so they refresh at midnight local time. Code Breaker fetches a batch of random words from the [Random Word API](https://random-word-api.vercel.app/) and saves them for that day's board. An internet connection is needed to refresh the word list; if the service is unavailable, the game uses its built-in backup list.

Select **MINI-GAMES** for Memory Match, Blackjack against the dealer, nine-seat Texas Hold'em Poker with play chips, Rooftop Brawl (an original arcade fighter with four selectable characters and unique special moves), or click-to-move Klondike Solitaire. In Rooftop Brawl, press **I** for your fighter's special move and **P** to restart the current matchup. Poker is western-themed and uses no real money.

## Customize

Edit the category list and clue generators in `game.js`. The pool includes Marvel, DC, Harry Potter, Pokémon, LEGO, drinks, foods, countries, colors, and more. The layout and colors are in `style.css`.
Memory Match and the mini-game navigation are in `minigames.js`.

## Unlimited Edition

The game includes a `$5` Unlimited Edition purchase button. Unlimited owners can replay all 25 clues and start a fresh randomized board whenever they want.

Stripe Checkout is implemented as Vercel-compatible serverless functions. Set these environment variables in Vercel:

- `STRIPE_SECRET_KEY`: your Stripe secret key.
- `STRIPE_PRICE_ID`: the ID of a one-time `$5` Stripe price.

Deploy the repository on Vercel, then select **UNLIMITED · $5**. Checkout redirects back to the game; `/api/edition-status` verifies that the Checkout session was paid before enabling Unlimited Edition in the browser.
