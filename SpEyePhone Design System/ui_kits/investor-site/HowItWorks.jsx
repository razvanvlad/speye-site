function HowItWorks() {
  const steps = [
    { n: '01', title: 'Streamer pornește live.', body: 'Cameră, microfon, public. Zero setup.' },
    { n: '02', title: 'Audiența licitează.', body: 'Pentru cadre, pentru moment, pentru control.' },
    { n: '03', title: 'Cel mai mare bid câștigă.', body: 'Vede primul. Vede mai mult. Vede live.' },
  ];
  return (
    <section id="how" className="how">
      <div className="how-head">
        <div className="story-step">05 — CUM FUNCȚIONEAZĂ</div>
        <h2 className="story-headline">Trei pași. Zero fricțiune.</h2>
      </div>
      <div className="how-grid">
        {steps.map((s, i) => (
          <div key={i} className="how-card">
            <div className="how-n">{s.n}</div>
            <div className="how-title">{s.title}</div>
            <div className="how-body">{s.body}</div>
            {i < steps.length - 1 && <div className="how-arrow">→</div>}
          </div>
        ))}
      </div>
    </section>
  );
}
window.HowItWorks = HowItWorks;
