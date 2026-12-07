
import React, { useState, useEffect, useId } from "react";
import "./Finale.css";

/* =========================================
   BACKGROUND STARS
========================================= */

const stars = Array.from({ length: 65 }, (_, i) => ({
  id: i,
  left: `${(i * 37) % 99}%`,
  top: `${(i * 23) % 97}%`,
  size: `${4 + (i % 5) * 3}px`,
  delay: `${-i * 0.32}s`,
  duration: `${3 + (i % 4)}s`,
  symbol: i % 6 === 0 ? "✦" : "·",
}));

/* =========================================
   FLYING BUTTERFLIES
========================================= */

const createButterflies = (count, wave = 0) =>
  Array.from({ length: count }, (_, i) => {
    const angle = i * 2.399 + wave;
    const distance = 140 + (i % 9) * 42;

    return {
      id: `${wave}-${i}`,
      x: `${Math.cos(angle) * distance}px`,
      y: `${Math.sin(angle) * distance - 100}px`,
      rotation: `${i % 2 === 0 ? 40 : -40}deg`,
      size: `${18 + (i % 6) * 9}px`,
      duration: `${3 + (i % 4) * 0.7}s`,
      delay: `${(i % 10) * 0.12}s`,
      flap: `${0.5 + (i % 5) * 0.15}s`,
    };
  });

/* =========================================
   BUTTERFLY WING
========================================= */

function ButterflyWing({ goldId, blueId }) {
  return (
    <>
      {/* Upper wing */}
      <path
        d="M100 100
           C72 18 9 4 10 48
           C9 83 47 105 100 100Z"
        fill={`url(#${goldId})`}
        fillOpacity=".85"
        stroke="#ffe7b0"
        strokeWidth="1.3"
      />

      {/* Lower wing */}
      <path
        d="M100 100
           C46 79 13 108 33 145
           C51 177 86 143 100 100Z"
        fill={`url(#${blueId})`}
        fillOpacity=".85"
        stroke="#f7d18c"
        strokeWidth="1.3"
      />

      {/* Wing patterns */}
      <g
        fill="none"
        stroke="#fff0c1"
        strokeWidth=".9"
        opacity=".8"
      >
        <path d="M100 100Q54 52 20 32" />
        <path d="M100 100Q49 83 15 60" />
        <path d="M100 100Q75 45 47 22" />
        <path d="M100 100Q45 120 39 148" />
        <path d="M100 100Q71 128 67 153" />
        <path d="M100 100Q42 99 28 118" />
      </g>

      {/* Glowing wing dots */}
      <g fill="#fff3c5">
        <circle cx="22" cy="43" r="2.5" />
        <circle cx="36" cy="31" r="2" />
        <circle cx="50" cy="43" r="1.8" />
        <circle cx="28" cy="70" r="2" />
        <circle cx="47" cy="135" r="2.5" />
        <circle cx="65" cy="141" r="2" />
      </g>

      {/* Soft highlights */}
      <path
        d="M17 45Q18 20 42 27"
        fill="none"
        stroke="#fff8dc"
        strokeWidth="2"
        strokeLinecap="round"
        opacity=".6"
      />
    </>
  );
}

/* =========================================
   ANIMATED BUTTERFLY
========================================= */

function Butterfly({ className = "" }) {
  const uniqueId = useId().replace(/:/g, "");

  const goldId = `bf-gold-${uniqueId}`;
  const blueId = `bf-blue-${uniqueId}`;

  return (
    <svg
      className={`bf-butterfly-svg ${className}`}
      viewBox="0 0 200 180"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={goldId}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#fff4cc" />
          <stop offset="35%" stopColor="#efc16d" />
          <stop offset="70%" stopColor="#b98038" />
          <stop offset="100%" stopColor="#ffe1a1" />
        </linearGradient>

        <radialGradient id={blueId}>
          <stop offset="0%" stopColor="#b8d8ff" />
          <stop offset="55%" stopColor="#6e8cbf" />
          <stop offset="100%" stopColor="#c6a368" />
        </radialGradient>
      </defs>

      {/* Left wing */}
      <g className="bf-left-wing">
        <ButterflyWing
          goldId={goldId}
          blueId={blueId}
        />
      </g>

      {/* Right wing */}
      <g className="bf-right-wing">
        <g transform="translate(200 0) scale(-1 1)">
          <ButterflyWing
            goldId={goldId}
            blueId={blueId}
          />
        </g>
      </g>

      {/* Butterfly body */}
      <ellipse
        cx="100"
        cy="103"
        rx="3.5"
        ry="23"
        fill="#e8bd78"
      />

      {/* Head */}
      <circle
        cx="100"
        cy="80"
        r="4"
        fill="#ffe4aa"
      />

      {/* Antennas */}
      <path
        d="M99 80Q94 64 85 60
           M101 80Q106 64 115 60"
        fill="none"
        stroke="#ffe2a0"
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      <circle cx="85" cy="60" r="1.5" fill="#ffe4aa" />
      <circle cx="115" cy="60" r="1.5" fill="#ffe4aa" />
    </svg>
  );
}

