# Pebble

**Live site:** https://leaveapebble.vercel.app

Write five small things to someone. They become a place to walk through.

Each line of the letter becomes something real. "Your garden" grows a tree, "you always waited up" leaves a light on, "sorry" opens a door. The person you send it to picks up the pebble, lands inside it, and walks from one to the next while the sun goes down. A little light goes ahead of them the whole way: that's the person who wrote it. At the end, the whole letter gathers around them under the stars.

Made by [Hasvi Muriki](https://hasvimuriki.com).

## How it works

- The whole letter travels inside the link. The letter is never stored on a server, but anyone who has the link can read it.
- You can add a photo to any line, or record yourself reading it (both optional). A photo stands in a wooden frame where its line is. Photos are made smaller first, which also removes where and when they were taken. Photos and recordings are locked in your browser before they're uploaded, and the key only travels in the link, so the server can't open them. They're deleted after 90 days and the letter keeps working.
- Whoever finds a pebble can answer it. They pick the line that stayed with them and it opens their own chat.
- When you send a pebble you also get a card with their name on it. The card is drawn in your browser, so the names never go to a server.
- There are no 3D models. The sand, the pebble and the landscape are worked out while you watch.
- The sound is made from the same letter.

## Files

| File | What's in it |
|---|---|
| `index.html`, `style.css` | The page and how it looks |
| `app.js` | Writing, walking, sending and sound |
| `words.js` | Reads each line and decides what it builds |
| `voice.js` | Recording, locking and playing your voice |
| `photo.js` | Shrinking and framing your photos |
| `api/voice.js`, `package.json` | Keeps the locked photos and recordings (Vercel Blob, private store) |
| `garden.js` | The raked sand and the pebble |
| `world.js` | The place inside |
| `card.jpg` | The picture chat apps show with a link |
| `hand.woff2` | Shantell Sans, under the SIL Open Font License |

## Run it on your computer

Run `python3 -m http.server 8000` in this folder, then open http://localhost:8000. Saving photos or recordings only works on Vercel, with a private Blob store connected to the project.

Written with help from Claude.
