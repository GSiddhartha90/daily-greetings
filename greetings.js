/**
 * A massive pool of greetings — one for every day, and then some.
 * Organized by vibe so each day feels fresh.
 */

const GREETINGS = [
  // Classic warmth
  "Good morning, sunshine! ☀️",
  "Hey there, superstar! 🌟",
  "Rise and shine, legend! 💪",
  "What's up, champion? 🏆",
  "Hello, beautiful human! 🌸",
  "Top of the morning to you! ☘️",
  "Greetings, oh magnificent one! 👑",
  "Hey hey hey, rockstar! 🎸",
  "Ahoy there, captain! ⚓",
  "Welcome back, trailblazer! 🔥",

  // Motivational
  "You're going to crush it today! 💥",
  "The world is lucky to have you today! 🌍",
  "Today's your day to shine! ✨",
  "Ready to make magic happen? 🪄",
  "Let's make today legendary! 🦁",
  "You woke up today — that's already a win! 🎯",
  "Your potential is infinite today! ♾️",
  "Go ahead, be awesome — I dare you! 😎",
  "Today called — it wants YOU to lead! 📞",
  "Every great day starts with a great you! 🌅",

  // Playful
  "Whaddup, party people! 🎉",
  "Yo yo yo, look who showed up! 👀",
  "Well well well, if it isn't my favorite human! 😏",
  "Plot twist: today is going to be AMAZING! 🎬",
  "Breaking news: you're awesome! 📰",
  "Alert! Cool person detected! 🚨",
  "Beep boop — greeting initiated! 🤖",
  "High five through the screen! 🖐️",
  "Knock knock — it's a great day! 🚪",
  "*Throws confetti* — YOU'RE HERE! 🎊",

  // Wholesome
  "Your smile makes the world better! 😊",
  "Sending you a virtual hug! 🤗",
  "You are appreciated more than you know! 💝",
  "Glad you exist in this universe! 🌌",
  "The team is better because of YOU! 🫶",
  "You matter, and don't forget it! 💎",
  "Here's your daily dose of good vibes! 🌈",
  "May your coffee be strong and your code bug-free! ☕",
  "Wishing you zero bugs and infinite snacks! 🍪",
  "You deserve all the good things today! 🎁",

  // Cultural flair
  "Namaste, wonderful soul! 🙏",
  "¡Buenos días, amigo! 🌮",
  "Bonjour, mon ami! 🥐",
  "Konnichiwa, friend! 🌸",
  "Aloha, beautiful! 🌺",
  "Hola, que tal! 🌞",
  "Ciao, bellissimo! 🇮🇹",
  "G'day, mate! 🦘",
  "Jambo, friend! 🌍",
  "Sawadee krap, superstar! 🇹🇭",

  // Nerdy
  "Hello, World! (But actually this time) 💻",
  "You've been successfully initialized! ⚡",
  "Loading awesomeness... 100% complete! 📊",
  "Access granted: VIP human detected! 🔐",
  "Runtime exception: too much coolness! 🧊",
  "git commit -m 'another amazing day' 🖥️",
  "while(alive) { beAwesome(); } 🔄",
  "Your happiness.exe is now running! 🏃",
  "Error 404: Bad vibes not found! 🚫",
  "sudo make-today-great 🐧",

  // Nature vibes
  "Bloom where you're planted today! 🌻",
  "Be like the sun — rise and shine! 🌄",
  "May your day flow like a gentle river! 🏞️",
  "Roar like the lion you are! 🦁",
  "Fly high today, eagle! 🦅",
  "Stand tall like a mountain! 🏔️",
  "Be the rainbow in someone's cloud! 🌈",
  "Let your light shine like the stars! ⭐",
  "Dance through today like leaves in the wind! 🍃",
  "Sparkle like the ocean at sunset! 🌊",

  // Monday specific vibes (but work any day)
  "New day, new vibes, new wins! 🏅",
  "Ready to conquer? Let's go! ⚔️",
  "Dream big, start small, act NOW! 🚀",
  "Your energy is contagious — spread it! ⚡",
  "Today's forecast: 100% chance of awesome! 🌤️",
  "Be the reason someone smiles today! 😁",
  "You + Today = Unstoppable! 💪",
  "Life is short — make it sweet! 🍯",
  "Keep calm and be brilliant! 🧠",
  "Stay hungry, stay foolish, stay YOU! 🤘",

  // Pop culture
  "May the force be with you today! ⚔️",
  "You're breathtaking! (Keanu approves) 🎬",
  "To infinity and beyond, friend! 🚀",
  "Winter is over — YOUR season is here! ❄️➡️☀️",
  "I volunteer YOU as tribute... for greatness! 🏹",
  "With great power comes great YOU! 🕷️",
  "You shall not pass... without a high five! ✋",
  "This is the way... to an awesome day! 🪖",
  "Wakanda forever! (Your kingdom awaits) 👊",
  "Avengers assembled — and you're the leader! 🛡️",

  // Food-inspired
  "You're the avocado on life's toast! 🥑",
  "Sweet as honey, sharp as wasabi! 🍣",
  "You're a whole snack and a full meal! 🍽️",
  "Life gave you lemons? Make a margarita! 🍋",
  "You're the cherry on top of today! 🍒",
  "Hot like coffee, cool like ice cream! 🍦",
  "Spice up the world, you jalapeño! 🌶️",
  "You're the secret ingredient today! 🧑‍🍳",
  "Fresh as morning dew on mint! 🌿",
  "Sweeter than cinnamon rolls on Sunday! 🧁",

  // Adventure
  "Today's quest: be legendary! 🗡️",
  "Adventure awaits — are you ready? 🗺️",
  "Your mission today: spread joy! 🎯",
  "Level up! New day unlocked! 🎮",
  "Achievement unlocked: showed up like a boss! 🏅",
  "New chapter starts NOW — make it epic! 📖",
  "The journey of a thousand wins starts today! 👣",
  "Plot your course, captain — smooth sailing ahead! ⛵",
  "Roll initiative — it's a natural 20! 🎲",
  "Fast travel to greatness: activated! ⚡",

  // Seasonal all-purpose
  "Every season is YOUR season! 🌸🌞🍂❄️",
  "You bring warmth wherever you go! 🔆",
  "Cool breeze, warm heart — that's you! 💨❤️",
  "Radiate sunshine from the inside out! ☀️",
  "You're evergreen — always fresh! 🌲",
  "Like a fine wine, better every day! 🍷",
  "Timeless, classic, YOU! 🕰️",
  "Fresh start loading... done! ✅",
  "Today's special: unlimited potential! 🎰",
  "Vintage soul, modern energy! 🎵",

  // Bonus extras for variety
  "Psst... you're kinda amazing! 🤫",
  "Did someone order AWESOMENESS? 📦",
  "Warning: extreme talent approaching! ⚠️",
  "Certified legend status: confirmed! ✅",
  "You're not just any human — you're THE human! 👆",
  "If awesome had a face, it'd be yours! 🪞",
  "Today's vibe check: absolutely killing it! 💅",
  "Main character energy: activated! 🎭",
  "The universe conspires in your favor today! 🌌",
  "You didn't come this far to only come this far! 🏃‍♂️",
];

export default GREETINGS;
