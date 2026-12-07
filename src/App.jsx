import { useState, useCallback, useEffect, useRef } from "react";

import Blossom from "./sections/Blossom";
import Wishes from "./sections/Wishes";
import Flame from "./sections/Flame";
import Cake from "./sections/Cake";
import Memories from "./sections/Memories";
import Lamp from "./sections/Lamp";
import Letter from "./sections/Letter";
import Finale from "./sections/Finale";
import { isBirthdayUnlocked } from "./birthday";

// Passcode is integrated inside Blossom.
// All other sections remain unchanged.

// Keep CSS class names stable when production builds minify component names.
const sections = [
  { id: "blossom", Component: Blossom },
  { id: "wishes", Component: Wishes },
  { id: "flame", Component: Flame },
  { id: "cake", Component: Cake },
  { id: "memories", Component: Memories },
  { id: "lamp", Component: Lamp },
  { id: "letter", Component: Letter },
  { id: "finale", Component: Finale },
];

// ==========================================
// CHAPTER COMPONENT
// ==========================================

function Chapter({ id, Component, index, advance, replay }) {
  const next = useCallback(() => advance(index + 1), [advance, index]);

  return (
    <section
      id={`chapter-${index}`}
      className={`page page-${id}`}
    >
      <div className="content">
        <Component next={next} replay={replay} />
      </div>

      <span className="chapter">
        {String(index + 1).padStart(2, "0")}
        {" / "}
        {String(sections.length).padStart(2, "0")}
      </span>
    </section>
  );
}

// ==========================================
// MAIN APP
// ==========================================

export default function App() {
  const [unlocked, U] = useState(0);
  const [session, S] = useState(0);

  const pending = useRef(null);

  // ========================================
  // ORIGINAL SMOOTH NEXT PAGE NAVIGATION
  // ========================================

  const advance = useCallback((n) => {
    if (!isBirthdayUnlocked()) return;
    if (n < 0 || n >= sections.length) return;

    pending.current = n;

    U((v) => Math.max(v, n));

    const target = document.getElementById(`chapter-${n}`);

    if (target) {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      target.scrollIntoView({
        behavior: reduced ? "instant" : "smooth",
        block: "start",
      });

      pending.current = null;
    }
  }, []);

  // ========================================
  // SCROLL AFTER NEXT SECTION IS RENDERED
  // ========================================

  useEffect(() => {
    if (pending.current === null) return;

    const target = document.getElementById(`chapter-${pending.current}`);

    if (!target) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    target.scrollIntoView({
      behavior: reduced ? "instant" : "smooth",
      block: "start",
    });

    pending.current = null;
  }, [unlocked]);

  // ========================================
  // ORIGINAL REPLAY FUNCTION
  // ========================================

  const replay = useCallback(() => {
    pending.current = null;

    U(0);

    S((v) => v + 1);

    window.scrollTo({
      top: 0,
      behavior: "instant",
    });
  }, []);

  // ========================================
  // RENDER
  // ========================================

  return (
    <main key={session}>
      {/* Original progress bar */}

      <div
        className="progress"
        style={{
          width: ((unlocked + 1) / sections.length) * 100 + "%",
        }}
      />

      {/* Render unlocked sections */}

      {sections.slice(0, unlocked + 1).map(({ id, Component }, index) => (
        <Chapter
          key={id}
          id={id}
          Component={Component}
          index={index}
          advance={advance}
          replay={replay}
        />
      ))}
    </main>
  );
}
