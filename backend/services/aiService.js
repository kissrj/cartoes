const axios = require('axios');
const { getPrompts } = require('./promptService');
const { retryWithBackoff, arrayBufferToBase64 } = require('../utils/helpers');

class AIService {
  constructor() {
    this.groqApiKey = process.env.GROQ_API_KEY;
    this.huggingFaceApiKey = process.env.HUGGING_FACE_API_KEY;
    this.unsplashApiKey = process.env.UNSPLASH_ACCESS_KEY;
    this.deepaiApiKey = process.env.DEEPAI_API_KEY;
    
    console.log('🔑 DeepAI API Key carregada:', this.deepaiApiKey ? 'Sim' : 'Não');
    console.log('🌐 DeepAI API URL:', process.env.DEEPAI_API_URL);
    console.log('🔑 Unsplash API Key carregada:', this.unsplashApiKey ? 'Sim' : 'Não');
    console.log('🌐 Unsplash API URL:', process.env.UNSPLASH_API_URL);
    
    this.imageCache = new Map();
    this.textCache = new Map();
  }

  // Gerar texto personalizado usando Groq AI
  async generateText(cardType, customMessage = '') {
    // Removido cache para garantir textos únicos a cada geração
    console.log('📝 Gerando novo texto via IA...');

    try {
      const prompts = getPrompts(cardType);
      const systemPrompt = prompts.textPrompts[0];
      
      // Adicionar variabilidade para garantir mensagens únicas
      const variations = [
        'Crie uma mensagem única e especial',
        'Escreva uma mensagem carinhosa e original',
        'Gere uma mensagem criativa e tocante',
        'Desenvolva uma mensagem personalizada e emotiva',
        'Elabore uma mensagem inspiradora e afetuosa'
      ];
      
      const randomVariation = variations[Math.floor(Math.random() * variations.length)];
      const timestamp = Date.now();
      
      const userPrompt = customMessage 
        ? `${randomVariation} para ${cardType} incorporando esta ideia: "${customMessage}". Seja criativo e original (${timestamp}).`
        : `${randomVariation} para ${cardType}. Seja único e autêntico (${timestamp}).`;

      const response = await retryWithBackoff(async () => {
        return axios.post(
          process.env.GROQ_API_URL,
          {
            model: 'llama3-8b-8192',
            messages: [
              { role: 'system', content: systemPrompt },
              { role: 'user', content: userPrompt }
            ],
            max_tokens: 150,
            temperature: 0.9
          },
          {
            headers: {
              'Authorization': `Bearer ${this.groqApiKey}`,
              'Content-Type': 'application/json'
            },
            timeout: 30000
          }
        );
      });

      const generatedText = response.data.choices[0].message.content.trim();
      
      console.log('✅ Texto gerado com sucesso via Groq AI');
      return generatedText;
      
    } catch (error) {
      console.error('❌ Erro ao gerar texto:', error.message);
      
      // Fallback para mensagem padrão
      const fallbackMessages = {
        'natal': 'Que o Natal traga paz, amor e muita alegria para você e sua família! 🎄✨',
        'pascoa': 'Que a Páscoa renove suas esperanças e traga muita felicidade! 🐰🌸',
        'dia-das-maes': 'Para a pessoa mais especial do mundo: Feliz Dia das Mães! 💐❤️',
        'aniversario': 'Parabéns! Que este novo ano seja repleto de realizações e alegrias! 🎂🎉',
        'dia-dos-namorados': 'Todo dia é especial ao seu lado. Te amo! 💕💖',
        'ano-novo': 'Que o novo ano traga muitas conquistas e momentos felizes! 🎊✨',
        'dia-dos-pais': 'Para o melhor pai do mundo: Feliz Dia dos Pais! 👨‍👧‍👦❤️',
        'formatura': 'Parabéns pela conquista! O futuro é brilhante! 🎓🌟'
      };
      
      return fallbackMessages[cardType] || 'Feliz ocasião especial! Que este momento seja inesquecível! ✨';
    }
  }

