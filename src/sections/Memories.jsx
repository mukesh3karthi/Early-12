import React, { useState, useEffect, useRef } from "react";
import "./Memories.css";
import Flower from "../Flower";
import { photos } from "../config";

export default function Memories({ next, replay }) {
  const [i, setIndex] = useState(0);
  const [missing, setMissing] = useState({});
  const [direction, setDirection] = useState(1);
  const [drag, setDrag] = useState(0);
  const [dragging, setDragging] = useState(false);

  const startX = useRef(null);
  const activePointer = useRef(null);

  // Preload all memory photos
  useEffect(() => {
    photos.forEach((photo) => {
      const img = new Image();
      img.src = photo.src;
    });
  }, []);

  const change = (d) => {
    if (!photos.length) return;

    setDirection(d);
    setDrag(0);
    setDragging(false);

    setIndex((v) => (v + d + photos.length) % photos.length);
  };

  const handlePointerDown = (e) => {
    if (activePointer.current !== null) return;
    if (e.pointerType === "mouse" && e.button !== 0) return;

    activePointer.current = e.pointerId;
    startX.current = e.clientX;

    setDragging(true);
    setDrag(0);

    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (startX.current === null || activePointer.current !== e.pointerId)
      return;

    const distance = e.clientX - startX.current;

    setDrag(Math.max(-180, Math.min(180, distance)));
  };

  const handlePointerUp = (e) => {
    if (activePointer.current !== e.pointerId) return;

    const distance = e.clientX - startX.current;

    startX.current = null;
    activePointer.current = null;

    setDragging(false);
    setDrag(0);

    if (Math.abs(distance) > 45) {
      change(distance < 0 ? 1 : -1);
    }
  };

  const handlePointerCancel = () => {
    startX.current = null;
    activePointer.current = null;

    setDragging(false);
    setDrag(0);
  };

  if (!photos.length) {
    return (
      <div className="memories-inner">
        <h1>Beautiful memories</h1>
        <p>No photos added yet.</p>

        <button className="next" onClick={next}>
          Continue ↓
        </button>
      </div>
    );
  }

  return (
    <div className="memories-inner">
      <small className="memories-caption">Little moments, big smiles</small>

      <h1 className="memories-heading">
        Beautiful <em>memories</em>
      </h1>

      <p className="memories-instruction">Swipe the cards ✦</p>

      <div
        className={`photo-stack ${dragging ? "photo-dragging" : ""}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        onLostPointerCapture={handlePointerCancel}
      >
        <div className="photo-back photo-back-one" />
        <div className="photo-back photo-back-two" />

        <div
          className="photo-motion"
          style={{
            transform: `translate3d(${drag}px, 0, 0)
                        rotate(${drag * 0.065}deg)`,
          }}
        >
          <div
            className={`photo-card ${
              direction > 0 ? "photo-enter-right" : "photo-enter-left"
            }`}
            key={i}
          >
            <div className="photo-art">
              {missing[i] ? (
                <Flower size={150} k={i} />
              ) : (
                <img
                  src={photos[i].src}
                  alt={photos[i].caption}
                  draggable={false}
                  loading="eager"
                  decoding="async"
                  onError={(e) => {
                    console.error(
                      "Memory photo not found:",
                      e.currentTarget.src,
                    );

                    setMissing((v) => ({
                      ...v,
                      [i]: true,
                    }));
                  }}
                />
              )}
            </div>

            <span>{photos[i].caption}</span>
          </div>
        </div>
      </div>

      <div className="photo-nav">
        <button
          type="button"
          onClick={() => change(-1)}
          aria-label="Previous photo"
        >
          ←
        </button>

        <small aria-live="polite">
          {i + 1} / {photos.length}
        </small>

        <button type="button" onClick={() => change(1)} aria-label="Next photo">
          →
        </button>
      </div>

      <button type="button" className="next memories-next" onClick={next}>
        Continue ↓
      </button>
    </div>
  );
}
