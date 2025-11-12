import React from 'react';
import { motion } from 'framer-motion';
import './Card.css';

const Card = ({ card, onClick, isFlipped }) => {
  const handleClick = () => {
    if (!card.matched && !isFlipped) {
      onClick(card.id);
    }
  };

  return (
    <motion.div
      className={`card ${card.flipped || card.matched ? 'flipped' : ''} ${card.matched ? 'matched' : ''}`}
      onClick={handleClick}
      whileHover={!card.matched ? { scale: 1.05, y: -5 } : {}}
      whileTap={!card.matched ? { scale: 0.95 } : {}}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div className="card-inner">
        <div className="card-front">
          <div className="card-pattern">
            <span className="pattern-emoji">❄️</span>
            <span className="pattern-emoji">🎄</span>
            <span className="pattern-emoji">⭐</span>
          </div>
        </div>
        <div className="card-back">
          <motion.span 
            className="card-emoji"
            initial={{ scale: 0 }}
            animate={{ scale: card.flipped || card.matched ? 1 : 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            {card.image}
          </motion.span>
        </div>
      </div>
      {card.matched && (
        <motion.div
          className="sparkle"
          initial={{ scale: 0, opacity: 1 }}
          animate={{ scale: 2, opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          ✨
        </motion.div>
      )}
    </motion.div>
  );
};

export default Card;