  // Gerar imagem usando Hugging Face
  async generateImage(cardType) {
    // Removido cache para garantir imagens únicas a cada geração
    console.log('🖼️ Gerando nova imagem via IA...');

    try {
      const prompts = getPrompts(cardType);
      const basePrompt = prompts.imagePrompts[Math.floor(Math.random() * prompts.imagePrompts.length)];
      
      // Adicionar elementos aleatórios para garantir imagens únicas
      const styleVariations = [
        'artistic style, vibrant colors',
        'soft watercolor effect, dreamy',
        'modern minimalist, clean design',
        'vintage aesthetic, warm tones',
        'contemporary art style, bold'
      ];
      
      const lightingVariations = [
        'golden hour lighting',
        'soft ambient light',
        'dramatic lighting',
        'natural daylight',
        'warm evening glow'
      ];
      
      const randomStyle = styleVariations[Math.floor(Math.random() * styleVariations.length)];
      const randomLighting = lightingVariations[Math.floor(Math.random() * lightingVariations.length)];
      const timestamp = Date.now();
      
      const imagePrompt = `${basePrompt}, ${randomStyle}, ${randomLighting}, unique composition ${timestamp}`;
      
      // Tentar primeiro com DeepAI
      let imageUrl = await this.tryDeepAI(imagePrompt);
      
      // Se falhar, tentar com FLUX.1-dev
      if (!imageUrl) {
        imageUrl = await this.tryHuggingFaceModel('black-forest-labs/FLUX.1-dev', imagePrompt);
      }
      
      // Se falhar, tentar com Stable Diffusion
      if (!imageUrl) {
        imageUrl = await this.tryHuggingFaceModel('stabilityai/stable-diffusion-xl-base-1.0', imagePrompt);
      }
      
      if (imageUrl) {
        console.log('✅ Imagem gerada com sucesso');
        return imageUrl;
      }
      
      throw new Error('Todos os modelos de IA falharam');
      
    } catch (error) {
      console.error('❌ Erro ao gerar imagem com IA:', error.message);
      return await this.getFallbackImage(cardType);
    }
  }

  // Tentar gerar imagem com DeepAI
  async tryDeepAI(prompt) {
    try {
      console.log('🎨 Tentando gerar imagem com DeepAI...');
      console.log('📝 Prompt:', prompt);
      console.log('🔑 API Key presente:', !!this.deepaiApiKey);
      console.log('🌐 URL:', `${process.env.DEEPAI_API_URL}/text2img`);
      
      const response = await retryWithBackoff(async () => {
        return axios.post(
          `${process.env.DEEPAI_API_URL}/text2img`,
          `text=${encodeURIComponent(prompt)}`,
          {
            headers: {
              'api-key': this.deepaiApiKey,
              'Content-Type': 'application/x-www-form-urlencoded'
            },
            timeout: 60000
          }
        );
      });
      
      console.log('📊 Resposta DeepAI:', response.status, response.data);
      
      if (response.data && response.data.output_url) {
        console.log('✅ Imagem gerada com sucesso via DeepAI:', response.data.output_url);
        return response.data.output_url;
      }
      
      console.log('⚠️ DeepAI não retornou URL da imagem');
      return null;
    } catch (error) {
      console.error('❌ Erro ao gerar imagem com DeepAI:', error.message);
      if (error.response) {
        console.error('📊 Status:', error.response.status);
        console.error('📊 Data:', error.response.data);
      }
      return null;
    }
  }

  // Tentar gerar imagem com modelo específico do Hugging Face
  async tryHuggingFaceModel(model, prompt) {
    try {
      const response = await retryWithBackoff(async () => {
        return axios.post(
          `${process.env.HUGGING_FACE_API_URL}/${model}`,
          { inputs: prompt },
          {
            headers: {
              'Authorization': `Bearer ${this.huggingFaceApiKey}`,
              'Content-Type': 'application/json'
            },
            responseType: 'arraybuffer',
            timeout: 60000
          }
        );
      });

      const base64Image = arrayBufferToBase64(response.data);
      return `data:image/jpeg;base64,${base64Image}`;
      
    } catch (error) {
      console.error(`❌ Erro com modelo ${model}:`, error.message);
      return null;
    }
  }

