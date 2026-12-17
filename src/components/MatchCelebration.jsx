import { useEffect, useRef, useState } from 'react';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import ComponentInfo from './ComponentInfo';
import { soundManager } from '../utils/soundManager';

const FLOATING_SYMBOLS = ['GHz', 'λ', 'Ω', '→|', '⚡', 'RF', '||', 'dB'];

export default function MatchCelebration({
  component,
  matchedPairCards,
  matchedCount,
  totalPairs,
  onContinue,
}) {
  const [canContinue, setCanContinue] = useState(false);
  const burstCanvasRef = useRef(null);

  useEffect(() => {
    setCanContinue(false);
    const revealTimer = setTimeout(() => {
      soundManager.play('reveal');
    }, 340);

    // Prevent accidental skip during the opening cinematic animation
    const unlockTimer = setTimeout(() => {
      setCanContinue(true);
    }, 1050);

    return () => {
      clearTimeout(revealTimer);
      clearTimeout(unlockTimer);
    };
  }, [component.id]);

  // Particle burst & energy streak canvas animation
  useEffect(() => {
    const canvas = burstCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const cx = canvas.width / 2;
    const cy = canvas.height * 0.36;

    const particles = Array.from({ length: 72 }, (_, i) => {
      const angle = (Math.PI * 2 * i) / 72 + (Math.random() - 0.5) * 0.22;
      const speed = 2.6 + Math.random() * 6.5;
      return {
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        radius: 1.8 + Math.random() * 2.8,
        life: 1,
        decay: 0.012 + Math.random() * 0.012,
        color: i % 3 === 0 ? '#00F5FF' : i % 3 === 1 ? '#38BDF8' : '#A5F3FC',
      };
    });

    const streaks = Array.from({ length: 14 }, (_, i) => {
      const angle = (Math.PI * 2 * i) / 14 + Math.random() * 0.15;
      return {
        angle,
        dist: 35,
        speed: 8 + Math.random() * 5,
        length: 40 + Math.random() * 55,
        alpha: 0.85,
      };
    });

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const s of streaks) {
        if (s.alpha <= 0.02) continue;
        s.dist += s.speed;
        s.alpha *= 0.94;
        const x1 = cx + Math.cos(s.angle) * s.dist;
        const y1 = cy + Math.sin(s.angle) * s.dist;
        const x2 = cx + Math.cos(s.angle) * (s.dist + s.length);
        const y2 = cy + Math.sin(s.angle) * (s.dist + s.length);

        const grad = ctx.createLinearGradient(x1, y1, x2, y2);
        grad.addColorStop(0, `rgba(0, 245, 255, 0)`);
        grad.addColorStop(1, `rgba(0, 245, 255, ${s.alpha})`);

        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2.2;
        ctx.stroke();
      }

      let alive = false;
      for (const p of particles) {
        if (p.life <= 0) continue;
        alive = true;
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.975;
        p.vy *= 0.975;
        p.life -= p.decay;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      if (alive) {
        animId = requestAnimationFrame(tick);
      }
    };

    animId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [component.id]);

  const isFinalPair = matchedCount >= totalPairs;

  return (
    <div
      className="celebration-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="celebration-component-title"
    >
      {/* Background flash + expanding energy waves + particle canvas */}
      <div className="celebration-flash" aria-hidden="true" />
      <canvas ref={burstCanvasRef} className="celebration-canvas" aria-hidden="true" />

      <div className="energy-pulse-ring energy-pulse-ring--1" aria-hidden="true" />
      <div className="energy-pulse-ring energy-pulse-ring--2" aria-hidden="true" />

      <div className="floating-symbols-layer" aria-hidden="true">
        {FLOATING_SYMBOLS.map((sym, idx) => (
          <span
            key={sym}
            className={`floating-tech-symbol floating-tech-symbol--${idx + 1}`}
          >
            {sym}
          </span>
        ))}
      </div>

      {/* Foreground Enlarged Match & Educational Card */}
      <div className="celebration-modal glass-panel">
        <div className="celebration-header">
          <div className="match-confirmed-pill">
            <CheckCircle2 size={18} />
            <span>MATCH CONFIRMED!</span>
            <span className="pair-progress-badge">
              PAIR {matchedCount} / {totalPairs}
            </span>
          </div>

          <div className="component-title-wrap">
            <span className="component-category-chip">
              <Sparkles size={13} />
              <span>{component.tag}</span>
            </span>
            <h2 id="celebration-component-title" className="component-reveal-title">
              {component.name}
            </h2>
          </div>
        </div>

        {/* Enlarged Side-by-Side Matched Photographs */}
        <div className="enlarged-pair-stage">
          {matchedPairCards.map((card, idx) => (
            <div
              key={card.uid}
              className={`enlarged-photo-card enlarged-photo-card--${idx + 1}`}
            >
              <div className="holo-scan-line" aria-hidden="true" />
              <img
                src={card.imageUrl}
                alt={card.altText}
                className="enlarged-photo-img"
              />
            </div>
          ))}
        </div>

        {/* Educational Information Panel */}
        <ComponentInfo component={component} />

        {/* Phase 6: Continue */}
        <div className="celebration-footer">
          <button
            type="button"
            className={`btn-primary btn-continue ${!canContinue ? 'btn-continue--locking' : ''}`}
            disabled={!canContinue}
            onClick={onContinue}
          >
            <span>
              {isFinalPair ? 'PROCEED TO FINAL QUIZ' : 'CONTINUE MISSION'}
            </span>
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
