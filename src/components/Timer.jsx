import { Clock, Pause } from 'lucide-react';
import { GAME_CONFIG } from '../utils/gameLogic';

export default function Timer({ secondsRemaining, isRunning, isPaused }) {
  const pct = Math.max(0, Math.min(100, (secondsRemaining / GAME_CONFIG.TIMER_SECONDS) * 100));
  const isCritical = secondsRemaining <= 15 && secondsRemaining > 0;

  return (
    <div className={`hud-stat timer-widget ${isCritical ? 'timer-widget--critical' : ''}`}>
      <div className="timer-header">
        <span className="hud-label">
          {isPaused ? <Pause size={14} /> : <Clock size={14} />}
          <span>{isPaused ? 'PAUSED' : isRunning ? 'TIME LEFT' : 'READY'}</span>
        </span>
        <span className="timer-value">{secondsRemaining}s</span>
      </div>
      <div className="timer-bar-track" aria-hidden="true">
        <div className="timer-bar-fill" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
