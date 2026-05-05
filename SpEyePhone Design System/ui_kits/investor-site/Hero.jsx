function Hero() {
  return (
    <section className="hero">
      {/* Particle starfield */}
      <div className="starfield" aria-hidden="true">
        {Array.from({ length: 60 }).map((_, i) => (
          <span key={i} className="star" style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 6}s`,
            animationDuration: `${4 + Math.random() * 6}s`,
            opacity: 0.2 + Math.random() * 0.6,
          }} />
        ))}
      </div>

      <div className="hero-inner">
        <div className="hero-eye" aria-hidden="true">
          <div className="eye-glow" />
          <img src="../../assets/logo-eye-mark.jpeg" alt="" />
        </div>

        <div className="hero-overline">SPEYEPHONE — INVESTOR PREVIEW · 2026</div>

        <h1 className="hero-title">
          <span className="line line-1">Nu construim o aplicație.</span>
          <span className="line line-2">Construim o nouă <span className="gradient-text">piață</span>.</span>
        </h1>

        <p className="hero-sub">Live. Bidding. Control. O singură categorie. Un singur produs.</p>

        <div className="hero-ctas">
          <button className="btn btn-primary">Acces privat <span style={{marginLeft:6}}>→</span></button>
          <button className="btn btn-secondary">Vezi viziunea</button>
        </div>

        <div className="hero-scroll-hint">
          <span>SCROLL</span>
          <span className="hint-line" />
        </div>
      </div>
    </section>
  );
}
window.Hero = Hero;
