// Small shared SVG pieces: the arrow, the diamond "medallion" motif and the carved corner ornaments.

export function Arrow({ w = 20, h = 16, stroke = 'currentColor', style }) {
  return (
    <svg width={w} height={h} viewBox="0 0 20 16" fill="none" aria-hidden="true" style={style}>
      <path d="M2.5 8h14M11.5 3l5 5-5 5" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const MED_OUTER = 'M20 2l18 18-18 18L2 20z';
const MED_INNER = 'M20 7L33 20L20 33L7 20ZM29 11L26.5 13.5M29 29L26.5 26.5M11 29L13.5 26.5M11 11L13.5 13.5';

// Double diamond. `dashed` gives the skeleton placeholder look, `check` adds a tick.
export function Medallion({ size = 40, dashed = false, check = false, color = 'var(--accent-ink)', style, ...rest }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true" style={style} {...rest}>
      <path d={MED_OUTER} stroke={color} strokeWidth="1.5" />
      <path d={MED_INNER} stroke={color} strokeWidth="1.5" strokeDasharray={dashed ? '3 3' : undefined} />
      {check && <path d="M15.5 20.3l3 3 6-6.6" strokeLinecap="round" strokeLinejoin="round" stroke={color} strokeWidth="1.5" />}
    </svg>
  );
}

// Big step marker used in the "how we check" timelines.
export function StepMarker({ dot = 'transparent', style }) {
  return (
    <svg width="56" height="56" viewBox="0 0 56 56" aria-hidden="true" style={style}>
      <path d="M28 2L54 28L28 54L2 28ZM28 9L47 28L28 47L9 28ZM41 15L37.5 18.5M41 41L37.5 37.5M15 41L18.5 37.5M15 15L18.5 18.5" fill="none" stroke="var(--accent-ink)" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M28 21.5L34.5 28L28 34.5L21.5 28Z" fill={dot} stroke="var(--accent-ink)" strokeWidth="1.5" strokeLinejoin="round" style={{ transition: 'fill .4s ease' }} />
    </svg>
  );
}

const CORNER = 'M1 40V14L14 1H40M6 40V16L16 6H40M1 31H6M31 1V6M7.5 7.5L11 11M16 12L20 16L16 20L12 16Z';

// Four carved corners, positioned inside a relatively positioned box.
export function Corners({ size = 28, inset = 10, className = '', style }) {
  const pos = [
    { left: inset, top: inset, rot: 0 },
    { right: inset, top: inset, rot: 90 },
    { right: inset, bottom: inset, rot: 180 },
    { left: inset, bottom: inset, rot: 270 }
  ];
  return pos.map(({ rot, ...p }, i) => (
    <svg key={i} className={className} viewBox="0 0 40 40" fill="none" aria-hidden="true"
      style={{ position: 'absolute', width: size, height: size, transform: rot ? `rotate(${rot}deg)` : undefined, ...p, ...style }}>
      <path d={CORNER} strokeLinejoin="round" stroke="#14503F" strokeWidth="1.5" />
    </svg>
  ));
}

const ARCH = 'M0 100V34C0 16 20 7 36 4C43 3 47 1.5 50 0C53 1.5 57 3 64 4C80 7 100 16 100 34V100Z';

// Two arch outlines (solid + dashed) drawn around an arch-clipped portrait.
export function ArchOutlines({ gap = 5 }) {
  return (
    <>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" className="arch-line">
        <path d={ARCH} fill="none" stroke="var(--accent-ink)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
      </svg>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" className="arch-line"
        style={{ inset: gap, width: `calc(100% - ${gap * 2}px)`, height: `calc(100% - ${gap * 2}px)` }}>
        <path d={ARCH} fill="none" stroke="var(--accent-ink)" strokeWidth="1.5" strokeDasharray="4 4" vectorEffect="non-scaling-stroke" />
      </svg>
    </>
  );
}

// Clip path referenced as url(#hj-arch); rendered once in App.
export function ArchClipDef() {
  return (
    <svg width="0" height="0" aria-hidden="true" style={{ position: 'absolute' }}>
      <defs>
        <clipPath id="hj-arch" clipPathUnits="objectBoundingBox">
          <path d="M0,1 V0.34 C0,0.16 0.2,0.07 0.36,0.04 C0.43,0.03 0.47,0.015 0.5,0 C0.53,0.015 0.57,0.03 0.64,0.04 C0.8,0.07 1,0.16 1,0.34 V1 Z" />
        </clipPath>
      </defs>
    </svg>
  );
}

export function Underline({ svgRef }) {
  return (
    <svg ref={svgRef} viewBox="0 0 200 14" preserveAspectRatio="none" aria-hidden="true" className="hero-underline">
      <path d="M2 8 C 50 2, 130 2, 198 8" fill="none" stroke="#FF9A52" strokeWidth="3" strokeDasharray="9 7" strokeLinecap="round" />
    </svg>
  );
}
