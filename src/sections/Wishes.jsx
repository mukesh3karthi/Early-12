import React, { useEffect, useRef, useState } from "react";
import "./Wishes.css";

const particles = Array.from({ length: 36 }, (_, i) => ({
  left: `${4 + ((i * 137) % 92)}%`,
  top: `${4 + ((i * 73) % 92)}%`,
  width: `${2 + (i % 3)}px`,
  height: `${2 + (i % 3)}px`,
  animationDelay: `${-i * 0.31}s`,
  animationDuration: `${4 + (i % 4)}s`,
}));
export default function Wishes({ next }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref} className={`wish-scene ${visible ? "wish-visible" : ""}`}>
      <div className="wish-frame" aria-hidden="true" />
      <div className="wish-particles" aria-hidden="true">
        {particles.map((style, i) => (
          <i key={i} style={style} />
        ))}
      </div>
      <div className="wish-ornaments" aria-hidden="true">
        {[0, 1, 2, 3].map((i) => (
          <svg key={i} viewBox="0 0 40 40">
            <path d="M3 20 Q20 14 20 3 Q26 20 37 20 Q20 26 20 37 Q14 20 3 20Z" />
            <circle cx="20" cy="20" r="3" />
          </svg>
        ))}
      </div>
      <div className="wish-inner">
        <div className="wish-cats">
          <img
  src={`${import.meta.env.BASE_URL}photos/cute-cats.png`}
  alt="Two cute cats cuddling"
  draggable={false}
  loading="eager"
  onError={(e) => {
    console.error("Image failed to load:", e.currentTarget.src);
  }}
/>
          <div className="wish-hearts" aria-hidden="true">
            {[0, 1, 2, 3].map((i) => (
              <span key={i} style={{ "--i": i }}>
                ♥
              </span>
            ))}
          </div>
        </div>
        <small className="wish-caption">A little note for you</small>
        <h1 className="wish-heading">
          Today is all <em>about you.</em>
        </h1>
        <div className="wish-divider" aria-hidden="true">
          <i />
        </div>
        <div className="wish-message">
          <p>This isn't an ordinary birthday gift.</p>
          <p>
            I wanted to make something a little different,
            <br className="wish-break" /> something that brings a smile to your
            face.
          </p>
          <p>
            Because you deserve a day filled with happiness
            <br className="wish-break" /> and beautiful little moments.
          </p>
        </div>
        <button type="button" className="next wish-next" onClick={next}>
          Continue ↓
        </button>
      </div>
    </div>
  );
}
