# Campus Cafe Menu

CSI-513 Mobile Application Development — Assignment 1 (10 marks, individual work).

A small Expo Router app for the university cafe. Students see the menu, tap
items to add them to an order, and see the running count and total.

## What it does

- **Q1 — Menu List:** `app/index.js` shows the cafe name and the five menu
  items in a `FlatList`. Above the list it shows how many items there are,
  using the length of the menu array. An empty menu shows "No items found".
- **Q2 — Menu Card:** `components/MenuCard.js` shows each item in a card
  (border and padding) with name, price like "Rs. 120", and details. Items
  without details show "No details yet".
- **Q3 — Order Total:** tapping a card adds that item to the order. Below
  the list the screen shows "Items: N" and "Total: Rs. X", kept up to date
  after every tap. The Clear Order button (`handleClear`) puts both back
  to zero.
- **Part B — Where the data should live:** see `PART-B.md` (written analysis
  only — no database is built into the app).

## Menu

| Item | Price |
| --- | --- |
| Chai (Doodh Patti) | Rs. 60 |
| Samosa | Rs. 50 |
| Chicken Biryani | Rs. 250 |
| Zinger Burger | Rs. 350 |
| Paratha Roll | Rs. 180 |

## Run it

```bash
npm install
npx expo start
```

Then open it in Expo Go, or press `w` for the web version. No database or
account is needed to run the app.

## Files

- `app/index.js` — menu screen (FlatList, order state)
- `app/_layout.js` — Expo Router stack layout
- `components/MenuCard.js` — menu item card
- `PART-B.md` — Part B written answers (database table and choices)
