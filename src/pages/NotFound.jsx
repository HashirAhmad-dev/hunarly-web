import HButton from '../components/HButton.jsx';

export default function NotFound() {
  return (
    <section aria-labelledby="nf-h" className="page-top nf">
      <div className="container container--narrow split split--320" style={{ gap: 'clamp(32px,5vw,72px)' }}>
        <img src="/img/empty-basket.webp" alt="An empty woven basket with a blank tag" className="nf-img" />
        <div className="stack-18" style={{ alignItems: 'flex-start' }}>
          <span className="nf-code">404</span>
          <h1 id="nf-h" className="h-display" style={{ fontSize: 'clamp(30px,3.8vw,52px)', lineHeight: 1.06 }}>This page isn't on the shelf.</h1>
          <p className="muted" style={{ maxWidth: '40ch' }}>The link may be old, or the page has moved. The makers are still where you left them.</p>
          <div className="hero-ctas" style={{ gap: 18 }}>
            <HButton label="Back to home" href="#/" arrow />
            <HButton label="Go to the shop" href="#/shop" variant="ghost" />
          </div>
        </div>
      </div>
    </section>
  );
}
