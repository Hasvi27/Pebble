# Pebble

**Live site:** https://leaveapebble.vercel.app

Write five small things to someone. They become a place to walk through.

Each line of the letter becomes something real. "Your garden" grows a tree, "you always waited up" leaves a light on, "sorry" opens a door. The person you send it to picks up the pebble, lands inside it, and walks from one to the next while the sun goes down. A little light goes ahead of them the whole way: that's the person who wrote it. At the end, the whole letter gathers around them under the stars.

Made by [Hasvi Muriki](https://hasvimuriki.com).

## How it works

- The whole letter travels inside the link. Nothing is stored on a server, but anyone who has the link can read it.
- When you send a pebble you also get a card with their name on it. The card is drawn in your browser, so the names never go to a server.
- There are no photos, videos or 3D models. The sand, the pebble and the landscape are worked out while you watch.
- The sound is made from the same letter.

## Files

| File | What's in it |
|---|---|
| `index.html`, `style.css` | The page and how it looks |
| `app.js` | Writing, walking, sending and sound |
| `words.js` | Which words build what |
| `garden.js` | The raked sand and the pebble |
| `world.js` | The place inside |
| `card.jpg` | The picture chat apps show with a link |
| `hand.woff2` | Shantell Sans, under the SIL Open Font License |

## Run it on your computer

Run `python3 -m http.server 8000` in this folder, then open http://localhost:8000.

Written with help from Claude.
