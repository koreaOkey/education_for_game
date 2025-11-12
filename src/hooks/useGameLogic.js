import { useState, useEffect, useCallback } from 'react';

// 카드 이미지 (18종 이모지 - 6x6=36장, 18쌍)
const cardImages = [
  '⛄', '🎄', '🎅', '🎁', '❄️', '☕', '🔥', '🕯️',
  '🧣', '🎿', '⛷️', '🏂', '🎵', '⭐', '🌟', '✨',
  '🎀', '🔔'
];

const useGameLogic = () => {
  const [cards, setCards] = useState([]);
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedCount, setMatchedCount] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [timeLeft, setTimeLeft] = useState(60);
  const [isChecking, setIsChecking] = useState(false);
  const [isPreview, setIsPreview] = useState(true);
  const [showMessage, setShowMessage] = useState(true);
  const [countdown, setCountdown] = useState(3);
  const [timeOut, setTimeOut] = useState(false);

  // 카드 초기화 및 섞기
  const shuffleCards = useCallback(() => {
    // 18종 이미지를 2개씩 복제 (총 18쌍 = 36장)
    const duplicatedCards = [...cardImages, ...cardImages];
    
    // Fisher-Yates 셔플 알고리즘
    const shuffled = duplicatedCards
      .map((image, index) => ({ 
        id: index, 
        image, 
        flipped: true, // 초기에 모두 뒤집혀 있음 (3초 프리뷰)
        matched: false 
      }))
      .sort(() => Math.random() - 0.5);
    
    setCards(shuffled);
    setFlippedCards([]);
    setMatchedCount(0);
    setGameOver(false);
    setTimeOut(false);
    setTimeLeft(60);
    setIsChecking(false);
    setIsPreview(true);
    setShowMessage(true);
    setCountdown(3);
    
    // 1초 후 메시지 사라지고 카운트다운 시작
    setTimeout(() => {
      setShowMessage(false);
    }, 1000);
    
    // 2초 후 카운트다운 2
    setTimeout(() => {
      setCountdown(2);
    }, 2000);
    
    // 3초 후 카운트다운 1
    setTimeout(() => {
      setCountdown(1);
    }, 3000);
    
    // 4초 후 (1초 + 3초) 모든 카드 뒤집기
    setTimeout(() => {
      setCards(prev => prev.map(c => ({ ...c, flipped: false })));
      setIsPreview(false);
    }, 4000);
  }, []);

  // 게임 초기화
  const resetGame = useCallback(() => {
    shuffleCards();
  }, [shuffleCards]);

  // 카드 클릭 핸들러
  const handleFlip = useCallback((id) => {
    if (isChecking || isPreview) return; // 프리뷰 중에는 클릭 불가
    
    const card = cards.find(c => c.id === id);
    if (!card || card.flipped || card.matched) return;
    
    if (flippedCards.length === 0) {
      // 첫 번째 카드 선택
      setFlippedCards([id]);
      setCards(prev => prev.map(c => 
        c.id === id ? { ...c, flipped: true } : c
      ));
    } else if (flippedCards.length === 1) {
      // 두 번째 카드 선택
      if (flippedCards[0] === id) return; // 같은 카드 클릭 방지
      
      setFlippedCards([flippedCards[0], id]);
      setCards(prev => prev.map(c => 
        c.id === id ? { ...c, flipped: true } : c
      ));
      setIsChecking(true);
      
      // 매칭 체크
      const firstCard = cards.find(c => c.id === flippedCards[0]);
      const secondCard = cards.find(c => c.id === id);
      
      if (firstCard.image === secondCard.image) {
        // 매칭 성공
        setTimeout(() => {
          setCards(prev => prev.map(c => 
            c.id === flippedCards[0] || c.id === id 
              ? { ...c, matched: true } 
              : c
          ));
          setFlippedCards([]);
          setMatchedCount(prev => prev + 1);
          setIsChecking(false);
        }, 500);
      } else {
        // 매칭 실패
        setTimeout(() => {
          setCards(prev => prev.map(c => 
            c.id === flippedCards[0] || c.id === id 
              ? { ...c, flipped: false } 
              : c
          ));
          setFlippedCards([]);
          setIsChecking(false);
        }, 1000);
      }
    }
  }, [cards, flippedCards, isChecking, isPreview]);

  // 타이머 (프리뷰 끝난 후부터 시작, 카드 클릭과 무관하게 계속 실행)
  useEffect(() => {
    // 프리뷰가 끝나고 게임이 진행 중일 때만 타이머 시작
    if (!isPreview && !gameOver && cards.length > 0) {
      const timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            setTimeOut(true);
            setGameOver(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      
      return () => clearInterval(timer);
    }
  }, [isPreview, gameOver, cards.length]); // timeLeft를 의존성에서 제거하여 타이머가 계속 실행되도록 함

  // 게임 완료 체크
  useEffect(() => {
    if (matchedCount === 18 && cards.length > 0) {
      setGameOver(true);
    }
  }, [matchedCount, cards]);

  // 초기 카드 설정
  useEffect(() => {
    shuffleCards();
  }, [shuffleCards]);

  return {
    cards,
    flippedCards,
    matchedCount,
    gameOver,
    timeLeft,
    handleFlip,
    resetGame,
    isPreview,
    showMessage,
    countdown,
    timeOut,
  };
};

export default useGameLogic;

