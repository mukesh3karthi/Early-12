import { useEffect, useRef, useState } from "react";
import Passcode from "./Passcode";
import "./Blossom.css";
import { BIRTHDAY_TIME, isBirthdayUnlocked } from "../birthday";


function getRemainingTime() {
  const diff = Math.max(0, BIRTHDAY_TIME - Date.now());

  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function BirthdayCountdown() {
  const [time, setTime] = useState(getRemainingTime);

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(getRemainingTime());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="eb-birthday-countdown">
      <div className="eb-birthday-countdown-title">
        COUNTING DOWN TO YOUR SPECIAL DAY
      </div>

      <div className="eb-birthday-countdown-values">
        {Object.entries(time).map(([label, value]) => (
          <div
            className="eb-birthday-countdown-item"
            key={label}
          >
            <span className="eb-birthday-countdown-number">
              {String(value).padStart(2, "0")}
            </span>

            <span className="eb-birthday-countdown-label">
              {label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

const image = (i) =>
  `${import.meta.env.BASE_URL}photos/flowers/flower-${i % 9}.webp`;

const random = (n) => {
  const v = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return v - Math.floor(v);
};

// Increased flower density.
// Original diagonal blooming direction retained.

function makeGarden(w, h) {
  const cell = Math.max(
    58,
    Math.min(115, Math.min(w, h) / 8)
  );

  const cols = Math.ceil(w / cell);
  const rows = Math.ceil(h / cell);
  const size = Math.max(w / cols, h / rows);

  return Array.from(
    { length: cols * rows },
    (_, i) => {
      const col = i % cols;
      const row = Math.floor(i / cols);

      const x =
        (col + 0.5 + (random(i + 1) - 0.5) * 0.65) /
        cols;

      const y =
        1 -
        (row + 0.5 + (random(i + 100) - 0.5) * 0.65) /
          rows;

      const distance =
        Math.hypot(x * w, (1 - y) * h) /
        Math.hypot(w, h);

      return {
        i,
        x,
        y,
        size: size * (1.4 + random(i + 200) * 0.65),
        rotation: random(i + 300) * 360,
        delay: distance * 2.9,
        duration: 0.65 + random(i + 400) * 0.45,
      };
    }
  );
}

export default function Blossom({ next }) {
  const [birthdayUnlocked, setBirthdayUnlocked] = useState(isBirthdayUnlocked);
  const [phase, setPhase] = useState("idle");
  const [flowers, setFlowers] = useState([]);

  const stage = useRef(null);
  const trigger = useRef(null);
  const motion = useRef(null);
  const started = useRef(false);
  const nextRef = useRef(next);

  useEffect(() => {
    if (birthdayUnlocked) return;

    const checkBirthday = () => setBirthdayUnlocked(isBirthdayUnlocked());
    const timer = setInterval(checkBirthday, 1000);
    window.addEventListener("focus", checkBirthday);
    document.addEventListener("visibilitychange", checkBirthday);

    return () => {
      clearInterval(timer);
      window.removeEventListener("focus", checkBirthday);
      document.removeEventListener("visibilitychange", checkBirthday);
    };
  }, [birthdayUnlocked]);

  useEffect(() => {
    nextRef.current = next;
  }, [next]);

  // Original flower preloading

  useEffect(() => {
    for (let i = 0; i < 9; i++) {
      const img = new Image();
      img.src = image(i);
    }

    return () => {
      motion.current?.cancel();
    };
  }, []);

  // Original blooming duration

  useEffect(() => {
    if (phase !== "bloom") return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const timer = setTimeout(() => {
      setPhase("done");
    }, reduced ? 50 : 4400);

    return () => clearTimeout(timer);
  }, [phase]);

  // Wait for Enter Passcode button.
  // Do not automatically open another section.

  useEffect(() => {
    if (phase !== "exit") return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const timer = setTimeout(() => {
      setPhase("passcode");
    }, reduced ? 50 : 1100);

    return () => clearTimeout(timer);
  }, [phase]);

  // Original blossom movement retained

  function start() {
    if (!isBirthdayUnlocked()) return;
    if (started.current) return;
    if (!trigger.current || !stage.current) return;

    started.current = true;

    const el = trigger.current;
    const bounds = stage.current.getBoundingClientRect();
    const from = el.getBoundingClientRect();

    const dx =
      bounds.left +
      from.width * 0.55 -
      from.left -
      from.width / 2;

    const dy =
      bounds.bottom -
      from.height * 0.55 -
      from.top -
      from.height / 2;

    setFlowers(makeGarden(bounds.width, bounds.height));
    setPhase("travel");

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    motion.current = el.animate(
      [
        {
          transform:
            "translate3d(0,0,0) rotate(0deg)",
        },
        {
          transform:
            `translate3d(${dx}px,${dy}px,0) rotate(-100deg)`,
        },
      ],
      {
        duration: reduced ? 1 : 1800,
        easing: "cubic-bezier(.25,.35,.65,.9)",
        fill: "forwards",
      }
    );

    motion.current.onfinish = () => {
      setPhase("bloom");
    };
  }

  function openPasscode() {
    if (phase !== "done") return;

    setPhase("exit");
  }

  function finishBirthdayReveal() {
    nextRef.current?.();
  }

  return (
    <div
      className={`eb-stage eb-${phase}`}
      ref={stage}
    >
      {phase !== "passcode" && (
        <>
          {/* Original watercolor flower garden */}

          <div
            className="eb-garden"
            aria-hidden="true"
          >
            {flowers.map((f) => (
              <img
                key={f.i}
                src={image(f.i)}
                alt=""
                draggable={false}
                className="eb-flower"
                style={{
                  "--x": `${f.x * 100}%`,
                  "--y": `${f.y * 100}%`,
                  "--size": `${f.size}px`,
                  "--rotation": `${f.rotation}deg`,
                  "--delay": `${f.delay}s`,
                  "--duration": `${f.duration}s`,
                }}
              />
            ))}
          </div>

          {/* Original floating blossom */}

          <button
            ref={trigger}
            type="button"
            className="eb-trigger"
            onClick={start}
            disabled={!birthdayUnlocked || phase !== "idle"}
            aria-label={birthdayUnlocked ? "Touch the blossom" : "Birthday surprise unlocks on 17 December 2026 at midnight IST"}
            title={birthdayUnlocked ? "Touch the blossom" : "Opens on 17 December 2026 at midnight IST"}
          >
            <img
              src={image(0)}
              alt=""
              draggable={false}
            />
          </button>

          {/* Original heading and countdown */}

          <div className="eb-message">
            <h1>Touch the blossom</h1>

            <p>A LITTLE SURPRISE AWAITS</p>

            {phase === "idle" && (
              <BirthdayCountdown />
            )}
          </div>

          {/* Show only after full blooming */}

          {phase === "done" && (
            <div className="eb-secret-reveal">
              <div className="eb-secret-card">
                <div
                  className="eb-secret-sparkle"
                  aria-hidden="true"
                >
                  ✧
                </div>

                <span className="eb-secret-caption">
                  SOMETHING BEAUTIFUL AWAITS
                </span>

                <button
                  type="button"
                  className="eb-enter-passcode"
                  onClick={openPasscode}
                >
                  Enter Passcode
                  <span aria-hidden="true"> →</span>
                </button>
              </div>
            </div>
          )}

          {/* Original smooth dark transition */}

          <div
            className="eb-exit-overlay"
            aria-hidden="true"
          />
        </>
      )}

      {/* Passcode inside the same Blossom section */}

      {phase === "passcode" && (
        <div className="eb-passcode-layer">
          <Passcode next={finishBirthdayReveal} />
        </div>
      )}
    </div>
  );
}
