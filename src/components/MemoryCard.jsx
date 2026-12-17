export default function MemoryCard({
  card,
  index,
  isFlipped,
  isMatched,
  isMismatch,
  isJustMatched,
  disabled,
  onSelect,
}) {
  const revealed = isFlipped || isMatched;

  return (
    <button
      type="button"
      className={[
        'memory-card',
        revealed ? 'memory-card--flipped' : '',
        isMatched ? 'memory-card--matched' : '',
        isMismatch ? 'memory-card--mismatch' : '',
        isJustMatched ? 'memory-card--just-matched' : '',
      ]
        .filter(Boolean)
        .join(' ')}
      onClick={() => onSelect(card)}
      disabled={disabled || revealed}
      aria-label={revealed ? card.altText : `Hidden mission card ${index + 1}`}
      aria-pressed={revealed}
    >
      <div className="memory-card-inner">
        {/* Card Back (Face-Down) */}
        <div className="memory-card-face memory-card-back">
          <div className="card-back-circuit" aria-hidden="true">
            <span className="card-corner card-corner--tl" />
            <span className="card-corner card-corner--tr" />
            <span className="card-corner card-corner--bl" />
            <span className="card-corner card-corner--br" />
            <div className="card-back-emblem">
              <div className="emblem-ring" />
              <div className="emblem-core">MTTS</div>
            </div>
            <span className="card-index-tag">NODE {String(index + 1).padStart(2, '0')}</span>
          </div>
        </div>

        {/* Card Front (Photo Only - Pure Image-to-Image Matching) */}
        <div className="memory-card-face memory-card-front">
          <div className="card-photo-frame">
            <img
              src={card.imageUrl}
              alt={card.altText}
              className="card-photo-img"
              draggable={false}
            />
          </div>
          {isMatched && (
            <span className="card-matched-pip" aria-hidden="true">
              LINKED
            </span>
          )}
        </div>
      </div>
    </button>
  );
}
