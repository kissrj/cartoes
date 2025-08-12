import React, { forwardRef, useState, useEffect } from 'react';
import './CardDisplay.css';

const CardDisplay = forwardRef(({ 
  text, 
  image, 
  textColor = '#FFFF00', // Cor amarela padrão
  cardType,
  textStyle = {} // Novo prop para estilos de texto
}, ref) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [fontSize, setFontSize] = useState(textStyle.fontSize || 14); // Tamanho padrão 14px
  const [lines, setLines] = useState([]);

  // Calcular tamanho da fonte baseado no comprimento do texto ou usar o personalizado
  useEffect(() => {
    if (!text) return;
    
    // Se há um fontSize personalizado, usar ele
    if (textStyle.fontSize) {
      setFontSize(textStyle.fontSize);
      return;
    }
    
    // Usar tamanho padrão de 14px
    setFontSize(14);
  }, [text, textStyle.fontSize]);

  // Quebrar texto em linhas
  useEffect(() => {
    if (!text) return;
    
    // Ajustar caracteres por linha baseado no tamanho da fonte
    let maxCharsPerLine;
    if (fontSize >= 24) maxCharsPerLine = 30;
    else if (fontSize >= 20) maxCharsPerLine = 35;
    else if (fontSize >= 18) maxCharsPerLine = 40;
    else maxCharsPerLine = 45;
    
    // Dividir o texto em frases primeiro
    const sentences = text.split(/(?<=[.!?])\s+/).filter(sentence => sentence.trim());
    const newLines = [];
    let currentLine = '';
    
    for (const sentence of sentences) {
      const words = sentence.split(' ');
      let sentenceLine = '';
      
      for (const word of words) {
        const testSentenceLine = sentenceLine ? `${sentenceLine} ${word}` : word;
        
        if (testSentenceLine.length <= maxCharsPerLine) {
          sentenceLine = testSentenceLine;
        } else {
          // Se a linha atual + nova frase não cabe, finaliza a linha atual
          if (currentLine && sentenceLine) {
            const testCurrentLine = `${currentLine} ${sentenceLine}`;
            if (testCurrentLine.length <= maxCharsPerLine) {
              currentLine = testCurrentLine;
              sentenceLine = word;
            } else {
              newLines.push(currentLine);
              currentLine = sentenceLine;
              sentenceLine = word;
            }
          } else if (sentenceLine) {
            newLines.push(sentenceLine);
            sentenceLine = word;
          } else {
            // Palavra muito longa, quebra forçadamente
            if (word.length > maxCharsPerLine) {
              const chunks = word.match(new RegExp(`.{1,${maxCharsPerLine}}`, 'g')) || [word];
              newLines.push(...chunks.slice(0, -1));
              sentenceLine = chunks[chunks.length - 1];
            } else {
              sentenceLine = word;
            }
          }
        }
      }
      
      // Adicionar a frase completa à linha atual ou criar nova linha
      if (sentenceLine) {
        if (currentLine) {
          const testLine = `${currentLine} ${sentenceLine}`;
          if (testLine.length <= maxCharsPerLine) {
            currentLine = testLine;
          } else {
            newLines.push(currentLine);
            currentLine = sentenceLine;
          }
        } else {
          currentLine = sentenceLine;
        }
      }
    }
    
    if (currentLine) {
      newLines.push(currentLine);
    }
    
    // Aumentar o limite de linhas para acomodar frases completas
    const maxLines = 20; // Aumentado para permitir textos mais longos
    if (newLines.length > maxLines) {
      setLines(newLines.slice(0, maxLines));
    } else {
      setLines(newLines);
    }
  }, [text, fontSize]);

  const handleImageLoad = () => {
    setImageLoaded(true);
    setImageError(false);
  };

  const handleImageError = () => {
    setImageError(true);
    setImageLoaded(false);
  };

  const getCardTypeColor = (type) => {
    const colors = {
      'natal': '#c41e3a',
      'pascoa': '#ff6b35',
      'dia-das-maes': '#e91e63',
      'aniversario': '#9c27b0',
      'dia-dos-namorados': '#e91e63',
      'ano-novo': '#ffc107',
      'dia-dos-pais': '#2196f3',
      'formatura': '#4caf50',
      'bom-dia': '#ff9800',
      'boa-noite': '#3f51b5',
      'boa-semana': '#009688',
      'proverbios-biblicos': '#795548',
      'mensagens-biblicas': '#607d8b'
    };
    return colors[type] || '#667eea';
  };

  const getCardTypeEmoji = (type) => {
    const emojis = {
      'natal': '🎄',
      'pascoa': '🐰',
      'dia-das-maes': '💐',
      'aniversario': '🎂',
      'dia-dos-namorados': '💕',
      'ano-novo': '🎊',
      'dia-dos-pais': '👨‍👧‍👦',
      'formatura': '🎓',
      'bom-dia': '🌅',
      'boa-noite': '🌙',
      'boa-semana': '📅',
      'proverbios-biblicos': '📖',
      'mensagens-biblicas': '✝️'
    };
    return emojis[type] || '✨';
  };

  return (
    <div className="card-display-wrapper">
      <div 
        ref={ref}
        className="card-display"
        style={{
          '--card-color': getCardTypeColor(cardType)
        }}
      >
        {/* Background Image */}
        <div className="card-background">
          {image && !imageError ? (
            <>
              <img
                key={`${image}-${Date.now()}`}
                src={image}
                alt="Fundo do cartão"
                className={`background-image ${imageLoaded ? 'loaded' : ''}`}
                onLoad={handleImageLoad}
                onError={handleImageError}
                crossOrigin="anonymous"
              />
              {!imageLoaded && (
                <div className="image-loading">
                  <div className="loading-spinner"></div>
                </div>
              )}
            </>
          ) : (
            <div className="fallback-background">
              <div className="fallback-pattern"></div>
              <div className="fallback-emoji">
                {getCardTypeEmoji(cardType)}
              </div>
            </div>
          )}
        </div>

        {/* Overlay for better text readability */}
        <div className="card-overlay"></div>

        {/* Text Content */}
        <div className="card-content">
          {text && (
            <div 
              className="card-text"
              style={{
                color: textStyle.color || textColor,
                fontSize: `${fontSize}px`,
                fontFamily: textStyle.fontFamily || 'Arial',
                fontWeight: textStyle.isBold !== undefined ? (textStyle.isBold ? 'bold' : 'normal') : 'bold', // Negrito padrão
                fontStyle: textStyle.isItalic !== undefined ? (textStyle.isItalic ? 'italic' : 'normal') : 'italic', // Itálico padrão
                textDecoration: textStyle.isUnderline ? 'underline' : 'none',
                textAlign: textStyle.textAlign || 'center',
                textShadow: `
                  2px 2px 4px rgba(0, 0, 0, 0.8),
                  -1px -1px 2px rgba(0, 0, 0, 0.5),
                  1px -1px 2px rgba(0, 0, 0, 0.5),
                  -1px 1px 2px rgba(0, 0, 0, 0.5),
                  1px 1px 2px rgba(0, 0, 0, 0.5)
                `
              }}
            >
              {lines.map((line, index) => (
                <div key={index} className="text-line">
                  {line}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Decorative Elements */}
        <div className="card-decorations">
          <div className="decoration decoration-top-left"></div>
          <div className="decoration decoration-top-right"></div>
          <div className="decoration decoration-bottom-left"></div>
          <div className="decoration decoration-bottom-right"></div>
        </div>

        {/* Card Border */}
        <div className="card-border"></div>
      </div>
    </div>
  );
});

CardDisplay.displayName = 'CardDisplay';

export default CardDisplay;