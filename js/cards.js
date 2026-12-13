/* Ready-made card library. Add your own cards here any time.
   y = type: draw | photo | voice | answer | quiz | do
   q = the task text; for quiz: o = options, a = index of the correct option */
window.PP_CARDS = {
  /* Big one (~9) */
  big: [
    { y: 'answer', q: 'What is the newest thing you learned at school today? Teach it to Appachchi!' },
    { y: 'quiz', q: 'What is the highest mountain in Sri Lanka? ⛰️', o: ['Pidurutalagala', "Adam's Peak", 'Knuckles'], a: 0 },
    { y: 'quiz', q: '12 × 8 = ?', o: ['96', '86', '108'], a: 0 },
    { y: 'quiz', q: 'What is the longest river in Sri Lanka?', o: ['Mahaweli', 'Kelani', 'Kalu'], a: 0 },
    { y: 'quiz', q: 'Which planet is closest to the Sun? ☀️', o: ['Mercury', 'Venus', 'Mars'], a: 0 },
    { y: 'quiz', q: 'How many continents are there in the world? 🌍', o: ['7', '5', '9'], a: 0 },
    { y: 'voice', q: 'If you could have one superpower, what would it be? Why? 🦸' },
    { y: 'voice', q: 'Teach Appachchi 3 words in the language of the country you live in! 🌍' },
    { y: 'voice', q: 'Tell Appachchi a joke 😄' },
    { y: 'draw', q: 'Draw a robot you would love to build 🤖' },
    { y: 'draw', q: 'Draw your dream house 🏰' },
    { y: 'answer', q: 'Write one thing that made you happy today and one thing that was hard.' },
    { y: 'answer', q: 'Ask Appachchi a question. Anything at all! 🤔' },
    { y: 'photo', q: 'Take a photo of the cover of the book you are reading 📚' },
    { y: 'photo', q: 'Take a photo of something you built or made today 🛠️' }
  ],
  /* Middle one (~7) */
  mid: [
    { y: 'draw', q: 'Draw the best thing that happened at school today 🏫' },
    { y: 'draw', q: 'If you were an animal, which one would you be? Draw it! 🐾' },
    { y: 'draw', q: 'Draw Appachchi! 😄' },
    { y: 'photo', q: 'Find 3 red things at home and take a photo of them 🔴' },
    { y: 'photo', q: 'Take a photo of your favourite thing in your room 🧸' },
    { y: 'voice', q: 'Record the sound of your favourite animal! 🦁' },
    { y: 'voice', q: 'Sing a little bit of a song you know 🎵' },
    { y: 'quiz', q: 'How many legs does a spider have? 🕷️', o: ['8', '6', '4'], a: 0 },
    { y: 'quiz', q: '7 + 8 = ?', o: ['15', '14', '16'], a: 0 },
    { y: 'quiz', q: 'What colour do you get when you mix red and yellow?', o: ['Orange 🟠', 'Green 🟢', 'Purple 🟣'], a: 0 },
    { y: 'answer', q: "What is your best friend's name? 👫" },
    { y: 'do', q: 'Can you stand on one leg for 30 seconds? Try it! 🦩' }
  ],
  /* Little one (~5) — the big ones read it out */
  small: [
    { y: 'draw', q: 'Draw Amma! 💕' },
    { y: 'draw', q: 'Draw the sun, a tree and a house ☀️🌳🏠' },
    { y: 'draw', q: 'Draw a big circle in your favourite colour 🎨' },
    { y: 'voice', q: 'Tell Appachchi "I love you" 🥰' },
    { y: 'voice', q: 'Count from 1 to 10 🔢' },
    { y: 'voice', q: 'Tell Appachchi what you ate today 🍚' },
    { y: 'photo', q: 'Take a photo of your favourite toy 🧸' },
    { y: 'photo', q: 'Take a photo of your biggest smile 😁' },
    { y: 'quiz', q: 'Which one is a fruit?', o: ['🍌', '🚗', '⚽'], a: 0 },
    { y: 'quiz', q: 'Which one is green?', o: ['🟢', '🔴', '🔵'], a: 0 },
    { y: 'quiz', q: 'What does a dog say?', o: ['🐶 Woof woof', '🐮 Moo', '🐱 Meow'], a: 0 },
    { y: 'do', q: 'Say "meow" like a kitty and jump three times! 🐱' }
  ],
  /* Everyone together (with one child: the child with Amma or Appachchi) */
  team: [
    { y: 'voice', q: 'Everyone together, sing a song for Appachchi 🎤' },
    { y: 'voice', q: 'Say 3 nice things about Amma (one each) 💐' },
    { y: 'voice', q: 'Make up a story: "One day, an elephant..." Each of you adds one sentence 🐘' },
    { y: 'photo', q: 'Find 3 green things at home and take one photo of everyone with them 📸' },
    { y: 'photo', q: 'Everyone, make your silliest faces for a photo 🤪' },
    { y: 'photo', q: 'Build the tallest tower you can together and take a photo 🏰' },
    { y: 'draw', q: 'Take turns on one picture: the big one draws a house, the middle one draws trees, the little one draws the sun 🏡' },
    { y: 'answer', q: 'Write 3 things you want to do together when you see Appachchi ✈️' },
    { y: 'do', q: 'Tidy up your room together! Tap ✔ when it is done 🧹' },
    { y: 'do', q: 'Give Amma a big group hug together 🤗' }
  ]
};

window.PP_MESSAGES = [
  'Lots of love to my little team! 💕 Today\'s box has fun things inside. Do them together and help each other!',
  'Good evening, my little ones! 🌇 Appachchi was thinking about you all day. This box is for you!',
  'A little challenge today! 💪 Do it together as a team and show Appachchi. You can do it!',
  'Appachchi is so proud of you! 🪔 Have a lovely day tomorrow. Be good for Amma, okay? 😄'
];
