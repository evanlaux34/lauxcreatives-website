/* global React */
// Dark menu: logo left, links right, cream Inquire button (matches the approved dark hero).
function Nav({ current, onNav }) {
  const items = ['Home', 'Portfolio', 'About', 'Investment'];
  const { isMobile } = window.useViewport();
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => { if (!isMobile) setOpen(false); }, [isMobile]);

  const go = (s) => { setOpen(false); onNav(s); };
  // Real URL for each screen (crawlable / openable in a new tab); normal clicks navigate instantly.
  const pathFor = (s) => (window.LC_pathForScreen ? window.LC_pathForScreen(s) : (s === 'Home' ? '/' : '/' + s.toLowerCase()));
  const linkClick = (s) => (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button === 1) return; // allow open-in-new-tab
    e.preventDefault();
    go(s);
  };

  const linkStyle = (active, extra) => ({
    fontFamily: 'var(--font-label)', fontSize: '11px', letterSpacing: '0.24em',
    textTransform: 'uppercase', cursor: 'pointer',
    color: active ? 'var(--lc-accent)' : 'rgba(242,234,212,0.72)',
    borderBottom: active ? '1px solid var(--lc-accent)' : '1px solid transparent',
    paddingBottom: '3px', transition: 'color var(--dur-fast) var(--ease-soft)',
    ...extra,
  });
  const ctaStyle = {
    fontFamily: 'var(--font-label)', fontSize: '10.5px', letterSpacing: '0.22em', textTransform: 'uppercase',
    padding: '8px 18px', background: 'var(--lc-paper-text)', color: '#1B1813', cursor: 'pointer', display: 'inline-block',
  };

  return (
    <header style={{
      position: 'sticky', top: 'env(safe-area-inset-top, 0px)', zIndex: 30,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: isMobile ? '12px 18px' : '16px 46px',
      background: '#1B1813',
      borderBottom: '1px solid rgba(242,234,212,0.1)',
    }}>
      <a href={pathFor('Home')} onClick={linkClick('Home')} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
        <img src="/assets/logos/lockup-paper.png" alt="Laux Creatives" style={{ height: isMobile ? '36px' : '46px', width: 'auto', display: 'block' }} />
      </a>

      {isMobile ? (
        <React.Fragment>
          <button
            aria-label="Menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '8px', display: 'flex', flexDirection: 'column', gap: '5px', margin: '-8px -8px -8px 0' }}
          >
            {[0, 1, 2].map((i) => (
              <span key={i} style={{
                display: 'block', width: '24px', height: '1.5px', background: 'var(--lc-paper-text)',
                transition: 'transform var(--dur-fast) var(--ease-soft), opacity var(--dur-fast) var(--ease-soft)',
                transform: open ? (i === 0 ? 'translateY(6.5px) rotate(45deg)' : i === 2 ? 'translateY(-6.5px) rotate(-45deg)' : 'none') : 'none',
                opacity: open && i === 1 ? 0 : 1,
              }} />
            ))}
          </button>

          {open && (
            <div style={{
              position: 'absolute', top: '100%', left: 0, right: 0,
              background: '#1B1813', borderBottom: '1px solid rgba(242,234,212,0.12)',
              boxShadow: '0 18px 30px rgba(0,0,0,0.35)',
              display: 'flex', flexDirection: 'column', gap: '4px', padding: '14px 18px 24px',
            }}>
              {items.map((it) => (
                <a key={it} className="lc-navlink" href={pathFor(it)} onClick={linkClick(it)} style={linkStyle(current === it, {
                  padding: '12px 0', borderBottom: '1px solid rgba(242,234,212,0.12)', fontSize: '13px',
                })}>{it}</a>
              ))}
              <div style={{ marginTop: '18px' }}>
                <a href={pathFor('Contact')} onClick={linkClick('Contact')} style={{ ...ctaStyle, padding: '12px 22px', fontSize: '11px' }}>Inquire</a>
              </div>
            </div>
          )}
        </React.Fragment>
      ) : (
        <nav style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
          {items.map((it) => (
            <a key={it} className="lc-navlink" href={pathFor(it)} onClick={linkClick(it)} style={linkStyle(current === it)}>{it}</a>
          ))}
          <a href={pathFor('Contact')} onClick={linkClick('Contact')} style={ctaStyle}>Inquire</a>
        </nav>
      )}
    </header>
  );
}

window.Nav = Nav;
