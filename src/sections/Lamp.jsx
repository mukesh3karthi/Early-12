import React, { useState, useEffect, useRef } from "react";
import "./Lamp.css";

export default function Lamp({ next, replay }) {
  const [lit, L] = useState(false),
    [drag, D] = useState(0);
  const y = useRef(null);
  return (
    <div className={"lamp-scene " + (lit ? "lit" : "")}>
      <div className="lamp-wire" />
      <div className="lamp-face">
        •　•
        <br />◡
      </div>
      <button
        className="chain"
        aria-label="Pull lamp string"
        style={{ transform: `translateY(${drag}px)` }}
        onPointerDown={(e) => {
          y.current = e.clientY;
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (y.current !== null)
            D(Math.min(45, Math.max(0, e.clientY - y.current)));
        }}
        onPointerUp={() => {
          y.current = null;
          D(0);
          L(true);
        }}
        onPointerCancel={() => {
          y.current = null;
          D(0);
        }}
        onClick={() => L(true)}
      >
        <span />
        <i />
      </button>
      <small>
        {lit
          ? "May your world always be bright"
          : "Drag the string down to pull"}
      </small>
      {lit && (
        <>
          <h1>Keep shining.</h1>
          <button className="next" onClick={next}>
            Open your letter ↓
          </button>
        </>
      )}
    </div>
  );
}
