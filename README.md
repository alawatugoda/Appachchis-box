# 🎁 Appachchi's Box

Every day, Appachchi makes a "box" in Sri Lanka and sends it as a link. Tiger Baba 🐯, Weera Baba 🐱 and Bandi Baba 🐰 open it together on one tab. Inside: a message from Appachchi, one card for each kid, and a team card for all three.

- **No server.** The whole box lives inside the link, which travels on WhatsApp.
- **The kids' photos, voice notes and drawings are never uploaded anywhere.** "Send to Appachchi" shares them through WhatsApp.
- Stars, prizes and the box shelf are saved on the tab itself.

## Files
| File | What it is |
|---|---|
| `index.html` | The kids' tab view |
| `appachchi.html` | Appachchi's page for making boxes |
| `js/cards.js` | Ready-made card library. **Add new cards here** |
| `js/kids.js`, `js/appachchi.js`, `js/common.js` | App logic |
| `css/style.css` | Look and feel |
| `manifest.json`, `sw.js`, `icons/` | Home-screen app (PWA) + offline support |

## Putting it on GitHub Pages
1. Create a new repository on GitHub, e.g. `appachchis-box`.
2. Click **Add file → Upload files**, upload everything in this folder (including the folders), then **Commit**.
3. Go to **Settings → Pages**. Under **Source** choose *Deploy from a branch*, pick `main` and `/ (root)`, then **Save**.
4. After a minute or two the site is live:
   - Kids: `https://<username>.github.io/appachchis-box/`
   - Appachchi: `https://<username>.github.io/appachchis-box/appachchi.html`

> A public repo means anyone can read the code. The nicknames Tiger Baba, Weera Baba and Bandi Baba are written in `js/appachchi.js` as defaults. Don't add real names, birthdays or photos to the code; type anything personal inside the app instead (it stays on Appachchi's phone).

## How to use it
**Appachchi (on the phone):**
1. Open `appachchi.html`. The kids' names and pictures are already set. You can change them any time.
2. Write the message, then pick the cards (tap 🎲 to swap one, or write your own).
3. Optionally add a prize and the next meeting date.
4. Tap **🎁 Make the box**, then **Send on WhatsApp**.

**The kids (on the tab):**
1. Tap the WhatsApp link. The box wobbles 🎁
2. All three tap their own picture and the box opens.
3. Take turns doing the cards. Tiger Baba and Weera Baba read Bandi Baba's card out loud.
4. At the end, tap **📤 Send to Appachchi**.

**Keep it on the tab like an app:** in Chrome, use the ⋮ menu → **Add to Home screen**. On an iPad in Safari, use Share → **Add to Home Screen**.

## Good to know
- **Only send the link to the family chat.** Anyone who has the link can read what's in the box (the names and the message).
- Stars are saved in the tab's browser. **Clearing browser data erases the stars.**
- On an iPad, the home-screen app and Safari keep separate storage. If a WhatsApp link opens in Safari, copy the link and paste it into the **"Link didn't open when you tapped it?"** box in the home-screen app, so the stars stay in one place.
- The microphone and camera only work over HTTPS. GitHub Pages uses HTTPS by default.
- After changing any file, bump `VERSION` in `sw.js` (e.g. `pettiya-v3`), or the tab may keep showing the old version.

## Adding new cards
Add a line to the right group (`big`, `mid`, `small`, `team`) in `js/cards.js`:
```js
{ y: 'draw', q: 'Draw your dream puppy 🐶' },
{ y: 'quiz', q: '5 + 3 = ?', o: ['8', '7', '9'], a: 0 },   // a = number of the correct answer (starting at 0)
```
Types: `draw` 🎨, `photo` 📷, `voice` 🎙️, `answer` ✏️, `quiz` ❓, `do` 💪
