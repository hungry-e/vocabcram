# Japanese Mix & Match - Browser Version

A mobile-friendly Japanese vocabulary matching game for practicing reading and kanji recognition.

## Features

- 🎯 Match Japanese words (kanji/reading) with English translations
- 🔄 Balanced word selection: 15 newest words + 5 review words per session
- 🎲 Pseudo-random distribution ensures all words appear before repeating
- 🗣️ Audio pronunciation using Web Speech API
- 📱 Fully responsive for mobile and desktop
- 🌙 Dark theme for comfortable studying

## How to Deploy to GitHub Pages

1. **Create a new GitHub repository**
   - Go to [github.com](https://github.com) and create a new repository
   - Name it something like `japanese-vocab-game`
   - Keep it public

2. **Upload the files**
   - Upload these files to your repository:
     - `index.html`
     - `styles.css`
     - `app.js`
     - `vocab.js`

3. **Enable GitHub Pages**
   - Go to your repository's Settings
   - Scroll down to "Pages" in the left sidebar
   - Under "Source", select "main" branch
   - Click Save
   - Your site will be available at: `https://yourusername.github.io/japanese-vocab-game/`

## How to Update Vocabulary

To add or modify vocabulary words, edit the `vocab.js` file:

```javascript
const VOCAB_DATA = [
    { kanji: "水", reading: "みず", english: "water" },
    // Add more words here
];
```

The game automatically:
- Uses the last 15 words as "new words" to practice
- Randomly selects 5 words from the rest as "review words"
- Runs 16 rounds per session (each round shows 5 words)

## Game Configuration

You can customize the game by editing these constants in `app.js`:

```javascript
const SESSION_ROUNDS = 16;      // Number of rounds per session
const NEW_WORDS_COUNT = 15;     // How many newest words to include
const REVIEW_WORDS_COUNT = 5;   // How many review words to include
```

## How to Play

1. **Toggle Kanji/Reading**: Use the switch in the top-right to change between kanji and hiragana
2. **Match pairs**: Click a Japanese word on the left, then click its English translation on the right
3. **Audio**: Each Japanese word plays audio pronunciation when clicked
4. **Feedback**: 
   - ✅ Green = Correct match
   - ❌ Red shake = Wrong match
5. **Progress**: Complete all 16 rounds to finish the session

## Browser Compatibility

- Chrome/Edge: Full support (recommended)
- Safari: Full support
- Firefox: Full support
- Mobile browsers: Fully responsive and touch-friendly

## Notes

- Audio pronunciation uses the Web Speech API with Japanese voice
- The game works offline after the first load (except for audio on some browsers)
- All vocabulary is stored in `vocab.js` - no server required!

## License

Free to use and modify for personal study purposes.
