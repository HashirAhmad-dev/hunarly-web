import { useEffect, useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import HButton from './HButton.jsx';
import { clamp } from '../lib/motion.js';

gsap.registerPlugin(ScrollTrigger);

const N = 84; // frames per sequence
const frameSrc = (mobile, i) => `/window/${mobile ? 'frames-mobile' : 'frames-desktop'}/win_${String(i).padStart(3, '0')}.webp`;

const LINE = (
  <>Every piece comes from a person you can <span className="lime">name,</span> in a workshop you could <span className="lime">visit.</span></>
);

/**
 * Scroll-scrubbed image sequence: the camera pushes through a carved window into a workshop.
 * The stage is pinned for 3 screen heights; scroll progress picks a frame which is drawn to a canvas.
 * Desktop frames are portrait, so the empty sides get a blurred, tinted extension of the frame edge.
 */
export default function WindowSequence({ vw, vh, isMobile }) {
  const secRef = useRef(null), stageRef = useRef(null), canvasRef = useRef(null), pushRef = useRef(null),
    loopRef = useRef(null), textRef = useRef(null), skelRef = useRef(null);
  const W = useRef(null);

  // ---------- drawing ----------
  const hideSkeleton = () => { const sk = skelRef.current; if (sk) { sk.classList.add('sk--done'); sk.style.opacity = '0'; } };

  const draw = () => {
    const S = W.current, cv = canvasRef.current;
    if (!S || !cv) return;
    if (S.video) {
      const v = S.video;
      if (v.duration) { try { v.currentTime = S.p * (v.duration - 0.05); } catch (e) { /* seeking not ready */ } }
      return;
    }
    let pick = -1;
    for (let i = S.idx; i >= 0; i--) if (S.ok[i]) { pick = i; break; }
    if (pick === S.shown) return;
    const img = pick >= 0 ? S.frames[pick] : (S.start.complete && S.start.naturalWidth ? S.start : null);
    if (!img) return;
    S.shown = pick;
    const ctx = S.ctx, w = cv.width, h = cv.height, iw = img.naturalWidth, ih = img.naturalHeight;
    if (!w || !h || !iw) return;
    const dpr = S.dpr || 1, k = S.k || 0;
    let s = S.mobile ? Math.max(w / iw, h / ih) : h / ih;
    const s1 = Math.min(w / iw, h * 0.7 / (0.86 * ih));
    if (k > 0 && s1 < s) s = s + (s1 - s) * k;
    const dw = iw * s, dh = ih * s, dx = (w - dw) / 2;
    const dy = (h - dh) / 2 * (1 - k);
    ctx.fillStyle = '#10271F';
    ctx.fillRect(0, 0, w, h);
    if (dw < w - 1) {
      // Side fill: squash a strip of the frame edge down to a few pixels, then stretch it (cheap blur).
      const mid = S.mid || (S.mid = document.createElement('canvas')), tiny = S.tiny || (S.tiny = document.createElement('canvas'));
      mid.width = 8; mid.height = 96; tiny.width = 1; tiny.height = 24;
      const mx = mid.getContext('2d'), tx = tiny.getContext('2d');
      mx.imageSmoothingQuality = 'high'; tx.imageSmoothingQuality = 'high';
      ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
      const strip = Math.min(48, iw), y0 = Math.max(0, dy), y1 = Math.min(h, dy + dh);
      const side = (srcX, x0, x1, outer, inner) => {
        if (x1 - x0 < 1) return;
        mx.clearRect(0, 0, 8, 96); mx.drawImage(img, srcX, 0, strip, ih, 0, 0, 8, 96);
        tx.clearRect(0, 0, 1, 24); tx.drawImage(mid, 0, 0, 8, 96, 0, 0, 1, 24);
        ctx.drawImage(tiny, 0, 0, 1, 24, x0, y0, x1 - x0, y1 - y0);
        const g = ctx.createLinearGradient(outer, 0, inner, 0);
        g.addColorStop(0, 'rgba(16,39,31,.9)'); g.addColorStop(0.55, 'rgba(16,39,31,.62)'); g.addColorStop(1, 'rgba(16,39,31,.38)');
        ctx.fillStyle = g; ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
      };
      side(0, 0, Math.ceil(dx), 0, dx);
      side(iw - strip, Math.floor(dx + dw), w, w, dx + dw);
      ctx.save(); ctx.shadowColor = 'rgba(6,16,12,.6)'; ctx.shadowBlur = 60 * dpr; ctx.fillStyle = '#10271F'; ctx.fillRect(dx, y0, dw, y1 - y0); ctx.restore();
    }
    ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, dx, dy, dw, dh);
    if (!S.drawn) { S.drawn = true; hideSkeleton(); }
  };

  const queue = force => {
    const S = W.current;
    if (!S) return;
    if (force) S.shown = -2;
    if (S.rafPending) return;
    S.rafPending = true;
    S.raf = requestAnimationFrame(() => { S.rafPending = false; draw(); });
  };

  const resize = () => {
    const S = W.current, cv = canvasRef.current, stage = stageRef.current;
    if (!S || !cv || !stage) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = Math.round(stage.clientWidth * dpr);
    cv.height = Math.round(stage.clientHeight * dpr);
    S.dpr = dpr;
    S.bottomMode = S.mobile || (stage.clientWidth - stage.clientHeight * 9 / 16) / 2 < 260;
    queue(true);
  };

  // p: 0..1 scroll progress through the pinned section.
  const setProgress = p => {
    const S = W.current;
    if (!S) return;
    S.p = p;
    const i = Math.min(N - 1, Math.round(p * (N - 1)));
    if (i !== S.idx || S.video) { S.idx = i; queue(); }
    const k = S.bottomMode && !S.video ? clamp((p - 0.8) / 0.12) : 0;
    if (Math.abs(k - S.k) > 0.002) { S.k = k; queue(true); }
    const t = textRef.current;
    if (t) {
      const o = clamp((p - 0.8) / 0.12);
      t.style.opacity = o.toFixed(3);
      t.style.transform = `translateY(${((1 - o) * 28).toFixed(1)}px)`;
      t.style.pointerEvents = o > 0.6 ? 'auto' : 'none';
    }
    const lp = loopRef.current;
    if (lp) {
      if (p >= 0.99 && !S.loopOn) {
        S.loopOn = true; clearTimeout(S.pauseT);
        if (!lp.getAttribute('src')) lp.src = '/window/window-loop.mp4';
        lp.muted = true;
        const pr = lp.play && lp.play();
        pr && pr.catch && pr.catch(() => {});
        lp.style.opacity = '1';
      } else if (p < 0.97 && S.loopOn) {
        S.loopOn = false; lp.style.opacity = '0';
        S.pauseT = setTimeout(() => lp.pause && lp.pause(), 520);
      }
    }
  };

  // No canvas or frames failed: scrub a video instead.
  const fallbackToVideo = () => {
    const S = W.current, v = pushRef.current;
    if (!S || !v) return;
    S.video = v; v.style.display = 'block';
    v.src = S.mobile ? '/window/window-push-mobile.mp4' : '/window/window-push.mp4';
    v.load && v.load();
    v.addEventListener('loadeddata', hideSkeleton, { once: true });
    queue(true);
  };

  // ---------- setup / teardown (re-run when crossing the mobile breakpoint) ----------
  useLayoutEffect(() => {
    const sec = secRef.current, stage = stageRef.current, cv = canvasRef.current;
    if (!sec || !stage || !cv) return;
    const mobile = window.innerWidth < 768;
    const S = W.current = { mobile, frames: [], ok: [], idx: 0, shown: -2, p: 0, k: 0, loopOn: false, dead: false };
    const sk = skelRef.current;
    if (sk) { sk.classList.remove('sk--done'); sk.style.opacity = ''; }

    S.ctx = cv.getContext ? cv.getContext('2d') : null;
    S.start = new Image();
    S.start.onload = () => queue(true);
    S.start.src = '/window/window-start.jpg';

    // Load frame 0 first, then 6 parallel workers walk through the rest in order.
    const load = (i, next) => {
      if (S.dead || i >= N) return;
      const im = new Image();
      im.decoding = 'async';
      im.onload = () => { if (S.dead) return; S.ok[i] = true; if (i <= S.idx && i > S.shown) queue(); next && next(); };
      im.onerror = () => { if (S.dead) return; if (i === 0) fallbackToVideo(); else next && next(); };
      S.frames[i] = im;
      im.src = frameSrc(mobile, i);
    };
    if (!S.ctx) fallbackToVideo();
    else {
      let ptr = 1;
      const worker = () => { if (ptr < N) load(ptr++, worker); };
      load(0, () => { for (let k = 0; k < 6; k++) worker(); });
    }
    resize();

    const o = { p: 0 };
    S.tween = gsap.to(o, {
      p: 1, ease: 'none', onUpdate: () => setProgress(o.p),
      scrollTrigger: { trigger: stage, start: 'top top', end: '+=300%', pin: true, scrub: 0.5, anticipatePin: 1, invalidateOnRefresh: true }
    });
    const refresh = () => !S.dead && ScrollTrigger.refresh();
    requestAnimationFrame(refresh);
    document.fonts && document.fonts.ready.then(refresh);
    setProgress(0);

    return () => {
      S.dead = true;
      if (S.tween) { S.tween.scrollTrigger && S.tween.scrollTrigger.kill(true); S.tween.kill(); }
      cancelAnimationFrame(S.raf); clearTimeout(S.pauseT);
      S.frames.forEach(im => { if (im) im.onload = im.onerror = null; });
      const lp = loopRef.current; lp && lp.pause && lp.pause();
      W.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isMobile]);

  // ScrollTrigger re-measures on resize by itself; the canvas just needs its backing size updated.
  useEffect(() => { resize(); }, [vw, vh]); // eslint-disable-line react-hooks/exhaustive-deps

  // Text sits in the side gutter when there's room, otherwise over a gradient at the bottom.
  const side = (vw - vh * 9 / 16) / 2;
  const useSide = !isMobile && side >= 260;
  const textStyle = useSide
    ? { right: 'auto', top: 0, width: Math.floor(side), justifyContent: 'center', padding: '0 clamp(24px,3vw,56px)', background: 'transparent' }
    : { right: 0, top: 'auto', width: 'auto', justifyContent: 'flex-end', padding: '72px clamp(18px,5vw,40px) clamp(28px,5vh,48px)', background: 'linear-gradient(to top,rgba(16,39,31,.96) 0%,rgba(20,80,63,.82) 55%,rgba(20,80,63,0) 100%)' };
  const fit = isMobile ? 'cover' : 'contain';

  return (
    <section ref={secRef} aria-label="Inside a maker's workshop" className="win">
      <div ref={stageRef} className="win-stage">
        <div ref={skelRef} aria-hidden="true" className="sk sk--dark win-skel">
          <svg aria-hidden="true" width="96" height="150" viewBox="0 0 100 156" fill="none" style={{ opacity: 0.6 }}>
            <path d="M2 154V52C2 24 30 10 50 2C70 10 98 24 98 52V154Z" stroke="#C8EC62" strokeWidth="1.5" />
            <path d="M12 154V56C12 34 34 22 50 14C66 22 88 34 88 56V154Z" stroke="#C8EC62" strokeWidth="1.5" strokeDasharray="4 4" />
          </svg>
        </div>
        <canvas ref={canvasRef} role="img" aria-label="Through a carved window: a maker holds up a finished embroidered cushion" className="win-layer" />
        <video ref={pushRef} muted playsInline preload="auto" aria-hidden="true" className="win-layer" style={{ objectFit: fit, display: 'none' }} />
        <video ref={loopRef} muted loop playsInline preload="none" aria-hidden="true" className="win-layer win-loop" style={{ objectFit: fit }} />
        <div ref={textRef} className="win-text" style={textStyle}>
          <p className="win-line" style={{ fontSize: useSide ? 'clamp(24px,2.4vw,46px)' : 'clamp(26px,7vw,40px)' }}>{LINE}</p>
          <HButton label="Shop the makers" href="#/shop" variant="lime" shape="arch" arrow outline="#C8EC62" />
        </div>
      </div>
    </section>
  );
}

// Reduced-motion version: a still of the final frame beside the line.
export function WindowStill() {
  return (
    <section aria-label="Inside a maker's workshop" className="win-still">
      <div className="container win-still-grid">
        <div className="stack-24" style={{ alignItems: 'flex-start' }}>
          <p className="win-line" style={{ fontSize: 'clamp(30px,3.6vw,56px)' }}>{LINE}</p>
          <HButton label="Shop the makers" href="#/shop" variant="lime" shape="arch" arrow outline="#C8EC62" />
        </div>
        <img src="/window/window-end.jpg" alt="Through a carved window: a maker holds up a finished embroidered cushion" />
      </div>
    </section>
  );
}
