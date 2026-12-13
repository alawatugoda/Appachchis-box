# Languages

Every word the app shows lives in a language file, never in the code:

- `js/lang/en.js`: English. Also the fallback: any word another language does not have yet shows in English.
- `js/lang/si.js`: Sinhala.
- `js/i18n.js`: picks the language, loads its file, and gives the code `t('key')`.

## How it works for a family

- **Each device has its own language.** Appachchi's phone can be in Sinhala while the kids' tablet is in English.
  The first time, the device's own language is used if the app has it; after that the 🌐 picker decides
  (at the bottom of the log-in card, of Appachchi's page and of the setup page).
- **Appachchi's own words go exactly as he wrote them**: his message and any card he writes or edits himself.
  The kids' page says which language he wrote in, so a grown-up knows to help read it.
- **Ready-made cards travel with their ID** (for example `big.3`). On the kids' tablet a 🌐 button shows the card
  in the kids' language, and tapping again shows it as Appachchi sent it. If Appachchi edits a card, it becomes his own words.

## Adding a language (for example Tamil)

1. Copy `js/lang/en.js` to `js/lang/ta.js` and change `window.PP_LANG.en` to `window.PP_LANG.ta`.
2. Translate the right-hand side of every line. Keep `{name}`, `{n}`, `{reward}` and the other words in curly brackets
   exactly as they are: the app fills them in. Keys ending in `.one` and `.other` are the singular and plural.
3. Translate `cards` (keep each quiz's answers in the same order, the first one is the correct answer),
   and add `messages` and `nineties` like `js/lang/si.js` has them.
4. Add the language to `LANGS` at the top of `js/i18n.js`: `{ code: 'ta', name: 'தமிழ்', dir: 'ltr' }`.
   For Arabic use `dir: 'rtl'`.
5. Add `'js/lang/ta.js'` to the list in `sw.js` and bump `VERSION`.
6. Ask someone who speaks the language as their mother tongue to read it once before families use it.

Nothing else in the code needs to change.
