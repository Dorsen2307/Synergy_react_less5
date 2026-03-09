import React from 'react';
import WelcomeMessage from '../../components/Welcome/WelcomeMessage';
import './HomePage.css';

const HomePage = () => {
  return (
    <div className="home-page">
      <WelcomeMessage />
    </div>
  );
};

export default HomePage;