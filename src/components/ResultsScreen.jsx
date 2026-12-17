import { useEffect, useRef } from 'react';
import { Award, RotateCcw, Home, CheckSquare, Layers, Clock, Target, Brain, Zap } from 'lucide-react';
import { calculateAccuracy, getPerformanceSummary } from '../utils/scoring';
import { GAME_CONFIG } from '../utils/gameLogic';
import { soundManager } from '../utils/soundManager';

export default function ResultsScreen({
  matchedCount,
  moves,
  timeTaken,
  quizCorrectCount,
  totalScore,
  timeBonus,
  onPlayAgain,
  onReturnHome,
}) {
  const confettiRef = useRef(null);
  const accuracy = calculateAccuracy(matchedCount, moves);
  const performance = getPerformanceSummary(quizCorrectCount);

  useEffect(() => {
    soundManager.play('victory');
  }, []);

  useEffect(() => {
    const canvas = confettiRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const colors = ['#00F5FF', '#38BDF8', '#22D3EE', '#A5F3FC', '#34D399', '#FACC15'];
    const confetti = Array.from({ length: 85 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * -canvas.height,
      w: 6 + Math.random() * 6,
      h: 4 + Math.random() * 8,
      vx: (Math.random() - 0.5) * 1.8,
      vy: 1.8 + Math.random() * 2.5,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.12,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 0.85,
    }));

    const loop = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const c of confetti) {
        c.x += c.vx;
        c.y += c.vy;
        c.rot += c.vRot;
        if (c.y > canvas.height + 20) {
          c.y = -15;
          c.x = Math.random() * canvas.width;
        }
        ctx.save();
        ctx.translate(c.x, c.y);
        ctx.rotate(c.rot);
        ctx.fillStyle = c.color;
        ctx.globalAlpha = c.alpha;
        ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
        ctx.restore();
      }
      animId = requestAnimationFrame(loop);
    };
    loop();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <main className="results-screen">
      <canvas ref={confettiRef} className="victory-canvas" aria-hidden="true" />

      <section className="results-card glass-panel">
        <div className="results-trophy-wrap">
          <div className="trophy-glow-ring" aria-hidden="true" />
          <Award size={44} className="results-trophy-icon" />
        </div>

        <h1 className="results-title">MISSION COMPLETED!</h1>

        <div className={`performance-banner performance-banner--${performance.accent}`}>
          {performance.message}
        </div>

        <div className="results-stats-grid">
          <div className="result-stat-box">
            <CheckSquare size={18} className="result-stat-icon" />
            <span className="result-stat-label">Pairs Discovered</span>
            <span className="result-stat-value">
              {matchedCount} / {GAME_CONFIG.TOTAL_PAIRS}
            </span>
          </div>

          <div className="result-stat-box">
            <Layers size={18} className="result-stat-icon" />
            <span className="result-stat-label">Total Moves</span>
            <span className="result-stat-value">{moves}</span>
          </div>

          <div className="result-stat-box">
            <Clock size={18} className="result-stat-icon" />
            <span className="result-stat-label">Time Taken</span>
            <span className="result-stat-value">{timeTaken}s</span>
          </div>

          <div className="result-stat-box">
            <Target size={18} className="result-stat-icon" />
            <span className="result-stat-label">Matching Accuracy</span>
            <span className="result-stat-value">{accuracy}%</span>
          </div>

          <div className="result-stat-box">
            <Brain size={18} className="result-stat-icon" />
            <span className="result-stat-label">Quiz Score</span>
            <span className="result-stat-value">
              {quizCorrectCount} / {GAME_CONFIG.QUIZ_QUESTION_COUNT}
            </span>
          </div>

          <div className="result-stat-box result-stat-box--highlight">
            <Zap size={18} className="result-stat-icon" />
            <span className="result-stat-label">Final Total Score</span>
            <span className="result-stat-value">{totalScore} PTS</span>
          </div>
        </div>

        <div className="score-breakdown-note">
          Pairs: +{matchedCount * 10} pts &nbsp;•&nbsp; Quiz Completion: +5 pts &nbsp;•&nbsp; Quiz Answers: +{quizCorrectCount * 5} pts &nbsp;•&nbsp; Speed Bonus: +{timeBonus} pts
        </div>

        <div className="results-actions">
          <button type="button" className="btn-primary" onClick={onPlayAgain}>
            <RotateCcw size={19} />
            <span>PLAY AGAIN</span>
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
