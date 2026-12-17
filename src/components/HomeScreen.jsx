import { Play, Radio, Cpu, Sparkles, CheckCircle2, HelpCircle } from 'lucide-react';

const STEPS = [
  {
    num: '01',
    text: 'Flip any two cards.',
    icon: Sparkles,
  },
  {
    num: '02',
    text: 'Find two identical components.',
    icon: Cpu,
  },
  {
    num: '03',
    text: 'Discover how each component works.',
    icon: Radio,
  },
  {
    num: '04',
    text: 'Complete all matching pairs.',
    icon: CheckCircle2,
  },
  {
    num: '05',
    text: 'Answer three questions to test what you learned.',
    icon: HelpCircle,
  },
];

export default function HomeScreen({ onStartMission }) {
  return (
    <main className="home-screen">
      <section className="home-hero glass-panel">
        <div className="home-badge">
          <span className="pulse-dot" />
          <span>MTTS CLUB • INTERACTIVE TECH CHALLENGE</span>
        </div>

        <div className="home-logo-row">
          <div className="home-logo-frame" title="MTTS Club Official Logo Slot">
            <img
              src="./images/mtts-logo.svg"
              alt="MTTS Club Emblem"
              className="home-logo-img"
            />
          </div>
          <div className="home-title-group">
            <h1 className="home-title">MTTS MEMORY MISSION</h1>
            <p className="home-tagline">Flip. Discover. Learn.</p>
          </div>
        </div>

        <p className="home-subtitle">
          Explore the fascinating world of microwave and communication technology.
        </p>

        <p className="home-intro">
          Match real photographs of essential electronic and microwave components across a 4×4 mission grid, unlock how each device works in plain language, and prove your skills in a quick 3-question finale!
        </p>

        <div className="home-cta-row">
          <button
            type="button"
            className="btn-primary btn-start-mission"
            onClick={onStartMission}
          >
            <Play size={22} fill="currentColor" />
            <span>START MISSION</span>
          </button>
          <div className="mission-specs">
            <span>8 Component Pairs</span>
            <span className="spec-sep">•</span>
            <span>90s Timer</span>
            <span className="spec-sep">•</span>
            <span>3-Question Quiz</span>
          </div>
        </div>
      </section>

      <section className="home-instructions glass-panel" aria-label="How to play">
        <h2 className="instructions-heading">MISSION BRIEFING — HOW TO PLAY</h2>
        <div className="instructions-grid">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div key={step.num} className="instruction-card">
                <div className="instruction-top">
                  <span className="instruction-num">{step.num}</span>
                  <Icon size={18} className="instruction-icon" />
                </div>
                <p className="instruction-text">{step.text}</p>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
