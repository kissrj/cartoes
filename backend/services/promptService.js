const prompts = {
  natal: {
    textPrompts: [
      'Você é um especialista em criar mensagens natalinas carinhosas e especiais. Crie uma mensagem de Natal única, calorosa e emotiva em português brasileiro. A mensagem deve ser pessoal, tocante e transmitir os verdadeiros sentimentos do Natal. Use no máximo 100 palavras e evite clichês.'
    ],
    imagePrompts: [
      'Beautiful Christmas scene with warm golden lights, decorated pine tree, red and gold ornaments, cozy fireplace, snow falling gently, magical winter atmosphere, NO TEXT, NO WORDS, NO LETTERS, festive holiday spirit, cinematic lighting, high quality, detailed',
      'Elegant Christmas decoration with candles, holly leaves, red berries, golden bells, warm ambient lighting, peaceful winter night, NO TEXT, NO WORDS, NO LETTERS, traditional holiday colors, artistic composition',
      'Magical Christmas landscape with snow-covered trees, twinkling stars, warm cottage lights, peaceful winter evening, NO TEXT, NO WORDS, NO LETTERS, dreamy atmosphere, beautiful colors'
    ]
  },
  
  pascoa: {
    textPrompts: [
      'Você é especialista em criar mensagens de Páscoa inspiradoras e cheias de esperança. Crie uma mensagem de Páscoa única e especial em português brasileiro. A mensagem deve transmitir renovação, esperança e alegria. Use no máximo 100 palavras e seja criativo.'
    ],
    imagePrompts: [
      'Beautiful Easter spring scene with colorful flowers, blooming garden, soft pastel colors, butterflies, sunny day, NO TEXT, NO WORDS, NO LETTERS, renewal and hope theme, peaceful atmosphere, high quality',
      'Elegant Easter decoration with painted eggs, fresh flowers, spring blossoms, soft lighting, pastel colors, NO TEXT, NO WORDS, NO LETTERS, artistic arrangement, beautiful composition',
      'Spring meadow with wildflowers, gentle breeze, warm sunlight, new life emerging, NO TEXT, NO WORDS, NO LETTERS, peaceful and hopeful atmosphere, natural beauty'
    ]
  },
  
  'dia-das-maes': {
    textPrompts: [
      'Você é especialista em criar mensagens emocionantes para o Dia das Mães. Crie uma mensagem única e tocante em português brasileiro que expresse gratidão, amor e admiração por uma mãe especial. Use no máximo 100 palavras e seja muito emotivo.'
    ],
    imagePrompts: [
      'Beautiful bouquet of fresh flowers, roses and lilies, soft natural lighting, elegant arrangement, warm colors, NO TEXT, NO WORDS, NO LETTERS, mothers day theme, love and appreciation, high quality',
      'Elegant floral composition with pink and white flowers, delicate petals, soft focus background, NO TEXT, NO WORDS, NO LETTERS, feminine and graceful, beautiful lighting',
      'Garden scene with blooming flowers, peaceful atmosphere, warm sunlight, nature beauty, NO TEXT, NO WORDS, NO LETTERS, serene and loving mood'
    ]
  },
  
  aniversario: {
    textPrompts: [
      'Você é especialista em criar mensagens de aniversário alegres e especiais. Crie uma mensagem de aniversário única e festiva em português brasileiro. A mensagem deve ser celebrativa, positiva e cheia de bons desejos. Use no máximo 100 palavras e seja criativo.'
    ],
    imagePrompts: [
      'Festive birthday celebration scene with colorful balloons, confetti, party decorations, joyful atmosphere, bright colors, NO TEXT, NO WORDS, NO LETTERS, celebration theme, happiness and joy, high quality',
      'Elegant birthday setup with candles, beautiful cake, warm lighting, celebratory mood, NO TEXT, NO WORDS, NO LETTERS, special occasion, artistic composition',
      'Party scene with streamers, balloons, festive decorations, vibrant colors, celebration atmosphere, NO TEXT, NO WORDS, NO LETTERS, joyful and energetic mood'
    ]
  },
  
  'dia-dos-namorados': {
    textPrompts: [
      'Você é especialista em criar mensagens românticas para o Dia dos Namorados. Crie uma mensagem de amor única e apaixonada em português brasileiro. A mensagem deve ser romântica, sincera e expressar amor verdadeiro. Use no máximo 100 palavras e seja muito romântico.'
    ],
    imagePrompts: [
      'Romantic scene with red roses, soft candlelight, elegant setting, warm atmosphere, love theme, NO TEXT, NO WORDS, NO LETTERS, intimate and romantic mood, beautiful lighting, high quality',
      'Beautiful heart-shaped arrangement with flowers, soft pink and red colors, romantic atmosphere, NO TEXT, NO WORDS, NO LETTERS, love and passion theme, artistic composition',
      'Romantic sunset scene with warm colors, peaceful atmosphere, love in the air, NO TEXT, NO WORDS, NO LETTERS, dreamy and romantic mood'
    ]
  },
  
  'ano-novo': {
    textPrompts: [
      'Você é especialista em criar mensagens inspiradoras para o Ano Novo. Crie uma mensagem única e motivadora em português brasileiro para celebrar o Ano Novo. A mensagem deve transmitir esperança, novos começos e otimismo. Use no máximo 100 palavras e seja inspirador.'
    ],
    imagePrompts: [
      'New Year celebration with fireworks, golden lights, festive atmosphere, midnight celebration, NO TEXT, NO WORDS, NO LETTERS, new beginnings theme, spectacular and joyful, high quality',
      'Elegant New Year scene with champagne glasses, golden decorations, celebratory mood, NO TEXT, NO WORDS, NO LETTERS, luxury and celebration, beautiful lighting',
      'Fireworks display in night sky, colorful explosions, celebration atmosphere, new year magic, NO TEXT, NO WORDS, NO LETTERS, spectacular and inspiring'
    ]
  },
  
  'dia-dos-pais': {
    textPrompts: [
      'Você é especialista em criar mensagens carinhosas para o Dia dos Pais. Crie uma mensagem única e emocionante em português brasileiro que expresse gratidão, admiração e amor por um pai especial. Use no máximo 100 palavras e seja muito emotivo.'
    ],
    imagePrompts: [
      'Father and family scene with warm atmosphere, happy moments, love and care, NO TEXT, NO WORDS, NO LETTERS, fathers day theme, emotional and heartwarming, high quality',
      'Masculine and elegant composition with tools, books, or hobbies, warm lighting, NO TEXT, NO WORDS, NO LETTERS, father figure appreciation, strong and caring theme',
      'Family gathering scene with warm atmosphere, togetherness, love and support, NO TEXT, NO WORDS, NO LETTERS, paternal love theme'
    ]
  },
  
  formatura: {
    textPrompts: [
      'Você é especialista em criar mensagens inspiradoras para formatura. Crie uma mensagem única e motivadora em português brasileiro para celebrar uma formatura. A mensagem deve transmitir orgulho, conquista e esperança no futuro. Use no máximo 100 palavras e seja inspirador.'
    ],
    imagePrompts: [
      'Graduation celebration scene with cap and diploma, academic achievement, bright future ahead, NO TEXT, NO WORDS, NO LETTERS, success and accomplishment theme, inspiring and proud, high quality',
      'Academic setting with books, graduation cap, achievement symbols, bright lighting, NO TEXT, NO WORDS, NO LETTERS, education and success theme, inspiring composition',
      'Celebration of achievement with confetti, bright colors, success atmosphere, NO TEXT, NO WORDS, NO LETTERS, graduation pride and joy'
    ]
  },

  'bom-dia': {
    textPrompts: [
      'Você é especialista em criar mensagens inspiradoras de bom dia. Crie uma mensagem única e motivadora em português brasileiro para desejar um bom dia especial. A mensagem deve transmitir energia positiva, esperança e alegria para começar o dia. Use no máximo 100 palavras e seja inspirador.'
    ],
    imagePrompts: [
      'Beautiful sunrise scene with golden light, peaceful morning atmosphere, soft clouds, warm colors, NO TEXT, NO WORDS, NO LETTERS, new day beginning, inspiring and uplifting, high quality',
      'Morning coffee scene with warm sunlight, cozy atmosphere, peaceful start of day, NO TEXT, NO WORDS, NO LETTERS, good morning vibes, comfortable and welcoming',
      'Nature morning scene with dewdrops, fresh flowers, gentle sunlight, peaceful atmosphere, NO TEXT, NO WORDS, NO LETTERS, new day energy, beautiful and serene'
    ]
  },

  'boa-noite': {
    textPrompts: [
      'Você é especialista em criar mensagens tranquilas de boa noite. Crie uma mensagem única e relaxante em português brasileiro para desejar uma boa noite especial. A mensagem deve transmitir paz, tranquilidade e bons sonhos. Use no máximo 100 palavras e seja acolhedor.'
    ],
    imagePrompts: [
      'Peaceful night scene with moon and stars, soft lighting, tranquil atmosphere, dreamy colors, NO TEXT, NO WORDS, NO LETTERS, good night vibes, calm and serene, high quality',
      'Cozy bedroom scene with soft pillows, warm lighting, peaceful atmosphere, NO TEXT, NO WORDS, NO LETTERS, restful night, comfortable and relaxing',
      'Night sky with twinkling stars, peaceful moonlight, serene atmosphere, NO TEXT, NO WORDS, NO LETTERS, sweet dreams theme, beautiful and calming'
    ]
  },

  'boa-semana': {
    textPrompts: [
      'Você é especialista em criar mensagens motivadoras para início de semana. Crie uma mensagem única e energizante em português brasileiro para desejar uma boa semana. A mensagem deve transmitir motivação, produtividade e otimismo para os dias que virão. Use no máximo 100 palavras e seja motivador.'
    ],
    imagePrompts: [
      'Productive week scene with calendar, organized workspace, bright lighting, motivational atmosphere, NO TEXT, NO WORDS, NO LETTERS, new week energy, inspiring and organized, high quality',
      'Fresh start scene with clean desk, morning light, productive vibes, organized environment, NO TEXT, NO WORDS, NO LETTERS, week planning theme, efficient and motivating',
      'Success and achievement scene with goals, bright colors, motivational atmosphere, NO TEXT, NO WORDS, NO LETTERS, productive week ahead, inspiring and energetic'
    ]
  },

  'proverbios-biblicos': {
    textPrompts: [
      'Você é especialista em criar mensagens inspiradoras baseadas em provérbios bíblicos. Crie uma mensagem única e edificante em português brasileiro que transmita sabedoria, fé e encorajamento através de ensinamentos bíblicos. A mensagem deve ser inspiradora e cheia de sabedoria. Use no máximo 100 palavras e seja edificante.'
    ],
    imagePrompts: [
      'Peaceful biblical scene with open book, soft golden light, spiritual atmosphere, serene setting, NO TEXT, NO WORDS, NO LETTERS, wisdom and faith theme, inspiring and holy, high quality',
      'Spiritual scene with dove, olive branch, heavenly light, peaceful atmosphere, NO TEXT, NO WORDS, NO LETTERS, biblical wisdom theme, divine and serene',
      'Sacred scene with cross, gentle light rays, peaceful atmosphere, spiritual setting, NO TEXT, NO WORDS, NO LETTERS, faith and hope theme, holy and inspiring'
    ]
  },

  'mensagens-biblicas': {
    textPrompts: [
      'Você é especialista em criar mensagens bíblicas inspiradoras e encorajadoras. Crie uma mensagem única e edificante em português brasileiro que transmita amor, esperança e fé através de ensinamentos cristãos. A mensagem deve ser acolhedora e cheia de amor divino. Use no máximo 100 palavras e seja amoroso.'
    ],
    imagePrompts: [
      'Divine scene with heavenly light, peaceful atmosphere, spiritual setting, warm golden colors, NO TEXT, NO WORDS, NO LETTERS, biblical love theme, holy and comforting, high quality',
      'Christian scene with praying hands, soft light, peaceful atmosphere, spiritual setting, NO TEXT, NO WORDS, NO LETTERS, faith and prayer theme, divine and serene',
      'Sacred heart scene with warm light, loving atmosphere, spiritual setting, peaceful colors, NO TEXT, NO WORDS, NO LETTERS, divine love theme, holy and inspiring'
    ]
  }
};

const getPrompts = (cardType) => {
  return prompts[cardType] || prompts.aniversario; // fallback para aniversário
};

const getAllCardTypes = () => {
  return Object.keys(prompts);
};

module.exports = {
  getPrompts,
  getAllCardTypes,
  prompts
};