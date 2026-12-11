import { useEffect, useState } from 'react';

// Width-driven layout switches that CSS alone can't express (different markup per breakpoint).
export default function useViewport() {
  const read = () => ({ vw: window.innerWidth, vh: window.innerHeight });
  const [size, setSize] = useState(read);
  useEffect(() => {
    let raf = 0;
    const onResize = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setSize(s => {
        const n = read();
        return n.vw === s.vw && n.vh === s.vh ? s : n;
      }));
    };
    window.addEventListener('resize', onResize);
    return () => { window.removeEventListener('resize', onResize); cancelAnimationFrame(raf); };
  }, []);
  const { vw, vh } = size;
  return { vw, vh, isMobile: vw < 768, isNarrow: vw < 980, isCompact: vw < 1024 };
}
