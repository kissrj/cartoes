// Função para retry com backoff exponencial
const retryWithBackoff = async (fn, maxRetries = 3, baseDelay = 1000) => {
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      if (attempt === maxRetries) {
        throw error;
      }
      
      const delay = baseDelay * Math.pow(2, attempt - 1);
      console.log(`⏳ Tentativa ${attempt} falhou, tentando novamente em ${delay}ms...`);
      
      await new Promise(resolve => setTimeout(resolve, delay));
    }
  }
};

// Converter ArrayBuffer para Base64
const arrayBufferToBase64 = (buffer) => {
  const bytes = new Uint8Array(buffer);
  let binary = '';
  
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  
  return Buffer.from(binary, 'binary').toString('base64');
};

// Validar URL
const isValidUrl = (string) => {
  try {
    new URL(string);
    return true;
  } catch (_) {
    return false;
  }
};

// Sanitizar texto
const sanitizeText = (text) => {
  if (!text || typeof text !== 'string') {
    return '';
  }
  
  return text
    .trim()
    .replace(/[<>"'&]/g, '') // Remove caracteres perigosos
    .substring(0, 500); // Limita tamanho
};

// Gerar ID único
const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

// Formatar data
const formatDate = (date = new Date()) => {
  return date.toLocaleString('pt-BR', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });
};

// Calcular tamanho de fonte baseado no comprimento do texto
const calculateFontSize = (textLength, baseSize = 24) => {
  if (textLength < 50) return baseSize;
  if (textLength < 100) return baseSize - 2;
  if (textLength < 150) return baseSize - 4;
  if (textLength < 200) return baseSize - 6;
  return baseSize - 8;
};

// Quebrar texto em linhas
const breakTextIntoLines = (text, maxCharsPerLine = 40) => {
  const words = text.split(' ');
  const lines = [];
  let currentLine = '';
  
  for (const word of words) {
    if ((currentLine + word).length <= maxCharsPerLine) {
      currentLine += (currentLine ? ' ' : '') + word;
    } else {
      if (currentLine) {
        lines.push(currentLine);
        currentLine = word;
      } else {
        // Palavra muito longa, quebra forçadamente
        lines.push(word);
      }
    }
  }
  
  if (currentLine) {
    lines.push(currentLine);
  }
  
  return lines;
};

// Validar chaves de API
const validateApiKeys = () => {
  const requiredKeys = [
    'GROQ_API_KEY',
    'HUGGING_FACE_API_KEY',
    'UNSPLASH_ACCESS_KEY'
  ];
  
  const missingKeys = requiredKeys.filter(key => !process.env[key]);
  
  if (missingKeys.length > 0) {
    console.warn('⚠️ Chaves de API faltando:', missingKeys.join(', '));
    console.warn('⚠️ Algumas funcionalidades podem não funcionar corretamente.');
    return false;
  }
  
  console.log('✅ Todas as chaves de API estão configuradas');
  return true;
};

// Log de performance
const logPerformance = (operation, startTime) => {
  const duration = Date.now() - startTime;
  console.log(`⏱️ ${operation} executado em ${duration}ms`);
  return duration;
};

module.exports = {
  retryWithBackoff,
  arrayBufferToBase64,
  isValidUrl,
  sanitizeText,
  generateId,
  formatDate,
  calculateFontSize,
  breakTextIntoLines,
  validateApiKeys,
  logPerformance
};