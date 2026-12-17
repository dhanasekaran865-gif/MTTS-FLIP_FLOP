import { Volume2, VolumeX, Maximize2, Minimize2, Home, RotateCcw } from 'lucide-react';

export default function TopBar({
  screen,
  isMuted,
  onToggleMute,
  isFullscreen,
  onToggleFullscreen,
  onGoHome,
  onRestart,
}) {
  return (
    <header className="topbar">
      <div className="topbar-brand">
        <div className="club-logo-slot" title="Replace public/images/mtts-logo.svg with official MTTS Club logo">
          <img
            src="./images/mtts-logo.svg"
            alt="MTTS Club Logo"
            className="club-logo-img"
          />
        </div>
        <div className="topbar-titles">
          <span className="topbar-club-label">IEEE MTTS STUDENT BRANCH</span>
          <span className="topbar-game-name">MTTS MEMORY MISSION</span>
        </div>
      </div>

      <div className="topbar-actions">
        {screen !== 'home' && (
          <>
            <button
              type="button"
              className="hud-btn"
              onClick={onRestart}
              title="Restart Mission"
              aria-label="Restart Mission"
            >
              <RotateCcw size={17} />
              <span className="hud-btn-label">Restart</span>
            </button>
            <button
              type="button"
              className="hud-btn"
              onClick={onGoHome}
              title="Return to Home Screen"
              aria-label="Return to Home Screen"
            >
              <Home size={17} />
              <span className="hud-btn-label">Home</span>
            </button>
          </>
        )}

        <button
          type="button"
          className={`hud-btn ${isMuted ? 'hud-btn--muted' : ''}`}
          onClick={onToggleMute}
          title={isMuted ? 'Unmute Sound Effects' : 'Mute Sound Effects'}
          aria-label={isMuted ? 'Unmute Sound Effects' : 'Mute Sound Effects'}
        >
          {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
          <span className="hud-btn-label">{isMuted ? 'Muted' : 'Sound'}</span>
        </button>

        <button
          type="button"
          className="hud-btn"
          onClick={onToggleFullscreen}
          title={isFullscreen ? 'Exit Full Screen' : 'Enter Full Screen'}
          aria-label={isFullscreen ? 'Exit Full Screen' : 'Enter Full Screen'}
        >
          {isFullscreen ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
          <span className="hud-btn-label">{isFullscreen ? 'Exit Full' : 'Full Screen'}</span>
        </button>
      </div>
    </header>
  );
}
