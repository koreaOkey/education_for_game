import React from 'react';
import { motion } from 'framer-motion';
import './Modal.css';

const Modal = ({ onRestart, matchedCount, timeElapsed, isTimeout }) => {
  const minutes = Math.floor(timeElapsed / 60);
  const seconds = timeElapsed % 60;

  return (
    <motion.div
      className="modal-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <motion.div
        className="modal-content"
        initial={{ scale: 0.8, y: 50, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
      >
        {isTimeout ? (
          <>
            <motion.div
              className="timeout-icon"
              initial={{ scale: 0 }}
              animate={{ scale: [0, 1.2, 1] }}
              transition={{ duration: 0.6, times: [0, 0.6, 1] }}
            >
              ⏰
            </motion.div>

            <motion.h2
              className="modal-title timeout"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              시간이 종료되었습니다
            </motion.h2>

            <motion.p
              className="modal-message"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              아쉽지만 시간 내에 완료하지 못했어요.<br />
              다시 도전해보세요!
            </motion.p>

            <motion.div
              className="modal-stats"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <div className="stat-item">
                <span className="stat-icon">🎯</span>
                <div className="stat-info">
                  <span className="stat-label">매칭 완료</span>
                  <span className="stat-value">{matchedCount} / 18</span>
                </div>
              </div>
            </motion.div>
          </>
        ) : (
          <>
            <motion.div
              className="confetti-container"
              initial={{ scale: 0 }}
              animate={{ scale: [0, 1.2, 1] }}
              transition={{ duration: 0.6, times: [0, 0.6, 1] }}
            >
              <span className="confetti">🎉</span>
              <span className="confetti">✨</span>
              <span className="confetti">🎊</span>
              <span className="confetti">⭐</span>
            </motion.div>

            <motion.h2
              className="modal-title"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              축하합니다! 🎉
            </motion.h2>

            <motion.p
              className="modal-message"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              모든 카드를 성공적으로 맞추셨습니다!
            </motion.p>

            <motion.div
              className="modal-stats"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <div className="stat-item">
                <span className="stat-icon">🎯</span>
                <div className="stat-info">
                  <span className="stat-label">매칭 완료</span>
                  <span className="stat-value">{matchedCount} / 18</span>
                </div>
              </div>
              <div className="stat-item">
                <span className="stat-icon">⏱️</span>
                <div className="stat-info">
                  <span className="stat-label">소요 시간</span>
                  <span className="stat-value">
                    {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
                  </span>
                </div>
              </div>
            </motion.div>
          </>
        )}

        <motion.button
          className="restart-button"
          onClick={onRestart}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          🎮 다시 도전하기
        </motion.button>
      </motion.div>
    </motion.div>
  );
};

export default Modal;

