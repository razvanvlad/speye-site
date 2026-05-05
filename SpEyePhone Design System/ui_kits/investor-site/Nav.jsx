function Nav() {
  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navStyle = {
    position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
    height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '0 32px',
    background: scrolled ? 'rgba(5,6,13,0.7)' : 'transparent',
    backdropFilter: scrolled ? 'blur(20px)' : 'none',
    borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : '1px solid transparent',
    transition: 'all 400ms cubic-bezier(.22,.61,.36,1)',
    opacity: scrolled ? 1 : 0,
    pointerEvents: scrolled ? 'auto' : 'none',
  };
  const linkStyle = {
    color: 'rgba(255,255,255,0.7)', fontSize: 14, fontWeight: 500,
    textDecoration: 'none', cursor: 'pointer', transition: 'color 200ms',
  };

  return (
    <nav style={navStyle}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <span className="gradient-text" style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 18, letterSpacing: '-0.02em' }}>SpEyePhone</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
        <a href="#problem" style={linkStyle}>Viziune</a>
        <a href="#product" style={linkStyle}>Produs</a>
        <a href="#money" style={linkStyle}>Monetizare</a>
        <a href="#cta" style={linkStyle}>Contact</a>
        <button className="btn btn-primary-sm">Acces privat</button>
      </div>
    </nav>
  );
}
window.Nav = Nav;
