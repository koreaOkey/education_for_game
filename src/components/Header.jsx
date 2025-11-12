import React from 'react';
import { motion } from 'framer-motion';
import Timer from './Timer';
import './Header.css';

const Header = ({ timeLeft, onReset, matchedCount }) => {
  const progress = (matchedCount / 18) * 100;

  return (
    <motion.header
      className="game-header"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="header-content">
        <div className="header-title">
          <h1>❄️ Winter Match 6x6</h1>
        </div>
        
        <div className="header-stats">
          <Timer timeLeft={timeLeft} />
          
          <div className="progress-container">
            <div className="progress-label">
              <span>진행률</span>
              <span className="progress-value">{matchedCount}/18</span>
            </div>
            <div className="progress-bar">
              <motion.div 
                className="progress-fill"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </div>
          
          <button className="reset-button" onClick={onReset}>
            🔄 다시하기
          </button>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;

