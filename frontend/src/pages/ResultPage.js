import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Download, Share2, RefreshCw, Edit3 } from 'lucide-react';
import html2canvas from 'html2canvas';
import toast from 'react-hot-toast';
import CardDisplay from '../components/CardDisplay';
import TextEditor from '../components/TextEditor';

import LoadingSpinner from '../components/LoadingSpinner';
import apiService from '../services/apiService';
import './ResultPage.css';

const ResultPage = () => {
  const { cardType } = useParams();
  const navigate = useNavigate();
  const cardRef = useRef(null);
  
  const [cardData, setCardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [textColor, setTextColor] = useState('#FFFF00'); // Cor amarela padrão

  const [downloading, setDownloading] = useState(false);
  const [regenerating, setRegenerating] = useState(false);
  const [showTextEditor, setShowTextEditor] = useState(false);
  const [textStyle, setTextStyle] = useState({
    fontSize: 14, // Tamanho padrão 14px
    fontFamily: 'Arial',
    isBold: true, // Negrito padrão
    isItalic: true, // Itálico padrão
    isUnderline: false,
    textAlign: 'center',
    color: '#FFFF00' // Cor amarela padrão
  });
  const [editedText, setEditedText] = useState('');

  useEffect(() => {
    generateCard();
  }, [cardType]);

  useEffect(() => {
    if (cardData && !editedText) {
      setEditedText(cardData.text);
    }
  }, [cardData, editedText]);

  const handleTextChange = (newTextData) => {
    setEditedText(newTextData.text);
    setTextStyle({
      fontSize: newTextData.fontSize,
      fontFamily: newTextData.fontFamily,
      isBold: newTextData.isBold,
      isItalic: newTextData.isItalic,
      isUnderline: newTextData.isUnderline,
      textAlign: newTextData.textAlign,
      color: newTextData.color
    });
  };

  const handleColorChange = (color) => {
    setTextColor(color);
    setTextStyle(prev => ({ ...prev, color }));
  };

  const generateCard = async () => {
    setLoading(true);
    
    try {
      const response = await apiService.generateCard(cardType);
      setCardData(response.data);
      toast.success('Cartão gerado com sucesso!');
    } catch (error) {
      console.error('Erro ao gerar cartão:', error);
      toast.error('Erro ao gerar cartão. Tente novamente.');
      
      // Fallback com dados de exemplo
      const timestamp = Date.now();
      const randomId = Math.floor(Math.random() * 10000);
      const colors = ['FF6B6B', '4ECDC4', '45B7D1', 'FFA07A', '98D8C8', 'F7DC6F', 'BB8FCE', '85C1E9', 'F8C471', '82E0AA'];
      const randomColor = colors[Math.floor(Math.random() * colors.length)];
      const secondColor = colors[(colors.indexOf(randomColor) + 1) % colors.length];
      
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
      
      setCardData({
        text: `Feliz ${cardType}! Que este momento especial seja repleto de alegria e boas energias.`,
        image: `data:image/svg+xml;base64,${btoa(svgContent)}`,
        cardType,
        generatedAt: new Date().toISOString()
      });
    } finally {
      setLoading(false);
    }
  };

  const handleRegenerate = async () => {
    console.log('🔄 handleRegenerate chamado');
    console.log('📋 cardType atual:', cardType);
    setRegenerating(true);
    
    try {
      toast.loading('Gerando novo cartão...', { id: 'regenerating' });
      console.log('📡 Fazendo requisição para apiService.generateCard...');
      const response = await apiService.generateCard(cardType);
      console.log('✅ Resposta recebida:', response);
      
      // Adicionar timestamp para forçar re-renderização
      const newCardData = {
        ...response.data,
        regeneratedAt: Date.now()
      };
      console.log('📝 Novo cardData:', newCardData);
      setCardData(newCardData);
      
      // Resetar o texto editado para mostrar o novo texto gerado
      setEditedText('');
      console.log('🔄 editedText resetado para mostrar novo texto');
      
      toast.success('Novo cartão gerado!', { id: 'regenerating' });
    } catch (error) {
      console.error('❌ Erro ao regenerar cartão:', error);
      toast.error('Erro ao gerar novo cartão', { id: 'regenerating' });
    } finally {
      setRegenerating(false);
    }
  };

  const handleDownload = async () => {
    if (!cardRef.current) return;
    
    setDownloading(true);
    
    try {
      toast.loading('Preparando download...', { id: 'download' });
      
      const canvas = await html2canvas(cardRef.current, {
        scale: 3,
        backgroundColor: '#ffffff',
        useCORS: true,
        allowTaint: true,
        logging: false,
        pixelRatio: window.devicePixelRatio || 1,
        imageTimeout: 15000,
        scrollX: 0,
        scrollY: 0,
        onclone: (clonedDoc) => {
          const clonedElement = clonedDoc.querySelector('.card-display');
          if (clonedElement) {
            clonedElement.style.transform = 'none';
            clonedElement.style.transition = 'none';
            clonedElement.style.animation = 'none';
            clonedElement.style.overflow = 'visible';
            clonedElement.style.opacity = '1';
            clonedElement.style.visibility = 'visible';
            
            // Garantir que todos os elementos sejam visíveis
            const allElements = clonedElement.querySelectorAll('*');
            allElements.forEach(el => {
              el.style.opacity = '1';
              el.style.transform = 'none';
              el.style.animation = 'none';
              el.style.visibility = 'visible';
            });
            
            // Garantir que o texto seja visível
            const textElements = clonedElement.querySelectorAll('.text-line');
            textElements.forEach(el => {
              el.style.opacity = '1';
              el.style.transform = 'none';
              el.style.animation = 'none';
              el.style.visibility = 'visible';
            });
          }
        }
      });
      
      // Criar uma nova canvas com melhor qualidade
      const highQualityCanvas = document.createElement('canvas');
      const ctx = highQualityCanvas.getContext('2d');
      
      // Definir tamanho em alta resolução
      const finalWidth = 1200;
      const finalHeight = 1200;
      highQualityCanvas.width = finalWidth;
      highQualityCanvas.height = finalHeight;
      
      // Configurar contexto para melhor qualidade
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.textRenderingOptimization = 'optimizeQuality';
      
      // Desenhar a imagem original redimensionada
      ctx.drawImage(canvas, 0, 0, finalWidth, finalHeight);
      
      const link = document.createElement('a');
      link.download = `cartao-${cardType}-${Date.now()}.png`;
      link.href = highQualityCanvas.toDataURL('image/png', 1.0);
      
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      toast.success('Cartão baixado com sucesso!', { id: 'download' });
    } catch (error) {
      console.error('Erro ao baixar cartão:', error);
      toast.error('Erro ao baixar cartão', { id: 'download' });
    } finally {
      setDownloading(false);
    }
  };

  const handleShare = async () => {
    if (!cardRef.current) return;
    
    try {
      if (navigator.share) {
        // Web Share API (mobile)
        const canvas = await html2canvas(cardRef.current, {
          scale: 3,
          backgroundColor: '#ffffff',
          useCORS: true,
          allowTaint: true,
          logging: false,
          pixelRatio: window.devicePixelRatio || 1,
          imageTimeout: 15000,
          scrollX: 0,
          scrollY: 0,
          onclone: (clonedDoc) => {
            const clonedElement = clonedDoc.querySelector('.card-display');
            if (clonedElement) {
              clonedElement.style.transform = 'none';
              clonedElement.style.transition = 'none';
              clonedElement.style.animation = 'none';
              clonedElement.style.overflow = 'visible';
              clonedElement.style.opacity = '1';
              clonedElement.style.visibility = 'visible';
              
              // Garantir que todos os elementos sejam visíveis
              const allElements = clonedElement.querySelectorAll('*');
              allElements.forEach(el => {
                el.style.opacity = '1';
                el.style.transform = 'none';
                el.style.animation = 'none';
                el.style.visibility = 'visible';
              });
              
              const textElements = clonedElement.querySelectorAll('.text-line');
              textElements.forEach(el => {
                el.style.opacity = '1';
                el.style.transform = 'none';
                el.style.animation = 'none';
                el.style.visibility = 'visible';
              });
            }
          }
        });
        
        // Criar uma nova canvas com melhor qualidade para compartilhamento
        const highQualityCanvas = document.createElement('canvas');
        const ctx = highQualityCanvas.getContext('2d');
        
        const finalWidth = 1200;
        const finalHeight = 1200;
        highQualityCanvas.width = finalWidth;
        highQualityCanvas.height = finalHeight;
        
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.textRenderingOptimization = 'optimizeQuality';
        
        ctx.drawImage(canvas, 0, 0, finalWidth, finalHeight);
        
        highQualityCanvas.toBlob(async (blob) => {
          const file = new File([blob], `cartao-${cardType}.png`, { type: 'image/png' });
          
          await navigator.share({
            title: `Cartão de ${cardType}`,
            text: 'Confira este cartão personalizado criado com IA!',
            files: [file]
          });
        }, 'image/png', 1.0);
      } else {
        // Fallback: copiar para clipboard
        const canvas = await html2canvas(cardRef.current, {
          scale: 3,
          backgroundColor: '#ffffff',
          useCORS: true,
          allowTaint: true,
          logging: false,
          pixelRatio: window.devicePixelRatio || 1,
          imageTimeout: 15000,
          scrollX: 0,
          scrollY: 0,
          onclone: (clonedDoc) => {
            const clonedElement = clonedDoc.querySelector('.card-display');
            if (clonedElement) {
              clonedElement.style.transform = 'none';
              clonedElement.style.transition = 'none';
              clonedElement.style.animation = 'none';
              clonedElement.style.overflow = 'visible';
              clonedElement.style.opacity = '1';
              clonedElement.style.visibility = 'visible';
              
              // Garantir que todos os elementos sejam visíveis
              const allElements = clonedElement.querySelectorAll('*');
              allElements.forEach(el => {
                el.style.opacity = '1';
                el.style.transform = 'none';
                el.style.animation = 'none';
                el.style.visibility = 'visible';
              });
              
              const textElements = clonedElement.querySelectorAll('.text-line');
              textElements.forEach(el => {
                el.style.opacity = '1';
                el.style.transform = 'none';
                el.style.animation = 'none';
                el.style.visibility = 'visible';
              });
            }
          }
        });
        
        // Criar uma nova canvas com melhor qualidade para clipboard
        const highQualityCanvas = document.createElement('canvas');
        const ctx = highQualityCanvas.getContext('2d');
        
        const finalWidth = 1200;
        const finalHeight = 1200;
        highQualityCanvas.width = finalWidth;
        highQualityCanvas.height = finalHeight;
        
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.textRenderingOptimization = 'optimizeQuality';
        
        ctx.drawImage(canvas, 0, 0, finalWidth, finalHeight);
        
        highQualityCanvas.toBlob(async (blob) => {
          await navigator.clipboard.write([
            new ClipboardItem({ 'image/png': blob })
          ]);
          toast.success('Cartão copiado para a área de transferência!');
        }, 'image/png', 1.0);
      }
    } catch (error) {
      console.error('Erro ao compartilhar:', error);
      toast.error('Erro ao compartilhar cartão');
    }
  };

  const getCardTypeName = (type) => {
    const names = {
      'natal': 'Natal',
      'pascoa': 'Páscoa',
      'dia-das-maes': 'Dia das Mães',
      'aniversario': 'Aniversário',
      'dia-dos-namorados': 'Dia dos Namorados',
      'ano-novo': 'Ano Novo',
      'dia-dos-pais': 'Dia dos Pais',
      'formatura': 'Formatura'
    };
    return names[type] || type;
  };

  if (loading) {
    return (
      <div className="result-loading">
        <LoadingSpinner size="large" />
        <div className="loading-content">
          <h2>Criando seu cartão personalizado...</h2>
          <p>Nossa IA está gerando conteúdo único para você</p>
          <div className="loading-steps">
            <div className="step active">Gerando mensagem personalizada</div>
            <div className="step active">Criando imagem exclusiva</div>
            <div className="step active">Finalizando cartão</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="result-page">
      {/* Header */}
      <motion.div 
        className="result-header"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <button 
          className="btn-back"
          onClick={() => navigate('/')}
          aria-label="Voltar para página inicial"
        >
          <ArrowLeft size={20} />
          Voltar
        </button>
        
        <h1 className="result-title">
          Cartão de {getCardTypeName(cardType)}
        </h1>
        
        <button 
          className="btn-regenerate"
          onClick={handleRegenerate}
          disabled={regenerating}
          aria-label="Gerar novo cartão"
        >
          <RefreshCw size={20} className={regenerating ? 'spinning' : ''} />
          {regenerating ? 'Gerando...' : 'Novo Cartão'}
        </button>
      </motion.div>

      <div className="result-content">
        {/* Text Editor */}
        {showTextEditor && (
          <motion.div 
            className="text-editor-container"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            <TextEditor
              initialText={editedText || cardData?.text}
              onTextChange={handleTextChange}
              textColor={textStyle.color}
              onColorChange={handleColorChange}
            />
          </motion.div>
        )}

        {/* Card Display */}
        <motion.div 
          className="card-container"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <CardDisplay
            ref={cardRef}
            text={editedText || cardData?.text}
            image={cardData?.image}
            textColor={textColor}
            cardType={cardType}
            textStyle={textStyle}
          />
        </motion.div>

        {/* Controls */}
        <motion.div 
          className="controls-panel"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="control-section">
            <h3>Personalizar</h3>
            
            <div className="editor-control">
              <button 
                className="editor-btn"
                onClick={() => setShowTextEditor(!showTextEditor)}
                aria-label="Editar texto do cartão"
              >
                <Edit3 size={16} />
                <span>Editar Texto</span>
              </button>
            </div>
            

          </div>

          <div className="control-section">
            <h3>Ações</h3>
            
            <div className="action-buttons">
              <button 
                className="btn btn-primary"
                onClick={handleDownload}
                disabled={downloading}
                aria-label="Baixar cartão"
              >
                <Download size={20} />
                {downloading ? 'Baixando...' : 'Baixar PNG'}
              </button>
              
              <button 
                className="btn btn-secondary"
                onClick={handleShare}
                aria-label="Compartilhar cartão"
              >
                <Share2 size={20} />
                Compartilhar
              </button>
            </div>
          </div>

          {cardData?.generatedAt && (
            <div className="card-info">
              <p className="generated-time">
                Gerado em {new Date(cardData.generatedAt).toLocaleString('pt-BR')}
              </p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default ResultPage;