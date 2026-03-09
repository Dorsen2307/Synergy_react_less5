import React, { useState, useEffect } from 'react';
import './WelcomeMessage.css';

const WelcomeMessage = () => {
  const [currentDateTime, setCurrentDateTime] = useState(new Date());
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [viewport, setViewport] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
    pixelRatio: window.devicePixelRatio || 1,
    virtualWidth: window.screen.width,
    virtualHeight: window.screen.height
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentDateTime(new Date());
    }, 1000);

    const handleMouseMove = (event) => {
      setMousePosition({
        x: event.clientX,
        y: event.clientY
      });
    };

    const handleResize = () => {
      setViewport({
        width: window.innerWidth,
        height: window.innerHeight,
        pixelRatio: window.devicePixelRatio || 1,
        virtualWidth: window.screen.width,
        virtualHeight: window.screen.height
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', handleResize);

    return () => {
      clearInterval(timer);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const formatDate = (date) => {
    return date.toLocaleDateString('ru-RU', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString('ru-RU', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      timeZoneName: 'short'
    });
  };

  const getUserAgent = () => {
    const ua = navigator.userAgent;
    const browser = getBrowserInfo(ua);
    const os = getOSInfo(ua);
    return { browser, os, full: ua };
  };

  const getBrowserInfo = (ua) => {
    if (ua.includes('Firefox')) return 'Firefox';
    if (ua.includes('Chrome')) return 'Chrome';
    if (ua.includes('Safari')) return 'Safari';
    if (ua.includes('Edg')) return 'Edge';
    return 'Другой';
  };

  const getOSInfo = (ua) => {
    if (ua.includes('Windows')) return 'Windows';
    if (ua.includes('Mac OS')) return 'macOS';
    if (ua.includes('Linux')) return 'Linux';
    if (ua.includes('Android')) return 'Android';
    if (ua.includes('iPhone')) return 'iOS';
    return 'Другая';
  };

  const userAgent = getUserAgent();

  return (
    <div className="welcome-message">
      <h1 className="welcome-title">👋 Добро пожаловать!</h1>

      <div className="info-grid">
        {/* Дата и время */}
        <div className="info-card">
          <div className="info-icon">📅</div>
          <h3>Дата и время</h3>
          <div className="info-content">
            <p className="date">{formatDate(currentDateTime)}</p>
            <p className="time">{formatTime(currentDateTime)}</p>
            <p className="timezone">
              Часовой пояс: {Intl.DateTimeFormat().resolvedOptions().timeZone}
            </p>
          </div>
        </div>

        {/* UserAgent */}
        <div className="info-card">
          <div className="info-icon">🌐</div>
          <h3>Информация о системе</h3>
          <div className="info-content">
            <p><strong>Браузер:</strong> {userAgent.browser}</p>
            <p><strong>ОС:</strong> {userAgent.os}</p>
            <details className="ua-details">
              <summary>Подробнее</summary>
              <p className="ua-full">{userAgent.full}</p>
            </details>
          </div>
        </div>

        {/* Viewport */}
        <div className="info-card">
          <div className="info-icon">📱</div>
          <h3>Viewport</h3>
          <div className="info-content">
            <p><strong>Виртуальные:</strong> {viewport.width}x{viewport.height}</p>
            <p><strong>Физические:</strong> {Math.round(viewport.width * viewport.pixelRatio)}x{Math.round(viewport.height * viewport.pixelRatio)}</p>
            <p><strong>Плотность:</strong> {viewport.pixelRatio.toFixed(2)}x</p>
            <p><strong>Экран:</strong> {viewport.virtualWidth}x{viewport.virtualHeight}</p>
          </div>
        </div>

        {/* Координаты мыши */}
        <div className="info-card">
          <div className="info-icon">🖱️</div>
          <h3>Позиция курсора</h3>
          <div className="info-content">
            <p>X: {mousePosition.x}px</p>
            <p>Y: {mousePosition.y}px</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WelcomeMessage;