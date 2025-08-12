import React from 'react';
import { Loader2, Sparkles } from 'lucide-react';
import './LoadingSpinner.css';

const LoadingSpinner = ({ 
  size = 'medium', 
  message = 'Carregando...', 
  type = 'default',
  className = '' 
}) => {
  const sizeClasses = {
    small: 'spinner-small',
    medium: 'spinner-medium',
    large: 'spinner-large'
  };

  const typeClasses = {
    default: 'spinner-default',
    primary: 'spinner-primary',
    ai: 'spinner-ai'
  };

  const renderSpinner = () => {
    if (type === 'ai') {
      return (
        <div className="ai-spinner">
          <Sparkles className="sparkle-icon sparkle-1" />
          <Sparkles className="sparkle-icon sparkle-2" />
          <Sparkles className="sparkle-icon sparkle-3" />
          <div className="ai-spinner-center">
            <Loader2 className="loader-icon" />
          </div>
        </div>
      );
    }

    return <Loader2 className="loader-icon" />;
  };

  return (
    <div className={`loading-spinner ${sizeClasses[size]} ${typeClasses[type]} ${className}`}>
      <div className="spinner-container">
        {renderSpinner()}
      </div>
      {message && (
        <div className="spinner-message">
          {message}
        </div>
      )}
    </div>
  );
};

export default LoadingSpinner;