# Themes

Appachchi can change the kids' world (theme) any time from his page, separately from the boxes. The next time the kids open the app, the first tap ("Tap to start your surprise") plays that theme's surprise, and the whole app has changed:

- the home scene
- the box (on the home scene and on the "Who's here?" screen)
- the icons (sound button, prize, celebration, small box, home) and the pahan Appachchi's prize counts
- the walkers on the card pages
- the finale and its falling decorations
- the music
- the page colours (top band, letter paper)

Opening the app again shows the same world without the surprise, until Appachchi changes it again.

Themes today: **Perahera village** (the everyday one), **Snowy Christmas**, **Avurudu morning**, **Aussie summer Christmas**, **Desert winter camp**, **Starry magic maze**, **90s imagination**, **Fujairah hiking adventure**, **Our Kingdom** and **The Kandyan troop**.

The Fujairah hiking adventure is a hike in the Hajar mountains with Amma and two aunties, past Wadi Wurayah's waterfall, Al Hayl Castle, Fujairah Fort and Al Aqah Island. Amma stands behind the box. Appachchi watches from a cloud in the sky (little wings, no halo: he is far away, not gone); touch one of the girls and he flies down to give her a hna, then floats back. Everyone on the trail dances. Characters: `tools/fujairah_app_chars.py` → `js/fujairah.js`.

Our Kingdom is a grand parade: Appachchi in a commander's uniform of our own design with Ammi beside him, the girls in cadet uniforms with a cat in front of each, a palace, drummers, ceremonial guards (touch one: he raises his rifle for a salute with streamers) and an elephant (touch it: it turns to face you and trumpets); the jets shower flower petals. Touch the target on the hill and the confetti cannon fires; a hit makes the parade cheer "ජයවේවා!", a bullseye sets off fireworks and the jets fly over with rainbow smoke (touching the palace sends them too). No real leader's look, no bombs, no enemies. Characters: `tools/kingdom_app_chars.py` → `js/kingdom.js`.

The Kandyan troop: the girls lead a Kandyan troop under the old Kandyan flags (our own drawings of the lion flag, the royal standard, the weapons banner and the elephant, horse and Senevirat flags); Appachchi wears a Kandyan chief's hat; two angampora fighters go through their moves (touch one for a kick); British soldiers of 1815 march in now and then, and when the gunner fires his kodithuwakku their hats fly off and they run away scared (nobody is hurt). Its music is a real-drum recording, `audio/yuda-bera.mp3`, played from the theme's `music` function (it decodes the file once, the service worker keeps it with the media so it downloads only once); the drums are CC0 recordings from the Versilian Community Sample Library, arranged on the Goda Saramba drum syllables. Characters: `tools/kandyan_app_chars.py` → `js/kandyan.js`.

The 90s imagination theme adds eight tappable activities (blanket fort, secret code, treasure hunt, paper plane, paper lantern, make-believe postcard, story chain and shop game). Each activity has its own original drawing and short browser-made tune. Tapping it opens what you need, three steps, the elder's part and what to show tomorrow; "Put in the box" adds it to the treasure box above. The theme also changes the box, icons, page colours and reward wording.

## How it fits together

| Piece | File | What it does |
|---|---|---|
| Theme list | `js/themes.js` | The choices on Appachchi's page, and each theme's files. Only a listed theme is accepted. |
| Theme engine | `js/scene.js` | Loads a theme's files when needed, mounts its scene, handles touches, plays the surprise. Holds the template (`Scene.kit.layout`) and the Perahera village. |
| A theme | `js/theme-<id>.js` | The scene, what each character does, the surprise, the walkers, the finale and the music. |
| A theme's characters | `js/<id>.js`, made by `tools/<id>_chars.py` | Cartoon characters added to `window.Chibi`. |
| Walkers and finale | `js/stroll.js` | Uses the theme's `stroll` pack (or the Perahera one). |
| Sounds and music | `js/folk.js` (`Folk.Sound`) | Shared sound effects, and the instruments a theme's music plays. |

Theme files are **loaded only when that theme is picked**, so the app stays quick however many themes there are. If a theme's files can't load, the kids keep the world they have.

In Supabase mode the chosen theme is saved in the `theme` column of the `family` table (see SUPABASE-SETUP.md for the one-line update). In WhatsApp-link mode it travels inside the next box link as `th`.

## Adding a new theme (example: `vesak`)

