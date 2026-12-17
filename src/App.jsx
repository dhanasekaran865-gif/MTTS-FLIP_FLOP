import { useCallback, useEffect, useRef, useState } from 'react';
import RadarBackground from './components/RadarBackground';
import TopBar from './components/TopBar';
import HomeScreen from './components/HomeScreen';
import GameBoard from './components/GameBoard';
import MatchCelebration from './components/MatchCelebration';
import QuizScreen from './components/QuizScreen';
import ResultsScreen from './components/ResultsScreen';
import TimeUpScreen from './components/TimeUpScreen';
import { COMPONENT_MAP } from './data/components';
import {
  GAME_CONFIG,
  createShuffledDeck,
  selectQuizQuestions,
} from './utils/gameLogic';
import { SCORING, calculateTimeBonus } from './utils/scoring';
import { soundManager } from './utils/soundManager';

export default function App() {
  const [screen, setScreen] = useState('home'); // 'home' | 'playing' | 'quiz' | 'results' | 'timeout'
  const [deck, setDeck] = useState(() => createShuffledDeck());
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedComponentIds, setMatchedComponentIds] = useState([]);
  const [mismatchUids, setMismatchUids] = useState([]);
  const [justMatchedComponentId, setJustMatchedComponentId] = useState(null);
  const [activeCelebration, setActiveCelebration] = useState(null); // { component, pairCards }
  const [isBoardLocked, setIsBoardLocked] = useState(false);

  const [moves, setMoves] = useState(0);
  const [score, setScore] = useState(0);
  const [secondsRemaining, setSecondsRemaining] = useState(GAME_CONFIG.TIMER_SECONDS);
  const [timerStarted, setTimerStarted] = useState(false);

  const [quizQuestions, setQuizQuestions] = useState([]);
  const [quizCorrectCount, setQuizCorrectCount] = useState(0);
  const [timeBonus, setTimeBonus] = useState(0);

  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const pendingTimeoutRef = useRef(null);

  const clearPendingTimeout = useCallback(() => {
    if (pendingTimeoutRef.current) {
      clearTimeout(pendingTimeoutRef.current);
      pendingTimeoutRef.current = null;
    }
  }, []);

  const resetMissionState = useCallback(() => {
    clearPendingTimeout();
    setDeck(createShuffledDeck());
    setFlippedCards([]);
    setMatchedComponentIds([]);
    setMismatchUids([]);
    setJustMatchedComponentId(null);
    setActiveCelebration(null);
    setIsBoardLocked(false);
    setMoves(0);
    setScore(0);
    setSecondsRemaining(GAME_CONFIG.TIMER_SECONDS);
    setTimerStarted(false);
    setQuizQuestions([]);
    setQuizCorrectCount(0);
    setTimeBonus(0);
  }, [clearPendingTimeout]);

  const handleStartMission = () => {
    soundManager.preload();
    soundManager.play('click');
    resetMissionState();
    setScreen('playing');
  };

  const handleGoHome = () => {
    soundManager.play('click');
    resetMissionState();
    setScreen('home');
  };

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    soundManager.setMuted(nextMuted);
    if (!nextMuted) {
      soundManager.play('click');
    }
  };

  const handleToggleFullscreen = async () => {
    soundManager.play('click');
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen denial in embedded/automated browsers
    }
  };

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  useEffect(() => {
    return () => clearPendingTimeout();
  }, [clearPendingTimeout]);

  // Countdown timer: active only during gameplay, started on 1st flip, paused during match celebration
  const isTimerPaused = Boolean(activeCelebration) || Boolean(justMatchedComponentId);

  useEffect(() => {
    if (screen !== 'playing' || !timerStarted || isTimerPaused) return;

    const intervalId = setInterval(() => {
      setSecondsRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(intervalId);
          clearPendingTimeout();
          setIsBoardLocked(true);
          setScreen('timeout');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(intervalId);
  }, [screen, timerStarted, isTimerPaused, clearPendingTimeout]);

  const handleSelectCard = (card) => {
    if (screen !== 'playing' || isBoardLocked || activeCelebration) return;
    if (matchedComponentIds.includes(card.componentId)) return;
    if (flippedCards.some((c) => c.uid === card.uid)) return;

    if (!timerStarted) {
      setTimerStarted(true);
    }

    soundManager.play('flip');
    const nextFlipped = [...flippedCards, card];
    setFlippedCards(nextFlipped);

    if (nextFlipped.length < 2) return;

    // Two cards are now revealed — lock board & evaluate
    setIsBoardLocked(true);
    setMoves((prev) => prev + 1);

    const [firstCard, secondCard] = nextFlipped;
    if (firstCard.componentId === secondCard.componentId) {
      // Phase 1: Match Detection
      const matchedComp = COMPONENT_MAP[firstCard.componentId];
      soundManager.play('match');
      setJustMatchedComponentId(firstCard.componentId);
      setMatchedComponentIds((prev) => [...prev, firstCard.componentId]);
      setScore((prev) => prev + SCORING.PAIR_MATCH);

      pendingTimeoutRef.current = setTimeout(() => {
        setJustMatchedComponentId(null);
        setFlippedCards([]);
        setActiveCelebration({
          component: matchedComp,
          pairCards: [firstCard, secondCard],
        });
      }, GAME_CONFIG.MATCH_HIGHLIGHT_MS);
    } else {
      // Mismatch — brief show then flip back
      setMismatchUids([firstCard.uid, secondCard.uid]);
      pendingTimeoutRef.current = setTimeout(() => {
        soundManager.play('mismatch');
        setFlippedCards([]);
        setMismatchUids([]);
        setIsBoardLocked(false);
      }, GAME_CONFIG.MISMATCH_DELAY_MS);
    }
  };

  const handleContinueAfterMatch = () => {
    soundManager.play('click');
    setActiveCelebration(null);

    if (matchedComponentIds.length >= GAME_CONFIG.TOTAL_PAIRS) {
      // All 8 pairs matched — transition to the 3-question quiz
      const bonus = calculateTimeBonus(secondsRemaining, GAME_CONFIG.TIMER_SECONDS);
      setTimeBonus(bonus);
      setScore((prev) => prev + bonus);
      setQuizQuestions(selectQuizQuestions(matchedComponentIds));
      setIsBoardLocked(false);
      setScreen('quiz');
    } else {
      setIsBoardLocked(false);
    }
  };

  const handleCompleteQuiz = (correctAnswers) => {
    setQuizCorrectCount(correctAnswers);
    setScore(
      (prev) =>
        prev +
        SCORING.QUIZ_COMPLETION +
        correctAnswers * SCORING.QUIZ_CORRECT
    );
    setScreen('results');
  };

  const timeTaken = GAME_CONFIG.TIMER_SECONDS - secondsRemaining;

  return (
    <div className="app-shell">
      <RadarBackground intensified={screen === 'home' || Boolean(activeCelebration)} />

      <TopBar
        screen={screen}
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
        isFullscreen={isFullscreen}
        onToggleFullscreen={handleToggleFullscreen}
        onGoHome={handleGoHome}
        onRestart={handleStartMission}
      />

      {screen === 'home' && <HomeScreen onStartMission={handleStartMission} />}

      {screen === 'playing' && (
        <GameBoard
          deck={deck}
          flippedCards={flippedCards}
          matchedComponentIds={matchedComponentIds}
          mismatchUids={mismatchUids}
          justMatchedComponentId={justMatchedComponentId}
          isBoardLocked={isBoardLocked}
          secondsRemaining={secondsRemaining}
          timerStarted={timerStarted}
          isTimerPaused={isTimerPaused}
          moves={moves}
          score={score}
          onSelectCard={handleSelectCard}
        />
      )}

      {screen === 'playing' && activeCelebration && (
        <MatchCelebration
          component={activeCelebration.component}
          matchedPairCards={activeCelebration.pairCards}
          matchedCount={matchedComponentIds.length}
          totalPairs={GAME_CONFIG.TOTAL_PAIRS}
          onContinue={handleContinueAfterMatch}
        />
      )}

      {screen === 'quiz' && (
        <QuizScreen
          questions={quizQuestions}
          onCompleteQuiz={handleCompleteQuiz}
        />
      )}

      {screen === 'results' && (
        <ResultsScreen
          matchedCount={matchedComponentIds.length}
          moves={moves}
          timeTaken={timeTaken}
          quizCorrectCount={quizCorrectCount}
          totalScore={score}
          timeBonus={timeBonus}
          onPlayAgain={handleStartMission}
          onReturnHome={handleGoHome}
        />
      )}

      {screen === 'timeout' && (
        <TimeUpScreen
          matchedCount={matchedComponentIds.length}
          moves={moves}
          score={score}
          onRestart={handleStartMission}
          onReturnHome={handleGoHome}
        />
      )}
    </div>
  );
}
