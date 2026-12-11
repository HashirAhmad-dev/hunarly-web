import { useEffect, useRef } from 'react';

const WORD = 'ہنرلی';

// First-visit intro: the Urdu wordmark draws itself, then two carved doors swing open.
export default function Loader({ onReveal, onDone }) {
  const root = useRef(null), stroke = useRef(null), fill = useRef(null), word = useRef(null), left = useRef(null), right = useRef(null);

  useEffect(() => {
    const L = root.current;
    let cancelled = false;
    const done = () => { try { localStorage.setItem('hunarly-seen', '1'); } catch (e) { /* private mode */ } onDone(); };
    if (!L || !L.animate) { onReveal(); done(); return; }
    const fontReady = document.fonts && document.fonts.load
      ? Promise.race([document.fonts.load('700 120px "Noto Nastaliq Urdu"', WORD), new Promise(r => setTimeout(r, 450))])
      : Promise.resolve();
    fontReady.then(() => {
      if (cancelled) return;
      const ez = 'cubic-bezier(.65,0,.35,1)';
      stroke.current.animate([{ clipPath: 'inset(0 0 0 100%)' }, { clipPath: 'inset(0 0 0 0%)' }], { duration: 760, easing: ez, fill: 'forwards' });
      fill.current.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, delay: 640, fill: 'forwards' });
      word.current.animate([{ opacity: 1, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(1.06)' }], { duration: 260, delay: 1000, fill: 'forwards' });
      left.current.animate([{ transform: 'rotateY(0deg)' }, { transform: 'rotateY(-100deg)' }], { duration: 640, delay: 1080, easing: 'cubic-bezier(.6,0,.25,1)', fill: 'forwards' });
      const a = right.current.animate([{ transform: 'rotateY(0deg)' }, { transform: 'rotateY(100deg)' }], { duration: 640, delay: 1080, easing: 'cubic-bezier(.6,0,.25,1)', fill: 'forwards' });
      L.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, delay: 1520, fill: 'forwards' });
      setTimeout(() => !cancelled && onReveal(), 1180);
      a.onfinish = () => setTimeout(() => !cancelled && done(), 80);
    });
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div ref={root} aria-hidden="true" className="loader">
      <div ref={left} className="loader-door loader-door--l"><div /><div /></div>
      <div ref={right} className="loader-door loader-door--r"><div /><div /></div>
      <div ref={word} className="loader-word">
        <div className="loader-word-box">
          <div ref={stroke} style={{ position: 'absolute', inset: 0, clipPath: 'inset(0 0 0 100%)' }}>
            <svg viewBox="0 0 600 300"><text x="300" y="175" textAnchor="middle" fontFamily="Noto Nastaliq Urdu" fontWeight="700" fontSize="150" fill="none" stroke="#C8EC62" strokeWidth="1.5" strokeDasharray="5 4" strokeLinecap="round" vectorEffect="non-scaling-stroke">{WORD}</text></svg>
          </div>
          <div ref={fill} style={{ position: 'absolute', inset: 0, opacity: 0 }}>
            <svg viewBox="0 0 600 300"><text x="300" y="175" textAnchor="middle" fontFamily="Noto Nastaliq Urdu" fontWeight="700" fontSize="150" fill="#C8EC62">{WORD}</text></svg>
          </div>
        </div>
      </div>
    </div>
  );
}

// Page-change curtain. Controlled imperatively by App via the refs.
export function Curtain({ curtainRef, lineRef }) {
  return (
    <div ref={curtainRef} aria-hidden="true" className="curtain">
      <div className="curtain-inner">
        <span lang="ur" dir="rtl" className="curtain-word">ہنرلی</span>
        <div ref={lineRef} className="curtain-line" />
      </div>
    </div>
  );
}