1. **List it** in `js/themes.js`:
   ```js
   { id: 'vesak', label: 'Vesak lanterns', emoji: '🏮', files: ['js/vesak.js', 'js/theme-vesak.js'] }
   ```
   It now appears on Appachchi's page.

2. **Draw its characters** in `tools/vesak_chars.py`, copying `tools/avurudu_chars.py`. It uses the helpers in `tools/make_chars.py` (`head`, `body`, `arm`, `shadow`) and `tools/side_chars.py` (side views). Front views are plain names; side views (for walkers) start with `s_` and face right.
   ```
   python3 tools/vesak_chars.py js/vesak.js
   ```

3. **Write the theme** in `js/theme-vesak.js`, copying `js/theme-avurudu.js`. The scene is built from the template, so you only fill in its places:
   ```js
   const { actor, chibi, faceLeft, turn, pacer, layout, sceneFall, rain, revealTitle } = Scene.kit;
   Scene.addTheme({
     id: 'vesak',
     build: () => layout({
       id: 'vesak', label: 'Vesak night',
       sky: ['#0b1d3a', '#24427a'], ground: ['#efe6d2', '#d9cba8'],
       back: '…stars, moon…',
       skyLane: [[actor('lantern', chibi('s_lantern', 0.6), 'fly'), 160]],
       left: '…a pandal…', leftAct: 'pandal',
       right: '…a bo tree…',
       middle: '…pacers…', guards: '…two by the box…',
       band: ['…', '…', '…', '…', '…', '…'],
       bottomLane: [[actor('kid', chibi('s_kid', 0.58), 'walking'), 100]],
       front: sceneFall(20)
     }),
     react: { kid: (t, { S, play }) => { play(t, 'hop', 700); S && S.star(); } },
     tap: { pandal: (t, { svg, play }) => play(svg, 'sparkle', 2500) },
     reveal: (ov, { S }) => { revealTitle(ov, 'Happy Vesak!', 'The lanterns are lit'); rain(ov, 40, '<i></i>', 'flakebit'); return 3600; },
     stroll: { cast: {…}, pool: […], decor: [() => '<svg…>'], finale: { back: […], front: […], sound(s, T) {…} } },
     skin: { pettiya: () => '<svg class="pettiya" viewBox="0 0 240 210">…rays, box-body, lid…</svg>',
             pahana: lit => '<svg class="pahana…">…</svg>', petals: [() => '<svg…>'],
             icons: { soundAll: '…48×48…', lotus: '…', araliya: '…' } },
     music(I, bus, t0) { /* schedule one loop with I.flute, I.bell, I.rabanBoom… and return its end time */ }
   });
   ```
   - The scene is 1000 × 960, and the box with Appachchi sits in the middle by itself.
   - Anything touchable gets a `data-act` name; say what it does in `react` (people and animals) or `tap` (things).
   - `skin` dresses the app: keep the box's `rays`, `box-body` and `lid` groups (they animate when the box opens) and the pahan's `flame-g`. Any icon you leave out keeps its Perahera look.
   - `stroll.cast` entries are `[side view, front view, what they do when touched, class while performing in the finale]`.
   - Put new animation CSS in `css/style.css` under `.scene.vesak`, page colours under `body[data-theme="vesak"]`, and the surprise background under `.reveal-vesak`.

4. **Bump `VERSION`** in `sw.js`. Theme files are cached the first time they load, so there is nothing to add to its list.

## Care with themes

- Nothing from films or cartoons (no known characters); folk figures like Santa or a snowman are fine.
- Religious festivals: show the customs (lanterns, food, lamps), never sacred figures.
- Before a theme goes to families, ask someone from that culture to look at it.


## Appachchi's costume (the `dad` slot)

Appachchi is always the one behind the box. A theme dresses him by naming a whole costume in `layout({ dad: 'dad_mytheme' })`:
a character in `g.Chibi`, drawn with `tools/costumes.py` (`appachchi_in('mytheme')`) so his face, glasses and beard stay the same in every world.
Add the costume to the theme's character file (see `XMAS['dad_christmas']` in `tools/xmas_chars.py`). If the name is missing, his everyday clothes are used.
`dress` still works for something small drawn on top of him.

Themes so far: perahera (everyday clothes), christmas (Santa coat), avurudu (all white), aussie (beach shirt and Santa hat), desert (puffer jacket and beanie).

The slot can also hold someone else: the Fujairah theme puts Amma there (`dad: 'fj_amma'`) and draws Appachchi on his own cloud in the sky.
