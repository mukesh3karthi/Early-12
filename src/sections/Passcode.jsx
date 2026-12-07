import { useEffect, useRef, useState } from "react";
import { PASSCODE } from "../config";
import "./Passcode.css";

const keys = [
  "1", "2", "3",
  "4", "5", "6",
  "7", "8", "9",
  "", "0", "delete",
];

const particles = Array.from(
  { length: 36 },
  (_, i) => ({
    left: `${3 + ((i * 137.5) % 94)}%`,
    top: `${3 + ((i * 73.7) % 94)}%`,
    "--delay": `${-(i % 9) * 0.7}s`,
    "--duration": `${3 + (i % 5)}s`,
    "--size": `${2 + (i % 3)}px`,
  })
);

const hearts = Array.from(
  { length: 40 },
  (_, i) => ({
    symbol: ["♡", "♥", "✦", "✧"][i % 4],
    style: {
      left: `${(i * 37.7) % 100}%`,
      "--heart-size": `${14 + (i % 6) * 6}px`,
      "--heart-delay": `${-(i % 13) * 0.45}s`,
      "--heart-duration": `${4 + (i % 5)}s`,
      "--heart-drift": `${(i % 2 ? 1 : -1) * (25 + i % 5 * 12)}px`,
      "--heart-color": [
        "#ef9dbb",
        "#f9dce6",
        "#e6bd83",
        "#dba0bc",
      ][i % 4],
    },
  })
);



function BirthdayReveal({ next }) {
  const name = "Merlin Nimmisha";

  return (
    <div className="pc-birthday-reveal">
      <div className="pc-birthday-caption">
        ✧ A SPECIAL DAY FOR A SPECIAL PERSON ✧
      </div>

      <h2 className="pc-birthday-heading">
        Happy Birthday
      </h2>

      <div
        className="pc-birthday-name"
        aria-label={name}
      >
        {name.split(" ").map((word, wordIndex) => (
          <span
            className="pc-name-word"
            key={wordIndex}
            aria-hidden="true"
          >
            {word.split("").map((letter, i) => (
              <span
                key={i}
                style={{
                  "--letter-delay":
                    `${0.8 + (wordIndex * 7 + i) * 0.085}s`,
                }}
              >
                {letter}
              </span>
            ))}
          </span>
        ))}
      </div>

      <div
        className="pc-birthday-heart"
        aria-hidden="true"
      >
        <span>♡</span>
        <span>♥</span>
        <span>♡</span>
      </div>

      <p className="pc-birthday-wish">
        May your day be filled with beautiful smiles,
        little surprises and endless happiness.
      </p>

      <div className="pc-birthday-divider">
        <span />
        ✦
        <span />
      </div>

      <button type="button" className="pc-next pc-birthday-next" onClick={next}>
        More surprises await ♡ <span aria-hidden="true">↓</span>
      </button>
    </div>
  );
}

