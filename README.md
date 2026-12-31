# 🌶️💙 Hangyodon's Spicy Feast — Interactive Gift Game Mockups

A cute, zero-dependency web game showcase made as a gift website! Switch between **3 playable mockups** using the top selector bar and feed Hangyodon spicy foods (Buldak noodles, Mala Hot Pot, chili dumplings, tteokbokki) as he gets happier and happier until he unlocks a surprise gift card.

## Included Mockups

1. **Cozy Feeder** (`js/mockups/feeder.js`) — Click or drag-and-drop spicy dishes straight into Hangyodon's mouth at a cozy diner table.
2. **Hot Pot Dip** (`js/mockups/hotpot.js`) — Night-market timing game: dip ingredients into a bubbling mala hot pot and scoop them out in the sweet spot to build a combo streak.
3. **Buldak Rush** (`js/mockups/rush.js`) — Arcade catcher: slide Hangyodon left/right (mouse, touch, or arrow/A-D keys) to catch falling spicy foods and dodge plain ice cubes.

## Run Locally

Because this uses ES modules (`<script type="module">`), serve the folder with any static server:

```bash
# Python
python -m http.server 8080

# or Node
npx serve .
```

Then open `http://localhost:8080` in your browser.

## Personalize the Gift Note

Open `js/gift.js` and edit `GIFT_CONFIG` with your friend's name, custom message, and dinner voucher text!
