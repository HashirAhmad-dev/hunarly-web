import { useEffect, useRef, useState } from 'react';
import { Medallion } from './Icons.jsx';
import { reducedMotion } from '../lib/motion.js';

// Image frame with a shimmering placeholder until every <img> inside has loaded (or failed).
export default function Sk({ as: Tag = 'div', className = '', style, children, ornament = true, ...rest }) {
  const ref = useRef(null);
  const [done, setDone] = useState(false);
  const srcKey = useRef(null);

  // Runs after each render but only re-arms when the set of image sources actually changes.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const imgs = [...el.querySelectorAll('img')];
    const key = imgs.map(i => i.getAttribute('src')).join('|');
    if (key === srcKey.current) return;
    srcKey.current = key;
    el._skCleanup && el._skCleanup();
    el._skCleanup = null;
    const check = () => imgs.every(i => i.complete);
    if (!imgs.length || imgs.every(i => i.complete && i.naturalWidth)) { setDone(true); return; }
    setDone(false);
    const onLoad = e => {
      const t = e.target;
      if (e.type === 'load' && !reducedMotion && t.animate && +getComputedStyle(t).opacity > 0.5) {
        t.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 500, easing: 'ease-out' });
      }
      if (e.type === 'error' || check()) setDone(true);
    };
    imgs.forEach(i => { i.addEventListener('load', onLoad); i.addEventListener('error', onLoad); });
    el._skCleanup = () => imgs.forEach(i => { i.removeEventListener('load', onLoad); i.removeEventListener('error', onLoad); });
  });
  useEffect(() => () => ref.current && ref.current._skCleanup && ref.current._skCleanup(), []);

  return (
    <Tag ref={ref} className={`sk ${done ? 'sk--done' : ''} ${className}`} style={style} {...rest}>
      {ornament && !done && <Medallion size={44} dashed className="sk-orn" />}
      {children}
    </Tag>
  );
}
