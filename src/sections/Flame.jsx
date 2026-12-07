import React, { useState, useEffect } from "react";
import "./Flame.css";

const stars = Array.from({ length: 36 }, (_, i) => ({
  left: `${4 + ((i * 137.5) % 92)}%`,
  top: `${4 + ((i * 73.7) % 92)}%`,
  "--star-delay": `${-(i % 9) * 0.6}s`,
  "--star-size": `${8 + (i % 5) * 4}px`,
}));

const particles = Array.from({ length: 40 }, (_, i) => {
  const angle = (i / 40) * Math.PI * 2;
  const distance = 90 + (i % 5) * 45;

  return {
    "--x": `${Math.cos(angle) * distance}px`,
    "--y": `${Math.sin(angle) * distance}px`,
    "--burst-delay": `${(i % 8) * 0.06}s`,
    "--particle-size": `${10 + (i % 4) * 5}px`,
  };
});

export default function Flame({ next, replay }) {
  const [done, setDone] = useState(false);
  const [showContinue, setShowContinue] = useState(false);

  // Reveal Continue after the celebration.
  // Never automatically open the next section.
  useEffect(() => {
    if (!done) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const timer = setTimeout(
      () => {
        setShowContinue(true);
      },
      reduced ? 50 : 2800,
    );

    return () => clearTimeout(timer);
  }, [done]);

  function makeWish() {
    if (done) return;
    setDone(true);
  }

  return (
    <div className={`fw-scene ${done ? "fw-completed" : ""}`}>
      {/* Floating background stars */}

      <div className="fw-stars" aria-hidden="true">
        {stars.map((style, i) => (
          <span key={i} style={style}>
            {i % 5 === 0 ? "♡" : i % 3 === 0 ? "✦" : "·"}
          </span>
        ))}
      </div>

      <div className="fw-content">
        {/* Heading */}

        <small className="fw-caption">✧ A LITTLE SPARK OF MAGIC ✧</small>

        <h1 className="fw-heading">
          Make a <em>wish.</em>
        </h1>

        <p className="fw-description">
          Close your eyes and think of something beautiful.
        </p>

        {/* Magical candle */}

        <div className="fw-candle-stage">
          <div className="fw-halo" />
          <div className="fw-orbit fw-orbit-one" />
          <div className="fw-orbit fw-orbit-two" />

          <span className="fw-decoration fw-decoration-one">✦</span>

          <span className="fw-decoration fw-decoration-two">✧</span>

          <span className="fw-decoration fw-decoration-three">♡</span>

          <button
            type="button"
            className="fw-candle-button"
            aria-label="Touch the flame to make a wish"
            disabled={done}
            onClick={makeWish}
          >
            <div className="fw-candle">
              <div className="fw-candle-top" />

              <div className="fw-wick" />

              <div className="fw-flame-glow" />

              <div className="fw-flame">
                <div className="fw-flame-inner" />
              </div>

              <div className="fw-wax fw-wax-one" />
              <div className="fw-wax fw-wax-two" />

              <div className="fw-candle-heart">♡</div>

              {done && (
                <div className="fw-smoke">
                  <span />
                  <span />
                  <span />
                </div>
              )}
            </div>

            <div className="fw-candle-base" />
          </button>

          {/* Magical wish celebration */}

          {done && (
            <div className="fw-celebration" aria-hidden="true">
              {particles.map((style, i) => (
                <span key={i} style={style}>
                  {i % 3 === 0 ? "♡" : i % 2 === 0 ? "✦" : "✧"}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Wish message */}

        <div className="fw-message-area" aria-live="polite">
          {!done ? (
            <div className="fw-before">
              <p className="fw-little-message">Your little moment of magic ♡</p>

              <span className="fw-hint">TOUCH THE FLAME TO MAKE A WISH</span>
            </div>
          ) : (
            <div className="fw-success">
              <div className="fw-hearts">
                <span>♡</span>
                <span>♥</span>
                <span>♡</span>
              </div>

              <h2>May every little wish of yours come true.</h2>

              <p>
                May your life be filled with beautiful moments, endless smiles
                and all the happiness you deserve.
              </p>
            </div>
          )}
        </div>

        {/* Manual navigation only */}

        <div className="fw-action">
          {showContinue && (
            <button type="button" className="next fw-next" onClick={next}>
              More magic awaits
              <span>♡</span>
              <span className="fw-arrow">↓</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
