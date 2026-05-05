// A single iPhone frame with a fake screen rendered inside
function PhoneFrame({ children, glow }) {
  return (
    <div className="phone" style={glow ? { '--phone-glow': glow } : undefined}>
      <div className="phone-glow" aria-hidden="true" />
      <div className="phone-body">
        <div className="phone-notch" />
        <div className="phone-screen">{children}</div>
      </div>
    </div>
  );
}

// SCREEN 1 — LIVE broadcast
function LiveScreen() {
  return (
    <div className="scr scr-live">
      <div className="scr-bg-live" />
      <div className="scr-top">
        <span className="badge-live"><span className="dot" />LIVE</span>
        <span className="viewers">12.4K</span>
      </div>
      <div className="scr-spacer" />
      <div className="scr-caption">
        <div className="caption-name">@maria.live</div>
        <div className="caption-text">Concert privat · București</div>
      </div>
      <div className="scr-actions">
        <div className="action-pill">♥ 8.2K</div>
        <div className="action-pill">💬 312</div>
        <div className="action-pill bid">⚡ Bid</div>
      </div>
    </div>
  );
}

// SCREEN 2 — BIDDING
function BiddingScreen() {
  return (
    <div className="scr scr-bid">
      <div className="scr-top">
        <span className="badge-soft">BIDDING</span>
        <span className="timer">00:14</span>
      </div>
      <div className="bid-stack">
        <div className="bid-row top"><span>0xCipher</span><span>€ 1,420</span></div>
        <div className="bid-row"><span>@anna_v</span><span>€ 1,180</span></div>
        <div className="bid-row"><span>@kova</span><span>€ 980</span></div>
        <div className="bid-row dim"><span>@ralu</span><span>€ 720</span></div>
      </div>
      <div className="bid-cta">
        <div className="bid-amount">€ 1,500</div>
        <div className="bid-btn">Place bid →</div>
      </div>
    </div>
  );
}

// SCREEN 3 — CONTROL
function ControlScreen() {
  return (
    <div className="scr scr-ctrl">
      <div className="scr-top">
        <span className="badge-soft">CONTROL</span>
        <span className="cam-count">3 cams</span>
      </div>
      <div className="cam-grid">
        <div className="cam active"><span>CAM 01</span></div>
        <div className="cam"><span>CAM 02</span></div>
        <div className="cam"><span>CAM 03</span></div>
        <div className="cam"><span>CAM 04</span></div>
      </div>
      <div className="ctrl-sliders">
        <div className="slider"><span>VOL</span><div className="track"><div className="fill" style={{width:'62%'}} /></div></div>
        <div className="slider"><span>FX</span><div className="track"><div className="fill" style={{width:'28%'}} /></div></div>
      </div>
    </div>
  );
}

function ProductShowcase() {
  const [active, setActive] = React.useState(0);
  const screens = [
    { label: 'Live', el: <LiveScreen />, glow: 'rgba(255,62,165,0.55)' },
    { label: 'Bidding', el: <BiddingScreen />, glow: 'rgba(122,60,255,0.55)' },
    { label: 'Control', el: <ControlScreen />, glow: 'rgba(74,214,255,0.55)' },
  ];
  return (
    <section id="product" className="showcase">
      <div className="showcase-head">
        <div className="story-step">04 — PRODUS</div>
        <h2 className="story-headline">Un produs. Trei moduri.</h2>
        <p className="story-body">Live broadcast. Bidding în timp real. Control complet asupra emisiei.</p>
      </div>

      <div className="showcase-tabs">
        {screens.map((s, i) => (
          <button key={i} className={`tab ${active === i ? 'active' : ''}`} onClick={() => setActive(i)}>
            {s.label}
          </button>
        ))}
      </div>

      <div className="showcase-stage">
        {screens.map((s, i) => (
          <div key={i} className={`phone-wrap ${active === i ? 'active' : ''}`}>
            <PhoneFrame glow={s.glow}>{s.el}</PhoneFrame>
          </div>
        ))}
      </div>
    </section>
  );
}
window.ProductShowcase = ProductShowcase;
window.PhoneFrame = PhoneFrame;
