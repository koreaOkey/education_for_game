import React from 'react';
import { motion } from 'framer-motion';
import Card from './Card';
import './GameBoard.css';

const GameBoard = ({ cards, onCardClick, flippedCards }) => {
  return (
    <motion.div
      className="game-board"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      {cards.map((card, index) => (
        <Card
          key={card.id}
          card={card}
          onClick={onCardClick}
          isFlipped={flippedCards.includes(card.id)}
          style={{ transitionDelay: `${index * 0.01}s` }}
        />
      ))}
    </motion.div>
  );
};

export default GameBoard;

