const validCardTypes = [
  'natal', 'pascoa', 'dia-das-maes', 'aniversario', 
  'dia-dos-namorados', 'ano-novo', 'dia-dos-pais', 'formatura',
  'bom-dia', 'boa-noite', 'boa-semana', 'proverbios-biblicos', 'mensagens-biblicas'
];

const validateCardType = (req, res, next) => {
  const { cardType } = req.body;
  
  if (!cardType) {
    return res.status(400).json({
      success: false,
      error: 'Tipo de cartão é obrigatório',
      validTypes: validCardTypes
    });
  }
  
  if (!validCardTypes.includes(cardType)) {
    return res.status(400).json({
      success: false,
      error: 'Tipo de cartão inválido',
      received: cardType,
      validTypes: validCardTypes
    });
  }
  
  next();
};

const validateTextLength = (req, res, next) => {
  const { customMessage } = req.body;
  
  if (customMessage && customMessage.length > 500) {
    return res.status(400).json({
      success: false,
      error: 'Mensagem personalizada muito longa (máximo 500 caracteres)',
      currentLength: customMessage.length
    });
  }
  
  next();
};

module.exports = {
  validateCardType,
  validateTextLength,
  validCardTypes
};