export default function Passcode({ next }) {
  const [code, setCode] = useState("");
  const [celebrate, setCelebrate] = useState(false);


  const nextRef = useRef(next);


  const unlocked = code === PASSCODE;

  const wrong =
    code.length === PASSCODE.length && !unlocked;

  useEffect(() => {
    nextRef.current = next;
  }, [next]);

  function addDigit(digit) {
    setCode((previous) => {
      if (previous === PASSCODE) {
        return previous;
      }

      if (previous.length >= PASSCODE.length) {
        return digit;
      }

      return previous + digit;
    });
  }

  function removeDigit() {
    setCode((previous) => {
      if (previous === PASSCODE) {
        return previous;
      }

      return previous.slice(0, -1);
    });
  }

  // Original incorrect password reset

  useEffect(() => {
    if (!wrong) return;

    const timer = setTimeout(() => {
      setCode("");
    }, 850);

    return () => clearTimeout(timer);
  }, [wrong, code]);

  // Original desktop keyboard support

  useEffect(() => {
    function handleKeyDown(e) {
      if (unlocked) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      if (/^[0-9]$/.test(e.key)) {
        e.preventDefault();
        addDigit(e.key);
      }

      if (e.key === "Backspace") {
        e.preventDefault();
        removeDigit();
      }

      if (e.key === "Escape") {
        setCode("");
      }
    }

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, [unlocked]);

  // Automatically start birthday celebration

  useEffect(() => {
    if (!unlocked) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const revealDelay = reduced ? 50 : 900;

    const revealTimer = setTimeout(() => {
      setCelebrate(true);
    }, revealDelay);

    return () => clearTimeout(revealTimer);
  }, [unlocked]);

  return (
    <div
      className={[
        "pc-scene",
        unlocked ? "pc-unlocked" : "",
        celebrate ? "pc-birthday-active" : "",

      ].filter(Boolean).join(" ")}
    >
      {/* Original golden frame */}

      <div
        className="pc-frame"
        aria-hidden="true"
      />

      {/* Original golden particles */}

      <div
        className="pc-particles"
        aria-hidden="true"
      >
        {particles.map((style, i) => (
          <i key={i} style={style} />
        ))}
      </div>

      {/* Original decorative corners */}

      <div
        className="pc-corners"
        aria-hidden="true"
      >
        <span>✧</span>
        <span>✧</span>
        <span>✧</span>
        <span>✧</span>
      </div>

      {/* New floating hearts */}

      {celebrate && (
        <div
          className="pc-floating-hearts"
          aria-hidden="true"
        >
          {hearts.map((heart, i) => (
            <span
              key={i}
              style={heart.style}
            >
              {heart.symbol}
            </span>
          ))}
        </div>
      )}

      <div className="pc-inner">

        {/* Original animated gift */}

        <div
          className="pc-gift-area"
          aria-hidden="true"
        >
          <div className="pc-gift-glow" />

          <span className="pc-gift-star pc-star-one">
            ✦
          </span>

          <span className="pc-gift-star pc-star-two">
            ✧
          </span>

          <span className="pc-gift-star pc-star-three">
            ✦
          </span>

          <div className="pc-gift">
            <div className="pc-gift-body">
              <div className="pc-body-ribbon" />
            </div>

            <div className="pc-gift-top">
              <div className="pc-bow pc-bow-left" />
              <div className="pc-bow pc-bow-right" />
              <div className="pc-bow-center" />

              <div className="pc-gift-lid">
                <div className="pc-lid-ribbon" />
              </div>
            </div>
          </div>

          {unlocked && (
            <div className="pc-celebration">
              {Array.from(
                { length: 12 },
                (_, i) => (
                  <span
                    key={i}
                    style={{
                      "--angle": `${i * 30}deg`,
                      "--distance":
                        `${45 + (i % 3) * 15}px`,
                      "--spark-delay":
                        `${i * 0.035}s`,
                    }}
                  >
                    {i % 2 === 0 ? "✦" : "✧"}
                  </span>
                )
              )}
            </div>
          )}
        </div>

        {/* Original password content */}

        {!celebrate && (
          <div className="pc-login-content">

            <small className="pc-caption">
              A LITTLE SECRET JUST FOR YOU
            </small>

            <h1 className="pc-heading">
              Unlock your <em>surprise.</em>
            </h1>

            <p className="pc-description">
              Every beautiful surprise begins
              with a little secret.
            </p>

            <div
              className="pc-divider"
              aria-hidden="true"
            >
              <span />
            </div>

            {/* Original password dots */}

            <div
              className={`pc-dots ${
                wrong ? "pc-wrong" : ""
              }`}
              aria-label={`${code.length} digits entered`}
            >
              {Array.from(
                { length: PASSCODE.length },
                (_, i) => (
                  <span
                    key={i}
                    className={
                      i < code.length
                        ? "pc-filled"
                        : ""
                    }
                  />
                )
              )}
            </div>

            {/* Original glass keypad */}

            <div className="pc-keypad">
              {keys.map((key, i) => {
                if (key === "") {
                  return (
                    <span
                      key={i}
                      className="pc-empty"
                      aria-hidden="true"
                    />
                  );
                }

                return (
                  <button
                    key={i}
                    type="button"
                    className={`pc-key ${
                      key === "delete"
                        ? "pc-delete"
                        : ""
                    }`}
                    disabled={unlocked}
                    aria-label={
                      key === "delete"
                        ? "Delete digit"
                        : `Digit ${key}`
                    }
                    onClick={() => {
                      if (key === "delete") {
                        removeDigit();
                      } else {
                        addDigit(key);
                      }
                    }}
                  >
                    {key === "delete" ? "⌫" : key}
                  </button>
                );
              })}
            </div>

            {/* Password status */}

            <div
              className={`pc-status ${
                wrong ? "pc-error" : ""
              }`}
              aria-live="polite"
            >
              {unlocked
                ? "✦ SURPRISE UNLOCKED ✦"
                : wrong
                  ? "NOT QUITE. TRY AGAIN!"
                  : "HINT · DAY & MONTH"}
            </div>

          </div>
        )}

        {/* Automatic birthday reveal */}

        {celebrate && <BirthdayReveal next={() => {
          if (nextRef.current) nextRef.current();
        }} />}

      </div>
    </div>
  );
}