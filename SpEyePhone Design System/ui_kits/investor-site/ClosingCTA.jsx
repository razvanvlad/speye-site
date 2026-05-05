function ClosingCTA() {
  const [email, setEmail] = React.useState('');
  const [sent, setSent] = React.useState(false);
  return (
    <section id="cta" className="closing">
      <div className="closing-glow" aria-hidden="true" />
      <div className="closing-inner">
        <div className="story-step">07 — VIZIUNE</div>
        <h2 className="closing-headline">
          Viitorul nu va mai fi privit.<br/>
          Va fi trăit <span className="gradient-text">LIVE</span>.
        </h2>
        <p className="closing-sub">Runda privată este deschisă pentru un număr limitat de parteneri strategici.</p>

        {!sent ? (
          <form className="closing-form" onSubmit={(e) => { e.preventDefault(); if (email) setSent(true); }}>
            <input
              type="email" required placeholder="email@fund.com"
              className="closing-input" value={email} onChange={(e) => setEmail(e.target.value)}
            />
            <button type="submit" className="btn btn-primary">Acces privat →</button>
          </form>
        ) : (
          <div className="closing-thanks">
            <div className="check">✓</div>
            Mulțumim. Vă vom contacta în 24h.
          </div>
        )}

        <div className="closing-meta">
          <span>founders@speyephone.com</span>
          <span>·</span>
          <span>București · Berlin · London</span>
        </div>
      </div>
    </section>
  );
}
window.ClosingCTA = ClosingCTA;
