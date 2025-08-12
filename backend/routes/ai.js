const express = require('express');
const router = express.Router();
const aiService = require('../services/aiService');
const { validateCardType } = require('../middleware/validation');

// Rota para gerar cartão completo (texto + imagem)
router.post('/generate-card', validateCardType, async (req, res) => {
  try {
    const { cardType, customMessage, timestamp } = req.body;
    
    console.log(`🎨 Gerando cartão do tipo: ${cardType}`);
    console.log(`⏰ Timestamp da requisição: ${timestamp}`);
    console.log(`💬 Mensagem customizada: ${customMessage || 'Nenhuma'}`);
    
    // Gerar texto e imagem em paralelo para melhor performance
    const [textResult, imageResult] = await Promise.allSettled([
      aiService.generateText(cardType, customMessage),
      aiService.generateImage(cardType)
    ]);
    
    console.log(`📝 Status da geração de texto: ${textResult.status}`);
    if (textResult.status === 'fulfilled') {
      console.log(`✅ Texto gerado: ${textResult.value.substring(0, 100)}...`);
    } else {
      console.log(`❌ Erro na geração de texto: ${textResult.reason}`);
    }
    
    // Processar resultado do texto
    const text = textResult.status === 'fulfilled' 
      ? textResult.value 
      : `Feliz ${cardType}! Que este momento especial seja repleto de alegria e boas energias.`;
    
    // Processar resultado da imagem
    const image = imageResult.status === 'fulfilled'
      ? imageResult.value
      : await aiService.getFallbackImage(cardType);
    
    res.json({
      success: true,
      data: {
        text,
        image,
        cardType,
        generatedAt: new Date().toISOString()
      }
    });
    
  } catch (error) {
    console.error('Erro ao gerar cartão:', error);
    res.status(500).json({
      success: false,
      error: 'Erro ao gerar cartão',
      message: error.message
    });
  }
});

// Rota para gerar apenas texto
router.post('/generate-text', validateCardType, async (req, res) => {
  try {
    const { cardType, customMessage } = req.body;
    
    const text = await aiService.generateText(cardType, customMessage);
    
    res.json({
      success: true,
      data: { text, cardType }
    });
    
  } catch (error) {
    console.error('Erro ao gerar texto:', error);
    res.status(500).json({
      success: false,
      error: 'Erro ao gerar texto',
      message: error.message
    });
  }
});

// Rota para gerar apenas imagem
router.post('/generate-image', validateCardType, async (req, res) => {
  try {
    const { cardType } = req.body;
    
    const image = await aiService.generateImage(cardType);
    
    res.json({
      success: true,
      data: { image, cardType }
    });
    
  } catch (error) {
    console.error('Erro ao gerar imagem:', error);
    res.status(500).json({
      success: false,
      error: 'Erro ao gerar imagem',
      message: error.message
    });
  }
});

// Rota para listar tipos de cartões disponíveis
router.get('/card-types', (req, res) => {
  const cardTypes = [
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
  
  res.json({
    success: true,
    data: cardTypes
  });
});

module.exports = router;