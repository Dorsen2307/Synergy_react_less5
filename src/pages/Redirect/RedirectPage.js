import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './RedirectPage.css';

const RedirectPage = () => {
  const navigate = useNavigate();
  const [countdown, setCountdown] = useState(5);
  const [autoRedirect, setAutoRedirect] = useState(false);

  useEffect(() => {
    let timer;
    if (autoRedirect && countdown > 0) {
      timer = setTimeout(() => {
        setCountdown(countdown - 1);
      }, 1000);
    } else if (autoRedirect && countdown === 0) {
      handleRedirect();
    }

    return () => clearTimeout(timer);
  }, [autoRedirect, countdown]);

  const handleRedirect = () => {
    navigate('/');
  };

  const handleManualRedirect = () => {
    handleRedirect();
  };

  const toggleAutoRedirect = () => {
    setAutoRedirect(!autoRedirect);
    if (!autoRedirect) {
      setCountdown(5);
    }
  };

  return (
    <div className="redirect-page">
      <div className="redirect-container">
        <h1 className="redirect-title">🔄 Страница редиректа</h1>

        <div className="redirect-content">
          <p className="redirect-message">
            Нажмите кнопку ниже, чтобы вернуться на главную страницу
          </p>

          {autoRedirect && (
            <div className="countdown">
              <div className="countdown-circle">
                <span className="countdown-number">{countdown}</span>
              </div>
              <p className="countdown-text">
                Автоматический редирект через {countdown} секунд
              </p>
            </div>
          )}

          <div className="button-group">
            <button
              className="redirect-button"
              onClick={handleManualRedirect}
            >
              🔙 Перейти на главную
            </button>

            <button
              className={`auto-redirect-button ${autoRedirect ? 'active' : ''}`}
              onClick={toggleAutoRedirect}
            >
              {autoRedirect ? '⏸️ Отключить авторедирект' : '▶️ Включить авторедирект'}
            </button>
          </div>

          <div className="redirect-info">
            <p>ℹ️ После редиректа вы попадете на главную страницу</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RedirectPage;