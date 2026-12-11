import HButton from './HButton.jsx';
import { Medallion } from './Icons.jsx';

function Minus({ s = 12 }) { return <svg width={s} height={s} viewBox="0 0 14 14" aria-hidden="true"><path d="M2 7h10" stroke="currentColor" strokeWidth="1.5" /></svg>; }
function Plus({ s = 12 }) { return <svg width={s} height={s} viewBox="0 0 14 14" aria-hidden="true"><path d="M2 7h10M7 2v10" stroke="currentColor" strokeWidth="1.5" /></svg>; }
export { Minus, Plus };

export default function CartDrawer({ open, onClose, items, subtotal, setQty }) {
  const empty = items.length === 0;
  return (
    <>
      <div className={`scrim ${open ? 'is-open' : ''}`} onClick={onClose} aria-hidden="true" />
      <aside data-lenis-prevent="true" aria-label="Cart" aria-hidden={!open} inert={open ? undefined : ''} className={`drawer ${open ? 'is-open' : ''}`}>
        <div className="drawer-head">
          <h2>Your cart</h2>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close cart">
            <svg width="18" height="18" viewBox="0 0 22 22" fill="none" aria-hidden="true"><path d="M5 5l12 12M17 5L5 17" stroke="currentColor" strokeWidth="1.5" /></svg>
          </button>
        </div>
        <div className="drawer-body">
          {empty ? (
            <div className="drawer-empty">
              <Medallion size={64} dashed />
              <p className="strong">Your cart is empty.</p>
              <p className="muted">The makers are still working. Have a look around the shop.</p>
              <HButton label="Go to the shop" href="#/shop" variant="ghost" size="sm" />
            </div>
          ) : (
            <ul className="drawer-list">
              {items.map(it => (
                <li key={it.id} className="dash-bottom">
                  <img src={it.img} alt="" />
                  <div className="drawer-item">
                    <a href={it.href}>{it.name}</a>
                    <span className="muted small">{it.makerName}</span>
                    <div className="drawer-item-row">
                      <div className="stepper stepper--sm">
                        <button type="button" onClick={() => setQty(it.id, it.qty - 1)} aria-label={it.qty > 1 ? `One fewer ${it.name}` : `Remove ${it.name}`}><Minus /></button>
                        <span>{it.qty}</span>
                        <button type="button" onClick={() => setQty(it.id, it.qty + 1)} aria-label={`One more ${it.name}`}><Plus /></button>
                      </div>
                      <strong className="nowrap">{it.lineTotal}</strong>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="drawer-foot dash-top">
          <div className="subtotal"><span>Subtotal</span><span>{subtotal}</span></div>
          <p className="muted small" style={{ margin: '6px 0 16px' }}>Sample prices. Delivery is calculated at checkout and free on larger orders.</p>
          <HButton label="Go to checkout" href="#/checkout" disabled={empty} arrow full />
        </div>
      </aside>
    </>
  );
}
