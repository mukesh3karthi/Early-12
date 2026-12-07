
import React, { useState, useEffect } from "react";
import "./Letter.css";
import { letter } from "../config";

const imagePath = `${import.meta.env.BASE_URL}photos/letter/`;

const lines = letter
  .split("\n")
  .map((line) => line.trim())
  .filter(Boolean);

const stars = Array.from({ length: 32 }, (_, index) => ({
  id: index,
  left: `${(index * 37) % 98}%`,
  top: `${(index * 23) % 97}%`,
  size: `${4 + (index % 4) * 2}px`,
  delay: `${-index * 0.4}s`,
  duration: `${3 + (index % 4)}s`,
}));

const particles = Array.from({ length: 20 }, (_, index) => {
  const angle = (index / 20) * Math.PI * 2;

  return {
    id: index,
    x: `${Math.cos(angle) * 190}px`,
    y: `${Math.sin(angle) * 190}px`,
    delay: `${(index % 5) * 0.04}s`,
  };
});

function DriedFlowers() {
  return (
    <svg
      className="birthday-dried-flowers"
      viewBox="0 0 100 160"
      aria-hidden="true"
    >
      <g
        fill="none"
        stroke="#8b8b61"
        strokeWidth="1.5"
      >
        <path d="M35 155Q65 80 40 15" />
        <path d="M35 155Q25 85 12 53" />
        <path d="M35 155Q65 90 85 40" />
        <path d="M35 155Q47 105 62 60" />
      </g>

      <g fill="#899575" opacity=".85">
        <ellipse
          cx="45"
          cy="100"
          rx="5"
          ry="18"
          transform="rotate(45 45 100)"
        />
        <ellipse
          cx="29"
          cy="109"
          rx="5"
          ry="17"
          transform="rotate(-30 29 109)"
        />
        <ellipse
          cx="65"
          cy="81"
          rx="5"
          ry="17"
          transform="rotate(45 65 81)"
        />
      </g>

      <g fill="#d6c3a1">
        <circle cx="40" cy="15" r="6" />
        <circle cx="33" cy="9" r="4" />
        <circle cx="47" cy="8" r="5" />

        <circle cx="12" cy="53" r="5" />
        <circle cx="8" cy="46" r="4" />
        <circle cx="18" cy="46" r="4" />

        <circle cx="85" cy="40" r="5" />
        <circle cx="79" cy="33" r="4" />
        <circle cx="90" cy="31" r="5" />
      </g>

      <g fill="#b999ad">
        <circle cx="62" cy="60" r="5" />
        <circle cx="57" cy="53" r="5" />
        <circle cx="66" cy="50" r="5" />
        <circle cx="58" cy="44" r="4" />
      </g>

      <g fill="#cbb27e">
        <circle cx="40" cy="15" r="2" />
        <circle cx="12" cy="53" r="2" />
        <circle cx="85" cy="40" r="2" />
        <circle cx="62" cy="60" r="2" />
      </g>

      <path
        d="M24 137Q-2 121 13 119Q25 119 35 138Q60 118 65 127Q65 142 35 138L18 155M35 138L54 156"
        fill="none"
        stroke="#b89971"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Letter({ next }) {
  const [phase, setPhase] = useState("closed");
  const [completed, setCompleted] = useState(false);
  const [gifError, setGifError] = useState(false);
  const [showBurst, setShowBurst] = useState(false);

  // Envelope opening animation
  useEffect(() => {
    if (phase !== "opening") return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const timer = setTimeout(
      () => setPhase("opened"),
      reducedMotion ? 0 : 1100
    );

    return () => clearTimeout(timer);
  }, [phase]);

  // Wait until all handwritten lines are completed
  useEffect(() => {
    if (phase !== "opened") return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const duration = reducedMotion
      ? 0
      : 2000 +
        Math.max(0, lines.length - 1) * 1050 +
        1400 +
        300;

    const timer = setTimeout(() => {
      setCompleted(true);
    }, duration);

    return () => clearTimeout(timer);
  }, [phase]);

  // Remove opening particles after animation
  useEffect(() => {
    if (!showBurst) return;

    const timer = setTimeout(() => {
      setShowBurst(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, [showBurst]);

  const handleOpen = () => {
    if (phase !== "closed") return;

    setCompleted(false);
    setShowBurst(true);
    setPhase("opening");
  };

  const handleReplay = () => {
    setCompleted(false);
    setShowBurst(false);
    setPhase("closed");
  };

  const handleNext = () => {
    if (typeof next === "function") {
      next();
    }
  };

  return (
    <section className="birthday-letter-page">

      {/* Golden background stars */}
      <div
        className="birthday-letter-stars"
        aria-hidden="true"
      >
        {stars.map((star) => (
          <span
            key={star.id}
            className="birthday-letter-star"
            style={{
              left: star.left,
              top: star.top,
              fontSize: star.size,
              animationDelay: star.delay,
              animationDuration: star.duration,
            }}
          >
            ✦
          </span>
        ))}
      </div>

      {/* Golden particle burst */}
      {showBurst && (
        <div
          className="birthday-letter-burst"
          aria-hidden="true"
        >
          {particles.map((particle) => (
            <span
              key={particle.id}
              className="birthday-burst-particle"
              style={{
                "--particle-x": particle.x,
                "--particle-y": particle.y,
                "--particle-delay": particle.delay,
              }}
            >
              ✦
            </span>
          ))}
        </div>
      )}

      {/* Initial envelope screen */}
      {phase !== "opened" && (
        <div
          className={`birthday-letter-intro ${
            phase === "opening"
              ? "birthday-intro-opening"
              : ""
          }`}
        >
          <div className="birthday-letter-eyebrow">
            Especially for you
          </div>

          <h1 className="birthday-letter-heading">
            A little letter for you
          </h1>

          {/* Existing dancing GIF */}
          <div className="birthday-letter-mascot">
            {!gifError ? (
              <img
                src={`${imagePath}cute-dance.gif`}
                alt="Cute dancing birthday character"
                className="birthday-mascot-image"
                draggable={false}
                loading="eager"
                onError={() => setGifError(true)}
              />
            ) : (
              <span
                className="birthday-mascot-fallback"
                aria-hidden="true"
              >
                ✦
              </span>
            )}
          </div>

          {/* Envelope */}
          <div className="birthday-envelope-container">
            <button
              type="button"
              className={`birthday-envelope ${
                phase === "opening"
                  ? "birthday-envelope-opening"
                  : ""
              }`}
              onClick={handleOpen}
              disabled={phase === "opening"}
              aria-label="Open my birthday letter"
            >
              <span className="birthday-envelope-back" />

              <span className="birthday-envelope-preview-paper" />

              <span className="birthday-envelope-flap" />

              <span className="birthday-envelope-front" />

              <span className="birthday-envelope-seal">
                ✦
              </span>
            </button>
          </div>

          <p className="birthday-envelope-hint">
            {phase === "opening"
              ? "A little surprise is unfolding..."
              : "Tap the little envelope to open"}
          </p>
        </div>
      )}

      {/* Opened handmade torn-paper letter */}
      {phase === "opened" && (
        <div className="birthday-opened-letter">

          <div className="birthday-paper-wrapper">

            {/* Paper tape */}
            <div
              className="birthday-paper-tape"
              aria-hidden="true"
            />

            {/* Main torn paper */}
            <article className="birthday-torn-paper">

              <div
                className="birthday-paper-texture"
                aria-hidden="true"
              />

              <div
                className="birthday-paper-folds"
                aria-hidden="true"
              />

              {/* Existing wishes from config.js */}
              <div className="birthday-letter-writing">
                {lines.map((line, index) => (
                  <span
                    key={index}
                    className="birthday-handwritten-line"
                    style={{
                      "--line-index": index,
                    }}
                  >
                    {line}
                  </span>
                ))}
              </div>

            </article>

            {/* Handmade dried flower decoration */}
            <DriedFlowers />

          </div>

          {/* Actions appear after writing finishes */}
          {completed && (
            <div className="birthday-letter-actions">
              <button
                type="button"
                className="birthday-letter-replay"
                onClick={handleReplay}
                aria-label="Replay birthday letter"
              >
                <span>↻</span>
                Read again
              </button>

              <button
                type="button"
                className="birthday-letter-next"
                onClick={handleNext}
              >
                One last surprise
                <span>✦</span>
              </button>
            </div>
          )}

        </div>
      )}

    </section>
  );
}