/* =========================================
   FINAL PAGE
========================================= */

export default function Finale({ replay }) {
  const [phase, setPhase] = useState("waiting");
  const [butterflies, setButterflies] = useState([]);

  /* Release first wave */
  const handleRelease = () => {
    if (phase !== "waiting") return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
      setPhase("finished");
      return;
    }

    setButterflies(createButterflies(45, 1));
    setPhase("releasing");
  };

  /* Reveal final message and second wave */
  useEffect(() => {
    if (phase !== "releasing") return;

    const timer = setTimeout(() => {
      setPhase("finished");

      setButterflies((previous) => [
        ...previous,
        ...createButterflies(25, 2),
      ]);
    }, 1400);

    return () => clearTimeout(timer);
  }, [phase]);

  /* Remove butterflies after animation */
  useEffect(() => {
    if (phase !== "finished") return;

    const timer = setTimeout(() => {
      setButterflies([]);
    }, 6500);

    return () => clearTimeout(timer);
  }, [phase]);

  /* Restart complete birthday experience */
  const handleReplay = () => {
    setButterflies([]);
    setPhase("waiting");

    if (typeof replay === "function") {
      replay();
    }
  };

  return (
    <section className="bf-finale">

      {/* Background stars */}
      <div className="bf-night-sky" aria-hidden="true">
        {stars.map((star) => (
          <span
            key={star.id}
            className="bf-sky-star"
            style={{
              left: star.left,
              top: star.top,
              fontSize: star.size,
              animationDelay: star.delay,
              animationDuration: star.duration,
            }}
          >
            {star.symbol}
          </span>
        ))}
      </div>

      {/* Background glow */}
      <div
        className="bf-background-glow"
        aria-hidden="true"
      />

      <div
        className="bf-ground-glow"
        aria-hidden="true"
      />

      {/* Flying butterflies */}
      <div
        className="bf-flying-layer"
        aria-hidden="true"
      >
        {butterflies.map((butterfly) => (
          <div
            key={butterfly.id}
            className="bf-flying-butterfly"
            style={{
              "--bf-x": butterfly.x,
              "--bf-y": butterfly.y,
              "--bf-rotation": butterfly.rotation,
              "--bf-size": butterfly.size,
              "--bf-duration": butterfly.duration,
              "--bf-delay": butterfly.delay,
              "--bf-flap-speed": butterfly.flap,
            }}
          >
            <Butterfly />
          </div>
        ))}
      </div>

      {/* Initial butterfly screen */}
      {phase !== "finished" && (
        <div className="bf-content bf-intro">

          <div className="bf-eyebrow">
            The final little surprise
          </div>

          <h1 className="bf-heading">
            A little magic
            <br />
            before goodbye
          </h1>

          <p className="bf-description">
            Every beautiful moment
            <br />
            leaves a little sparkle behind.
          </p>

          <button
            type="button"
            className={`bf-main-butterfly ${
              phase === "releasing"
                ? "bf-releasing"
                : ""
            }`}
            onClick={handleRelease}
            disabled={phase !== "waiting"}
            aria-label="Release the magical butterfly"
          >
            <span className="bf-halo bf-halo-one" />
            <span className="bf-halo bf-halo-two" />

            <span className="bf-butterfly-glow" />

            <Butterfly />

            <span className="bf-orbit-sparkle bf-sparkle-one">
              ✦
            </span>

            <span className="bf-orbit-sparkle bf-sparkle-two">
              ✧
            </span>

            <span className="bf-orbit-sparkle bf-sparkle-three">
              ✦
            </span>
          </button>

          <div
            className={`bf-touch-hint ${
              phase === "releasing"
                ? "bf-hide-hint"
                : ""
            }`}
          >
            Touch the butterfly
          </div>

        </div>
      )}

      {/* Final farewell screen */}
      {phase === "finished" && (
        <div className="bf-content bf-ending">

          <div className="bf-eyebrow bf-reveal-one">
            Until the next beautiful moment
          </div>

          <div className="bf-ending-butterfly">
            <Butterfly />
          </div>

          <h1 className="bf-name">
            Merlin Nimmisha
          </h1>

          <p className="bf-farewell-message">
            Keep growing.
            <br />
            Keep glowing.
            <br />
            Keep being wonderfully you.
          </p>

          <div className="bf-divider">
            <span />
            <div>✧ ✦ ✧</div>
            <span />
          </div>

          <p className="bf-ending-description">
            Hope this little journey
            <br />
            left a beautiful smile on your face.
          </p>

          <div className="bf-signature">
            Made with care, especially for you.
          </div>

          <button
            type="button"
            className="bf-replay-button"
            onClick={handleReplay}
          >
            <span className="bf-replay-icon">↻</span>
            Experience it again
          </button>

        </div>
      )}

    </section>
  );
}
