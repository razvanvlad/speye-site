function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <span className="gradient-text" style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 16, letterSpacing: '-0.02em' }}>SpEyePhone</span>
          <span className="footer-tag">SEE EVERYTHING. ANYWHERE. <span style={{color:'#ff3ea5'}}>LIVE.</span></span>
        </div>
        <div className="footer-meta">
          <span>© 2026 SpEyePhone</span>
          <span>·</span>
          <span>Confidential · Investor Material</span>
        </div>
      </div>
    </footer>
  );
}
window.Footer = Footer;
