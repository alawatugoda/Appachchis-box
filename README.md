# 🎁 Appachchi's Box

Every day, Appachchi makes a "box" in Sri Lanka and sends it as a link. Tiger Baba 🐯, Weera Baba 🐱 and Bandi Baba 🐰 open it together on one tab. Inside: a message from Appachchi, one card for each kid, and a team card for all three.

Two ways to run it:
- **Link mode** (default, `js/config.js` empty): no server. The box travels inside a WhatsApp link; the kids share their replies back through WhatsApp; stars are saved on the tab.
- **Database mode** (`js/config.js` filled in): uses your free Supabase project. Boxes appear on the tab by themselves, and the kids' drawings, photos, voice notes and videos show up on Appachchi's page, where he can react ❤️. **Setup guide (Sinhala): `SUPABASE-SETUP.md`**, database script: `supabase/setup.sql`.

## The Perahera village (kids' home screen) 🐘
A night-time Kandy perahera scene drawn in the style of temple paintings, all touchable:
- **Top:** the perahera walking past (whip cracker, torch bearers, ves dancers, a drummer, lit-up elephants)
- **Left:** the Maligawa with its octagon, a Nilame saying "ආයුබෝවන්!", and a line of Nilames walking
- **Right:** a pansala with dagaba, bo tree, flags and a bell tower; a monk on walking meditation
- **Middle:** the box, guarded by two spearmen (it glows "🎁 Tap me!" when a new box arrives)
- **Drums:** geta bera, thammettama, raban and dawula dance in place; each plays its own beat
- **Bottom:** guards, Andare, Gamarala and an elephant walking past
- Touch: guards raise their spears, Andare and Gamarala laugh, the Nilame bows, elephants trumpet, the temple rings its bell, the moon makes the stars sparkle
- Browsers only allow sound after a tap, so a big **"Tap to start the Perahera"** button starts the drums and music.

## Sri Lankan touches 🇱🇰
- A red-and-gold lacquer box with a lotus that pops open, liyawela border along the top
- Falling lotus petals, araliya flowers and leaves
- Appachchi's message on a palm-leaf (ola) manuscript
- A perahera elephant that walks past (tap it: it trumpets!)
- Prize progress as clay oil lamps (pahan) that light up
- Raban drum beats, little bells, the koha's call, and a gentle original flute tune
- 🎵 button (top right): music + sounds → 🔔 sounds only → 🔇 off. Music pauses automatically while recording voice or video.

All drawings and music are made in code (`js/folk.js`): no image or music files to upload, and nothing copied.

## Files
| File | What it is |
|---|---|
| `index.html` | The kids' tab view |
| `appachchi.html` | Appachchi's page for making boxes |
| `js/cards.js` | Ready-made card library. **Add new cards here** |
| `js/kids.js`, `js/appachchi.js`, `js/common.js` | App logic |
| `js/config.js` | Supabase URL + anon key (empty = link mode) |
| `js/cloud.js` | Database mode (Supabase) |
| `supabase/setup.sql` | Run once in Supabase to create tables, security and storage |
| `js/scene.js` | The Perahera village drawing and touch reactions |
| `js/folk.js` | Folk theme: drawings, sounds, animations |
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

## Asynchronous tasks and reports
- Appachchi can set an optional **Complete by** date when sending a box.
- The kids can complete the cards later; the existing points and elder reactions stay attached to each response.
- In database mode, Appachchi can use **PDF + WhatsApp** in the feed to create a report, share it with the phone's share sheet, or download it and attach it in WhatsApp.
- Reports contain only the box date, nicknames, task text, responses and reactions. They do not include login emails or family account details.

## Languages and theme stacks
- Choose English, Sinhala, or Tamil from the Appachchi page. The choice is saved to the family in database mode.
- Theme stacks can combine a base, region/country, festival/event, and special occasion.
- Event and occasion dates can be set so the higher layer appears only during that period.
- Vesak and Nallur event themes are included; additional countries or festivals can be added to `js/themes.js`.

## Multiple elders and research
- The original Appachchi account is the family owner. The owner can authorize or remove other existing Supabase elder accounts from the Appachchi page.
- The kids' login and redirect flow remain unchanged.
- Optional anonymous research export creates a CSV containing task type, language, theme, age group, completion, and response delay only.
- Research export is disabled until the family owner enables the consent switch.

## Gift partners and elder-only advertising
- `js/config.js` has optional `giftUrl`/`giftLabel` and `adUrl`/`adLabel` settings.
- Gift partner checkout is shown only on Appachchi's elder page. The app does not collect a delivery address.
- Ad links are rendered only on the elder page; the kids' page has no ad or tracking slot.
