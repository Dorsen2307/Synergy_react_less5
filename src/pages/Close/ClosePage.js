import React, { useState } from 'react';
import './ClosePage.css';

const ClosePage = () => {
  const [popupWindow, setPopupWindow] = useState(null);
  const [popupClosed, setPopupClosed] = useState(false);
  const [error, setError] = useState('');

  // Попытка закрыть текущее окно (вызовет ошибку/предупреждение)
  const tryCloseCurrentWindow = () => {
    try {
      setError('');
      const currentWindow = window.open("", "_self");

      if (currentWindow) {
        // Проверяем, может ли скрипт закрыть это окно
        if (!currentWindow.closed) {
          // В консоли браузера появится предупреждение
          console.warn('Попытка закрыть окно, которое не было открыто скриптом');
          currentWindow.close();

          // Проверяем, закрылось ли окно
          setTimeout(() => {
            if (!currentWindow.closed) {
              setError('❌ Окно не закрылось. Браузер заблокировал попытку.');
            }
          }, 100);
        }
      }
    } catch (err) {
      setError(`❌ Ошибка: ${err.message}`);
    }
  };

  // Открыть новое окно через скрипт
  const openScriptWindow = () => {
    // Закрываем предыдущее popup окно, если оно открыто
    if (popupWindow && !popupWindow.closed) {
      popupWindow.close();
    }

    setPopupClosed(false);
    setError('');

    // Открываем новое окно через скрипт
    const newWindow = window.open(
      'about:blank',
      '_blank',
      'width=500,height=400,left=200,top=200,resizable=yes,scrollbars=yes'
    );

    if (newWindow) {
      // Записываем содержимое в новое окно
      newWindow.document.write(`
        <!DOCTYPE html>
        <html lang="ru">
        <head>
          <title>Окно, открытое скриптом</title>
          <style>
            body {
              font-family: Arial, sans-serif;
              padding: 20px;
              background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
              color: white;
              display: flex;
              flex-direction: column;
              align-items: center;
              justify-content: center;
              height: 100vh;
              margin: 0;
              text-align: center;
            }
            button {
              padding: 12px 24px;
              background: white;
              color: #764ba2;
              border: none;
              border-radius: 25px;
              font-size: 16px;
              font-weight: bold;
              cursor: pointer;
              margin: 10px;
              transition: transform 0.3s;
            }
            button:hover {
              transform: scale(1.05);
            }
            .info {
              background: rgba(255,255,255,0.2);
              padding: 15px;
              border-radius: 10px;
              margin: 20px;
            }
          </style>
        </head>
        <body>
          <h2>✅ Окно открыто через window.open()</h2>
          <div class="info">
            <p>Это окно было открыто с помощью скрипта.</p>
            <p>Поэтому его можно закрыть программно!</p>
          </div>
          <button onclick="window.close()">
            ✖️ Закрыть это окно (работает!)
          </button>
          <p><small>Нажмите кнопку - окно закроется без ошибок</small></p>
        </body>
        </html>
      `);

      newWindow.document.close();
      setPopupWindow(newWindow);

      // Отслеживаем закрытие окна
      const checkClosed = setInterval(() => {
        if (newWindow.closed) {
          setPopupClosed(true);
          clearInterval(checkClosed);
        }
      }, 500);
    } else {
      setError('❌ Не удалось открыть окно. Возможно, браузер заблокировал всплывающее окно.');
    }
  };

  // Закрыть popup окно
  const closePopupWindow = () => {
    if (popupWindow && !popupWindow.closed) {
      popupWindow.close();
      setPopupClosed(true);
    } else {
      setError('❌ Окно уже закрыто или не существует');
    }
  };

  return (
    <div className="close-page">
      <div className="close-container">
        <h1 className="close-title">❌ Закрытие окна</h1>

        <div className="info-banner">
          <div className="banner-icon">📜</div>
          <div className="banner-text">
            <strong>Скрипты могут закрывать только те окна, которые были открыты ими</strong>
          </div>
        </div>

        <div className="demo-section">
          <h2>🔴 Ошибочный способ</h2>
          <div className="demo-card error-card">
            <p>Попытка закрыть текущее окно (открытое пользователем)</p>
            <button
              className="demo-button error"
              onClick={tryCloseCurrentWindow}
            >
              Попробовать закрыть это окно
            </button>
            {error && <div className="error-message">{error}</div>}
          </div>
        </div>

        <div className="demo-section">
          <h2>✅ Правильный способ</h2>
          <div className="demo-card success-card">
            <p>Сначала открываем окно через скрипт, потом закрываем</p>

            <div className="button-group">
              <button
                className="demo-button success"
                onClick={openScriptWindow}
                disabled={popupWindow && !popupWindow.closed}
              >
                {popupWindow && !popupWindow.closed
                  ? 'Окно уже открыто'
                  : 'Открыть новое окно'}
              </button>

              {popupWindow && !popupWindow.closed && (
                <button
                  className="demo-button close"
                  onClick={closePopupWindow}
                >
                  Закрыть открытое окно (работает!)
                </button>
              )}
            </div>

            {popupClosed && (
              <div className="success-message">
                ✅ Popup окно успешно закрыто!
              </div>
            )}

            {popupWindow && !popupWindow.closed && (
              <div className="info-message">
                <span className="blink">●</span> Popup окно открыто и активно
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClosePage;