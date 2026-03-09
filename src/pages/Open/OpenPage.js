import React, { useState } from 'react';
import './OpenPage.css';

const OpenPage = () => {
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');

  const validateUrl = (input) => {
    // Добавляем https:// если нет протокола
    let urlToTest = input;
    if (!/^https?:\/\//i.test(input)) {
      urlToTest = 'https://' + input;
    }

    try {
      new URL(urlToTest);
      return urlToTest;
    } catch {
      return null;
    }
  };

  const handleOpen = () => {
    setError('');

    if (!url.trim()) {
      setError('Пожалуйста, введите URL');
      return;
    }

    const validUrl = validateUrl(url);

    if (validUrl) {
      window.open(validUrl, '_blank');
      setUrl('');
    } else {
      setError('Пожалуйста, введите корректный URL');
    }
  };

  const handleKeyPress = (event) => {
    if (event.key === 'Enter') {
      handleOpen();
    }
  };

  return (
    <div className="open-page">
      <div className="open-container">
        <h1 className="open-title">🔗 Открыть страницу</h1>

        <div className="input-group">
          <label htmlFor="url-input">Введите URL:</label>
          <input
            id="url-input"
            type="text"
            className="url-input"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="https://example.com или example.com"
            autoFocus
          />

          {error && (
            <div className="error-message">
              ⚠️ {error}
            </div>
          )}

          <button
            className="open-button"
            onClick={handleOpen}
          >
            Открыть в новой вкладке
          </button>
        </div>

        <div className="examples">
          <h3>Примеры URL:</h3>
          <div className="example-buttons">
            <button onClick={() => setUrl('google.com')}>google.com</button>
            <button onClick={() => setUrl('github.com')}>github.com</button>
            <button onClick={() => setUrl('stackoverflow.com')}>stackoverflow.com</button>
            <button onClick={() => setUrl('https://reactjs.org')}>reactjs.org</button>
          </div>
        </div>

        <div className="info-message">
          <p>ℹ️ URL будет автоматически дополнен протоколом https:// если его нет</p>
        </div>
      </div>
    </div>
  );
};

export default OpenPage;