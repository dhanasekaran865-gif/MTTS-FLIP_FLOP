import { Clock, RotateCcw, Home } from 'lucide-react';
import { GAME_CONFIG } from '../utils/gameLogic';
import { calculateAccuracy } from '../utils/scoring';

export default function TimeUpScreen({ matchedCount, moves, score, onRestart, onReturnHome }) {
  const accuracy = calculateAccuracy(matchedCount, moves);

  return (
    <main className="results-screen">
      <section className="results-card results-card--timeout glass-panel">
        <div className="timeout-icon-wrap">
          <Clock size={44} className="timeout-icon" />
        </div>

        <h1 className="results-title results-title--timeout">TIME&apos;S UP!</h1>
        <p className="timeout-subtitle">
          The 90-second mission clock ran out — great effort exploring MTTS components!
        </p>

        <div className="results-stats-grid results-stats-grid--compact">
          <div className="result-stat-box">
            <span className="result-stat-label">Pairs Found</span>
            <span className="result-stat-value">
              {matchedCount} / {GAME_CONFIG.TOTAL_PAIRS}
            </span>
          </div>
          <div className="result-stat-box">
            <span className="result-stat-label">Total Moves</span>
            <span className="result-stat-value">{moves}</span>
          </div>
          <div className="result-stat-box">
            <span className="result-stat-label">Accuracy</span>
            <span className="result-stat-value">{accuracy}%</span>
          </div>
          <div className="result-stat-box result-stat-box--highlight">
            <span className="result-stat-label">Score Earned</span>
            <span className="result-stat-value">{score} PTS</span>
          </div>
        </div>

        <div className="results-actions">
          <button type="button" className="btn-primary" onClick={onRestart}>
            <RotateCcw size={19} />
            <span>RESTART MISSION</span>
          </button>
          <button type="button" className="btn-secondary" onClick={onReturnHome}>
            <Home size={19} />
            <span>RETURN TO HOME</span>
          </button>
        </div>
      </section>
    </main>
  );
}
