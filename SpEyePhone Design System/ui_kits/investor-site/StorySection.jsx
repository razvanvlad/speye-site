function StorySection({ id, step, eyebrow, headline, accent, body, align = 'left' }) {
  const ref = React.useRef(null);
  const [vis, setVis] = React.useState(false);
  React.useEffect(() => {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) setVis(true); });
    }, { threshold: 0.3 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id={id} ref={ref} className={`story story-${align} ${vis ? 'vis' : ''}`}>
      <div className="story-inner">
        <div className="story-step">{step}</div>
        <div className="story-eyebrow">{eyebrow}</div>
        <h2 className="story-headline">
          {headline}
          {accent && <> <span className="gradient-text">{accent}</span></>}
        </h2>
        {body && <p className="story-body">{body}</p>}
      </div>
    </section>
  );
}
window.StorySection = StorySection;
