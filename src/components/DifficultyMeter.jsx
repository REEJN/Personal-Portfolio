import React from 'react';

export default function DifficultyMeter({ level = 1, max = 3, label }) {
  const safeMax = Math.max(1, Math.min(3, max));
  const safeLevel = Math.max(1, Math.min(safeMax, level));
  const displayLabel = label ? `${safeLevel}/${safeMax} · ${label}` : `${safeLevel}/${safeMax}`;

  return (
    <div
      className="difficulty-meter"
      role="img"
      aria-label={`Difficulty level ${safeLevel} out of ${safeMax}${label ? `: ${label}` : ''}`}
    >
      <span className="difficulty-prefix" aria-hidden="true">Difficulty</span>
      <span className="difficulty-bars" aria-hidden="true">
        {Array.from({ length: safeMax }).map((_, idx) => {
          const barNumber = idx + 1;
          const isActive = barNumber <= safeLevel;
          return (
            <span
              key={barNumber}
              className={`difficulty-bar difficulty-bar--${barNumber} ${isActive ? 'is-active' : ''}`}
            />
          );
        })}
      </span>
      <span className="difficulty-label" aria-hidden="true">{displayLabel}</span>
    </div>
  );
}
