import { Layers, Target, Zap, CheckSquare } from 'lucide-react';
import { calculateAccuracy } from '../utils/scoring';
import { GAME_CONFIG } from '../utils/gameLogic';

export default function ScoreBoard({ matchedCount, moves, score }) {
  const accuracy = calculateAccuracy(matchedCount, moves);

  return (
    <div className="scoreboard-row">
      <div className="hud-stat">
        <span className="hud-label">
          <CheckSquare size={14} />
          <span>PAIRS</span>
        </span>
        <span className="hud-value">
          {matchedCount} <span className="hud-sub">/ {GAME_CONFIG.TOTAL_PAIRS}</span>
        </span>
      </div>

      <div className="hud-stat">
        <span className="hud-label">
          <Layers size={14} />
          <span>MOVES</span>
        </span>
        <span className="hud-value">{moves}</span>
      </div>

      <div className="hud-stat">
        <span className="hud-label">
          <Target size={14} />
          <span>ACCURACY</span>
        </span>
        <span className="hud-value">{accuracy}%</span>
      </div>

      <div className="hud-stat hud-stat--accent">
        <span className="hud-label">
          <Zap size={14} />
          <span>SCORE</span>
        </span>
        <span className="hud-value">{score}</span>
      </div>
    </div>
  );
}
