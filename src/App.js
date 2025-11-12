import React, { useState } from 'react';
import './App.css';
import Header from './components/Header';
import GameBoard from './components/GameBoard';
import Modal from './components/Modal';
import useGameLogic from './hooks/useGameLogic';

function App() {
  const [gameStarted, setGameStarted] = useState(false);
  const gameLogic = useGameLogic();

  const handleStartGame = () => {
    setGameStarted(true);
    gameLogic.resetGame();
  };

  const handleRestart = () => {
    gameLogic.resetGame();
  };

  return (
    <div className="App">
      {!gameStarted ? (
        <div className="start-screen">
          <div className="start-content">
            <h1 className="game-title">
              ❄️ Winter Match 6x6 ☕️
            </h1>
            <p className="game-description">
              같은 그림 카드를 찾아 매칭하세요!<br />
              6×6 보드의 모든 카드를 맞춰보세요 🎄
            </p>
            <button className="start-button" onClick={handleStartGame}>
              🎮 게임 시작
            </button>
            <div className="game-info">
              <div className="info-item">
                <span className="info-icon">🎯</span>
                <span>36개 카드 (18쌍)</span>
              </div>
              <div className="info-item">
                <span className="info-icon">⏱️</span>
                <span>60초 제한시간</span>
              </div>
              <div className="info-item">
                <span className="info-icon">✨</span>
                <span>순수 매칭의 즐거움</span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <>
          <Header 
            timeLeft={gameLogic.timeLeft}
            onReset={handleRestart}
            matchedCount={gameLogic.matchedCount}
          />
          <GameBoard
            cards={gameLogic.cards}
            onCardClick={gameLogic.handleFlip}
            flippedCards={gameLogic.flippedCards}
          />
          {gameLogic.showMessage && (
            <div className="preview-overlay">
              <div className="preview-message">
                <h3>카드를 기억하세요! 🧠</h3>
                <p>3초 동안 카드를 확인하세요</p>
              </div>
            </div>
          )}
          {gameLogic.isPreview && !gameLogic.showMessage && (
            <div className="countdown-overlay">
              <div className="countdown-message">
                <div className="countdown-number">{gameLogic.countdown}</div>
                <p>카드를 기억하세요! 🧠</p>
              </div>
            </div>
          )}
          {gameLogic.gameOver && (
            <Modal
              onRestart={handleRestart}
              matchedCount={gameLogic.matchedCount}
              timeElapsed={60 - gameLogic.timeLeft}
              isTimeout={gameLogic.timeOut}
            />
          )}
        </>
      )}
    </div>
  );
}

export default App;

