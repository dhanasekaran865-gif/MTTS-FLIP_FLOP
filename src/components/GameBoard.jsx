import MemoryCard from './MemoryCard';
import Timer from './Timer';
import ScoreBoard from './ScoreBoard';

export default function GameBoard({
  deck,
  flippedCards,
  matchedComponentIds,
  mismatchUids,
  justMatchedComponentId,
  isBoardLocked,
  secondsRemaining,
  timerStarted,
  isTimerPaused,
  moves,
  score,
  onSelectCard,
}) {
  const flippedUidSet = new Set(flippedCards.map((c) => c.uid));
  const matchedSet = new Set(matchedComponentIds);
  const mismatchSet = new Set(mismatchUids);

  return (
    <main className="game-screen">
      <div className="game-hud glass-panel">
        <Timer
          secondsRemaining={secondsRemaining}
          isRunning={timerStarted && !isTimerPaused}
          isPaused={isTimerPaused}
        />
        <ScoreBoard
          matchedCount={matchedComponentIds.length}
          moves={moves}
          score={score}
        />
      </div>

      {!timerStarted && (
        <div className="game-hint-banner">
          Flip any card to start the 90-second mission clock — find the matching component pairs!
        </div>
      )}

      <section className="card-grid" aria-label="4 by 4 component memory grid">
        {deck.map((card, index) => (
          <MemoryCard
            key={card.uid}
            card={card}
            index={index}
            isFlipped={flippedUidSet.has(card.uid)}
            isMatched={matchedSet.has(card.componentId)}
            isMismatch={mismatchSet.has(card.uid)}
            isJustMatched={justMatchedComponentId === card.componentId}
            disabled={isBoardLocked}
            onSelect={onSelectCard}
          />
        ))}
      </section>
    </main>
  );
}
