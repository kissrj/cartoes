import axios from 'axios';

// Configuração base da API
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';

// Criar instância do axios com configurações padrão
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000, // 30 segundos
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para requests
api.interceptors.request.use(
  (config) => {
    console.log(`🚀 API Request: ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('❌ Request Error:', error);
    return Promise.reject(error);
  }
);

// Interceptor para responses
api.interceptors.response.use(
  (response) => {
    console.log(`✅ API Response: ${response.status} ${response.config.url}`);
    return response;
  },
  (error) => {
    console.error('❌ Response Error:', error.response?.status, error.response?.data || error.message);
    return Promise.reject(error);
  }
);

// Função para lidar com erros de API
const handleApiError = (error, fallbackMessage = 'Erro inesperado') => {
  if (error.response) {
    // Erro com resposta do servidor
    const { status, data } = error.response;
    const message = data?.message || data?.error || `Erro ${status}`;
    
    switch (status) {
      case 400:
        return { error: message || 'Dados inválidos' };
      case 404:
        return { error: 'Recurso não encontrado' };
      case 429:
        return { error: 'Muitas tentativas. Tente novamente em alguns minutos.' };
      case 500:
        return { error: 'Erro interno do servidor' };
      default:
        return { error: message || fallbackMessage };
    }
  } else if (error.request) {
    // Erro de rede
    return { error: 'Erro de conexão. Verifique sua internet.' };
  } else {
    // Erro de configuração
    return { error: fallbackMessage };
  }
};

// Função para retry com backoff exponencial
const retryWithBackoff = async (fn, maxRetries = 3, baseDelay = 1000) => {
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      if (attempt === maxRetries) {
        throw error;
      }
      
      // Não fazer retry para erros 4xx (exceto 429)
      if (error.response?.status >= 400 && error.response?.status < 500 && error.response?.status !== 429) {
        throw error;
      }
      
      const delay = baseDelay * Math.pow(2, attempt - 1);
      console.log(`🔄 Tentativa ${attempt} falhou. Tentando novamente em ${delay}ms...`);
      await new Promise(resolve => setTimeout(resolve, delay));
    }
  }
};

// Serviços da API
const apiService = {
  // Buscar tipos de cartões disponíveis
  async getCardTypes() {
    try {
      const response = await retryWithBackoff(() => api.get('/ai/card-types'));
      
      if (response.data.success) {
        return {
          success: true,
          data: response.data.data
        };
      } else {
        throw new Error(response.data.message || 'Erro ao buscar tipos de cartões');
      }
    } catch (error) {
      console.error('Erro ao buscar tipos de cartões:', error);
      
      // Fallback com tipos de cartões padrão
      const fallbackCardTypes = [
        { id: 'natal', name: 'Natal', emoji: '🎄', color: '#c41e3a' },
        { id: 'pascoa', name: 'Páscoa', emoji: '🐰', color: '#ff6b35' },
        { id: 'dia-das-maes', name: 'Dia das Mães', emoji: '💐', color: '#e91e63' },
        { id: 'aniversario', name: 'Aniversário', emoji: '🎂', color: '#9c27b0' },
        { id: 'dia-dos-namorados', name: 'Dia dos Namorados', emoji: '💕', color: '#e91e63' },
        { id: 'ano-novo', name: 'Ano Novo', emoji: '🎊', color: '#ffc107' },
        { id: 'dia-dos-pais', name: 'Dia dos Pais', emoji: '👨‍👧‍👦', color: '#2196f3' },
        { id: 'formatura', name: 'Formatura', emoji: '🎓', color: '#4caf50' },
        { id: 'bom-dia', name: 'Bom Dia', emoji: '🌅', color: '#ff9800' },
        { id: 'boa-noite', name: 'Boa Noite', emoji: '🌙', color: '#3f51b5' },
        { id: 'boa-semana', name: 'Boa Semana', emoji: '📅', color: '#009688' },
        { id: 'proverbios-biblicos', name: 'Provérbios Bíblicos', emoji: '📖', color: '#795548' },
        { id: 'mensagens-biblicas', name: 'Mensagens Bíblicas', emoji: '✝️', color: '#607d8b' }
      ];
      
      return {
        success: true,
        data: fallbackCardTypes,
        fallback: true
      };
    }
  },

  // Gerar cartão completo (texto + imagem)
  async generateCard(cardType, customMessage = '') {
    try {
      // Adicionar timestamp para forçar geração única
      const timestamp = Date.now();
      const response = await retryWithBackoff(
        () => api.post('/ai/generate-card', {
          cardType,
          customMessage: customMessage.trim(),
          timestamp // Força nova geração a cada chamada
        }),
        3,
        2000 // 2 segundos de delay inicial para geração de cartão
      );
      
      if (response.data.success) {
        return {
          success: true,
          data: response.data.data
        };
      } else {
        throw new Error(response.data.message || 'Erro ao gerar cartão');
      }
    } catch (error) {
      console.error('Erro ao gerar cartão:', error);
      const errorResult = handleApiError(error, 'Erro ao gerar cartão');
      
      // Fallback com dados padrão
      const fallbackData = {
        text: customMessage || this.getFallbackMessage(cardType),
        image: this.getFallbackImage(cardType),
        cardType,
        fallback: true
      };
      
      return {
        success: false,
        data: fallbackData,
        error: errorResult.error
      };
    }
  },

  // Gerar apenas texto
  async generateText(cardType, customMessage = '') {
    try {
      const response = await retryWithBackoff(
        () => api.post('/generate-text', {
          cardType,
          customMessage: customMessage.trim()
        })
      );
      
      if (response.data.success) {
        return {
          success: true,
          data: response.data.data
        };
      } else {
        throw new Error(response.data.message || 'Erro ao gerar texto');
      }
    } catch (error) {
      console.error('Erro ao gerar texto:', error);
      const errorResult = handleApiError(error, 'Erro ao gerar texto');
      
      return {
        success: false,
        data: {
          text: customMessage || this.getFallbackMessage(cardType),
          fallback: true
        },
        error: errorResult.error
      };
    }
  },

  // Gerar apenas imagem
  async generateImage(cardType) {
    try {
      const response = await retryWithBackoff(
        () => api.post('/generate-image', { cardType }),
        3,
        3000 // 3 segundos de delay inicial para geração de imagem
      );
      
      if (response.data.success) {
        return {
          success: true,
          data: response.data.data
        };
      } else {
        throw new Error(response.data.message || 'Erro ao gerar imagem');
      }
    } catch (error) {
      console.error('Erro ao gerar imagem:', error);
      const errorResult = handleApiError(error, 'Erro ao gerar imagem');
      
      return {
        success: false,
        data: {
          image: this.getFallbackImage(cardType),
          fallback: true
        },
        error: errorResult.error
      };
    }
  },

  // Mensagens de fallback por tipo de cartão
  getFallbackMessage(cardType) {
    const messages = {
      'natal': 'Que este Natal traga muita paz, amor e alegria para você e sua família! 🎄✨',
      'pascoa': 'Que a Páscoa renove suas esperanças e traga muita felicidade! 🐰🌸',
      'dia-das-maes': 'Para a pessoa mais especial do mundo: obrigado por todo amor e carinho! 💐❤️',
      'aniversario': 'Parabéns! Que este novo ano seja repleto de realizações e momentos especiais! 🎂🎉',
      'dia-dos-namorados': 'Você é minha pessoa favorita no mundo inteiro! Te amo muito! 💕💖',
      'ano-novo': 'Que o novo ano traga muitas conquistas, saúde e felicidade! 🎊✨',
      'dia-dos-pais': 'Para o melhor pai do mundo: obrigado por ser meu exemplo e inspiração! 👨‍👧‍👦💙',
      'formatura': 'Parabéns pela conquista! Que este seja apenas o início de muitas realizações! 🎓🌟',
      'bom-dia': 'Bom dia! Que este novo dia seja repleto de energia positiva e boas oportunidades! 🌅✨',
      'boa-noite': 'Boa noite! Que você tenha um descanso tranquilo e sonhos maravilhosos! 🌙💤',
      'boa-semana': 'Boa semana! Que os próximos dias sejam produtivos e cheios de conquistas! 📅💪',
      'proverbios-biblicos': 'Que a sabedoria divina ilumine seus caminhos e fortaleça sua fé! 📖🙏',
      'mensagens-biblicas': 'Que o amor de Deus esteja sempre presente em sua vida e em seu coração! ✝️💖'
    };
    
    return messages[cardType] || 'Desejando momentos especiais e muita felicidade! ✨💖';
  },

  // Imagens de fallback por tipo de cartão
  getFallbackImage(cardType) {
    const timestamp = Date.now();
    const randomId = Math.floor(Math.random() * 10000);
    
    // Cores para diferentes tipos de cartão
    const colors = ['FF6B6B', '4ECDC4', '45B7D1', 'FFA07A', '98D8C8', 'F7DC6F', 'BB8FCE', '85C1E9', 'F8C471', '82E0AA'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    const secondColor = colors[(colors.indexOf(randomColor) + 1) % colors.length];
    
    // Gerar SVG único para cada tipo de cartão
    const svgContent = `
      <svg width="600" height="600" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="grad${randomId}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#${randomColor};stop-opacity:1" />
            <stop offset="100%" style="stop-color:#${secondColor};stop-opacity:1" />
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
    
    const svgDataUrl = `data:image/svg+xml;base64,${btoa(svgContent)}`;
    console.log(`🎨 Frontend: Usando SVG único para ${cardType}`);
    
    return svgDataUrl;
  },

  // Verificar status da API
  async checkHealth() {
    try {
      const response = await api.get('/health');
      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      console.error('Erro ao verificar status da API:', error);
      return {
        success: false,
        error: 'API indisponível'
      };
    }
  }
};

export default apiService;