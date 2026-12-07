import React, { useEffect, useRef, useState } from 'react';
import './Cake.css';
const scenes = ['cut', 'eat', 'reaction'];
const captions = ['A sweet little moment…', 'Oops… that was supposed to be for everyone!', 'Wait… is there something on my nose?'];
const durations = [2700, 2700, 2700];
const asset = (scene, suffix) => `${import.meta.env.BASE_URL}photos/cake/${scene}${suffix}`;
export default function Cake({ next }) {
  const [phase, setPhase] = useState('ready');
  const [scene, setScene] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const start = useRef(null);
  const locked = useRef(false);
  useEffect(() => { scenes.forEach(s => { const img = new Image(); img.src = asset(s, '.gif'); }); }, []);
  useEffect(() => {
    if (phase !== 'playing' || !loaded) return;
    const timer = setTimeout(() => {
      if (scene < 2) { setLoaded(false); setScene(scene + 1); }
      else setPhase('done');
    }, durations[scene]);
    return () => clearTimeout(timer);
  }, [phase, scene, loaded]);
  function cut() { if(locked.current) return; locked.current=true; setLoaded(false); setPhase('playing'); }
  function replay() { setScene(0); setLoaded(false); locked.current=false; setPhase('ready'); }
  return <div className={`real-cake-scene cake-${phase}`}>
    <small>Let's celebrate</small>
    <h1>Time to cut the <em>cake!</em></h1>
    <p aria-live="polite">{phase==='ready'?'Swipe across the cake to slice it':phase==='done'?'Happy Birthday! Make every moment count.':captions[scene]}</p>
    <div className="real-cake-stage" onPointerDown={e=>{if(phase!=='ready')return;start.current={x:e.clientX,y:e.clientY};e.currentTarget.setPointerCapture(e.pointerId);}} onPointerMove={e=>{if(start.current && Math.hypot(e.clientX-start.current.x,e.clientY-start.current.y)>35){start.current=null;cut();}}} onPointerUp={()=>{start.current=null;}} onPointerCancel={()=>{start.current=null;}}>
      <img className="cake-photo" key={`${phase}-${scene}`} src={asset(scenes[scene], phase === "ready" ? "-poster.webp" : phase === "done" ? "-end.webp" : ".gif")} onLoad={() => { if (phase === "playing") setLoaded(true); }} alt={['School-age girl cutting birthday cake','Baby enjoying a cake slice','Little girl with frosting on her nose'][scene]} draggable="false" />
      <span className="cake-part">{['01 · Cake cutting','02 · Secret cake eater','03 · Funny reaction'][scene]}</span>
      {phase==='done' && <div className="cake-confetti" aria-hidden="true">{Array.from({length:42},(_,i)=><i key={i} style={{left:`${i*37%100}%`,background:['#c49b60','#d48ba4','#f5d7a2'][i%3],animationDelay:`${i%8*.08}s`,'--drift':`${(i%9-4)*22}px`}} />)}</div>}
    </div>
    <div className="cake-progress" aria-hidden="true">{scenes.map((s,i)=><span key={s} className={i<=scene?'active':''}/>)}</div>
    <div className="cake-actions">{phase==='done'?<><button className="next" onClick={next}>Beautiful memories ↓</button><button className="cake-replay" onClick={replay}>Replay</button></>:<button className="next" disabled={phase==='playing'} onClick={cut}>{phase==='playing'?'Celebrating…':'Cut the cake'}</button>}</div>
  </div>;
}