  // Buscar imagem de fallback no Unsplash
  async getFallbackImage(cardType) {
    try {
      const searchTerms = {
        'natal': 'christmas decoration festive elegant artistic winter wonderland magical',
        'pascoa': 'easter spring flowers artistic pastel colors beautiful nature',
        'dia-das-maes': 'mothers day flowers bouquet elegant artistic beautiful arrangement',
        'aniversario': 'birthday celebration party colorful artistic festive elegant',
        'dia-dos-namorados': 'valentine love romantic artistic elegant beautiful roses',
        'ano-novo': 'new year celebration fireworks artistic elegant golden sparkle',
        'dia-dos-pais': 'father family happy artistic warm elegant portrait',
        'formatura': 'graduation celebration success artistic elegant achievement golden'
      };
      
      const query = searchTerms[cardType] || 'celebration happy';
      
      // Adicionar parâmetros aleatórios para garantir imagens diferentes
      const randomPage = Math.floor(Math.random() * 10) + 1;
      const timestamp = Date.now();
      
      console.log(`🔍 Buscando imagem no Unsplash para: ${query}`);
      console.log(`🔑 Usando chave: ${this.unsplashApiKey ? 'Configurada' : 'Não configurada'}`);
      
      const response = await retryWithBackoff(async () => {
        const requestUrl = process.env.UNSPLASH_API_URL;
        const requestParams = {
          query: `${query}`
        };
        
        // Tentar apenas com query para testar se orientation causa o erro 400
        
        // Remover parâmetros w e h que não são suportados no endpoint /photos/random
        // O Unsplash retorna imagens em tamanhos padrão
        
        // Remover parâmetros que podem causar erro 403
        // page, per_page, order_by, content_filter podem não ser suportados no endpoint /photos/random
        
        console.log(`🌐 URL da requisição: ${requestUrl}`);
        console.log(`📋 Parâmetros:`, requestParams);
        console.log(`🔐 Authorization header: Client-ID ${this.unsplashApiKey?.substring(0, 10)}...`);
        
        return axios.get(requestUrl, {
          params: requestParams,
          headers: {
            'Authorization': `Client-ID ${this.unsplashApiKey}`
          },
          timeout: 15000
        });
      });

      // Priorizar imagens de alta qualidade: full > regular > small
      const imageUrl = response.data.urls?.full || response.data.urls?.regular || response.data.urls?.small;
      
      if (imageUrl) {
        console.log('✅ Imagem de alta qualidade obtida do Unsplash');
        console.log(`📸 Resolução: ${response.data.width}x${response.data.height}`);
        console.log(`🎨 Descrição: ${response.data.alt_description || 'N/A'}`);
        return imageUrl;
      }
      
      throw new Error('Nenhuma imagem encontrada no Unsplash');
      
    } catch (error) {
      console.error('❌ Erro ao buscar imagem no Unsplash:', error.message);
      
      // Múltiplos fallbacks com diferentes serviços
      const timestamp = Date.now();
      const randomId = Math.floor(Math.random() * 10000);
      const colors = ['4CAF50', 'FF9800', '2196F3', '9C27B0', 'F44336', '00BCD4', 'FFEB3B', 'E91E63'];
      const randomColor = colors[Math.floor(Math.random() * colors.length)];
      
      // Gerar SVG único como fallback local
      const svgContent = `
        <svg width="600" height="600" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="grad${randomId}" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style="stop-color:#${randomColor};stop-opacity:1" />
              <stop offset="100%" style="stop-color:#${colors[(colors.indexOf(randomColor) + 1) % colors.length]};stop-opacity:1" />
            </linearGradient>
          </defs>
          <rect width="600" height="600" fill="url(#grad${randomId})" />
          <circle cx="${150 + Math.random() * 300}" cy="${150 + Math.random() * 300}" r="${50 + Math.random() * 100}" fill="rgba(255,255,255,0.2)" />
          <circle cx="${150 + Math.random() * 300}" cy="${150 + Math.random() * 300}" r="${30 + Math.random() * 60}" fill="rgba(255,255,255,0.1)" />
          <text x="300" y="320" font-family="Arial, sans-serif" font-size="36" font-weight="bold" text-anchor="middle" fill="white" text-shadow="2px 2px 4px rgba(0,0,0,0.5)">
            ${cardType.toUpperCase()}
          </text>
          <text x="300" y="360" font-family="Arial, sans-serif" font-size="18" text-anchor="middle" fill="rgba(255,255,255,0.8)">
            ID: ${randomId}
          </text>
        </svg>
      `;
      
      const svgDataUrl = `data:image/svg+xml;base64,${Buffer.from(svgContent).toString('base64')}`;
      console.log(`🎨 Usando SVG único gerado localmente para ${cardType}`);
      
      return svgDataUrl;
    }
  }

  // Limpar cache (útil para desenvolvimento)
  clearCache() {
    this.imageCache.clear();
    this.textCache.clear();
    console.log('🧹 Cache limpo');
  }
}

module.exports = new AIService();