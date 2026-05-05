function Monetization() {
  const stats = [
    { v: '15%', l: 'fee per bid', s: 'Marjă pe fiecare licitație câștigată.' },
    { v: '€2.8B', l: 'TAM live + creator', s: 'Piața globală live + creator economy.' },
    { v: '87M', l: 'utilizatori EU', s: 'Audiență adresabilă în primul an.' },
    { v: '∞', l: 'CAC potential', s: 'Streamerii aduc audiența cu ei.' },
  ];
  return (
    <section id="money" className="money">
      <div className="money-head">
        <div className="story-step">06 — MONETIZARE & SCALARE</div>
        <h2 className="story-headline">Fiecare bid. <span className="gradient-text">Revenue</span>.</h2>
      </div>
      <div className="money-grid">
        {stats.map((s, i) => (
          <div key={i} className="stat">
            <div className="stat-v">{s.v}</div>
            <div className="stat-l">{s.l}</div>
            <div className="stat-s">{s.s}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
window.Monetization = Monetization;
