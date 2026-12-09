/* global React */
// Shared page pieces: section headings, offer grids, steps, FAQs, quotes, closing CTA, reviews.
// Styles live in site.css (lc-* and rv-* classes).
const { Eyebrow } = window.LauxCreativesDesignSystem_2042c0;

// Client reviews, word for word. `quote` (optional) is a shorter excerpt shown by default.
const REVIEWS = [
  { name: 'George L.', text: 'Evan understood my vision for how I wanted my wedding photos to feel and he executed it beautifully. Super chill and easy-going, and willing to be creative in the unexpected moments!' },
  { name: 'Alexsa S.', quote: 'He has a great eye for detail and clearly knows what he’s doing, but he also listens well and makes sure you feel confident throughout. … I had a specific style I was looking for and he got it exactly right!', text: 'Working with Evan was such a great experience from start to finish. He’s incredibly professional but also super easygoing, which makes the whole process feel comfortable and natural. He has a great eye for detail and clearly knows what he’s doing, but he also listens well and makes sure you feel confident throughout. Communication was smooth, everything felt well-organized, and he created a really relaxed environment. You can tell he genuinely cares about his work and the people he’s working with. I’d absolutely recommend him to anyone looking for a talented photographer. I had a specific style I was looking for and he got it exactly right!' },
  { name: 'Lizeth Z.', quote: 'Both Evan and Alexis were punctual, professional, easygoing, and adaptable, which made working with them such a pleasure. … We\'re grateful to have these memories to look back on for years to come and would absolutely work with Laux Creatives again!', text: 'We had the pleasure of working with Evan for our engagement photos, elopement, and wedding day photography and videography. Throughout the entire experience, communication was great. He was receptive to feedback, listened to our wish list, and was incredibly accommodating. Both Evan and Alexis were punctual, professional, easygoing, and adaptable, which made working with them such a pleasure. They made us feel comfortable in front of the camera and offered guidance with posing along the way. We loved having so many special moments captured throughout our wedding journey. Our wedding video captured the emotions of the day beautifully, and the interviews were such a fun surprise that made it even more personal. We truly appreciated their time, effort, and flexibility throughout the entire process. We\'re grateful to have these memories to look back on for years to come and would absolutely work with Laux Creatives again!' },
  { name: 'Cora L.', text: 'I had a really great experience with Evan. He is really accommodating and makes you feel so confident/ comfortable. His work speaks for itself and I don’t think there are a lot of wedding photographers out there that can offer this style and quality of photo. A great energy and person to have on your wedding day!' },
];
const reviewBy = (name) => REVIEWS.find((r) => r.name === name);

// Internal link that works as a real <a href> and navigates instantly on a normal click.
function NavLink({ screen, onNav, className, children, style }) {
  const href = window.LC_pathForScreen ? window.LC_pathForScreen(screen) : (screen === 'Home' ? '/' : '/' + screen.toLowerCase());
  const click = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button === 1) return;
    e.preventDefault();
    onNav && onNav(screen);
  };
  return <a href={href} onClick={click} className={className} style={style}>{children}</a>;
}

function TextLink({ screen, onNav, children }) {
  return <NavLink screen={screen} onNav={onNav} className="lc-link">{children}</NavLink>;
}

// Eyebrow + heading (+ optional intro paragraph).
function SecHead({ eyebrow, title, level = 2, center, intro, dark }) {
  const T = 'h' + level;
  return (
    <div className={center ? 'lc-center' : undefined}>
      {eyebrow ? <Eyebrow tone="accent" style={{ marginBottom: '16px' }}>{eyebrow}</Eyebrow> : null}
      <T className={'lc-h' + level + (dark ? ' lc-on-dark' : '')}>{title}</T>
      {intro ? <p className={'lc-p' + (dark ? ' lc-on-dark' : '')}>{intro}</p> : null}
    </div>
  );
}

// Grid of offerings: [{ title, text, link: { label, screen } }]
function OfferGrid({ items, cols = 3, onNav }) {
  return (
    <div className={'lc-grid lc-g' + cols}>
      {items.map((it) => (
        <div key={it.title} className="lc-item">
          <h3 className="lc-h3">{it.title}</h3>
          <p>{it.text}</p>
          {it.link ? <div style={{ marginTop: '14px' }}><TextLink screen={it.link.screen} onNav={onNav}>{it.link.label} &rarr;</TextLink></div> : null}
        </div>
      ))}
    </div>
  );
}

// What we offer: names only, grouped into two rows (weddings, then sessions). Used on Home and About.
const OFFER_NAMES = [
  ['Weddings', 'Wedding Videography', 'Engagements', 'Courthouse & Micro Weddings'],
  ['Family', 'Portraits', 'Maternity'],
];
function WhatWeOffer({ onNav }) {
  return (
    <section className="lc-sec">
      <div className="lc-wrap">
        <SecHead center eyebrow="What We Offer" title="Photography and Video for Weddings, Families, and Everything Between" />
        <div className="lc-offers">
          {OFFER_NAMES.map((row, i) => (
            <ul key={i} className="lc-offer-row">
              {row.map((name) => <li key={name}>{name}</li>)}
            </ul>
          ))}
        </div>
        <div className="lc-center" style={{ marginTop: '40px' }}><TextLink screen="Investment" onNav={onNav}>See packages and prices &rarr;</TextLink></div>
      </div>
    </section>
  );
}

// Numbered steps.
function Steps({ items }) {
  return (
    <ol className={'lc-steps lc-steps-' + items.length}>
      {items.map((t, i) => (
        <li key={i}>
          <span className="lc-step-n">{(i < 9 ? '0' : '') + (i + 1)}</span>
          <p>{t}</p>
        </li>
      ))}
    </ol>
  );
}

// Questions and answers, open/close in place. Questions are real headings for search.
function FAQ({ items, center }) {
  return (
    <div className={'lc-faq' + (center ? ' lc-faq-center' : '')}>
      {items.map(([q, a], i) => (
        <details key={q} open={i === 0}>
          <summary><h3 className="lc-faq-q">{q}</h3><span className="lc-faq-x" aria-hidden="true"></span></summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  );
}

// One review on a light background.
function OneQuote({ name, eyebrow = 'Kind Words' }) {
  const r = reviewBy(name);
  return (
    <figure className="lc-quote">
      <Eyebrow tone="accent" style={{ marginBottom: '14px' }}>{eyebrow}</Eyebrow>
      <div className="lc-quote-stars" role="img" aria-label="Rated 5 out of 5">{'★★★★★'}</div>
      <blockquote>{r.quote || r.text}</blockquote>
      <figcaption>{r.name}</figcaption>
    </figure>
  );
}

// Olive closing band with the main call to action.
function CTA({ title, text, onNav, link }) {
  return (
    <section className="lc-cta">
      <div className="lc-narrow">
        <h2 className="lc-h2 lc-on-dark">{title}</h2>
        {text ? <p className="lc-p lc-on-dark">{text}</p> : null}
        <div className="lc-cta-row">
          <NavLink screen="Contact" onNav={onNav} className="lc-cta-btn">Inquire</NavLink>
          {link ? <NavLink screen={link.screen} onNav={onNav} className="lc-link lc-on-dark">{link.label} &rarr;</NavLink> : null}
        </div>
      </div>
    </section>
  );
}

// Dark "Kind Words" band: one review at a time, crossfading every 9s (paused on hover/focus).
function Reviews({ title }) {
  const { isMobile } = window.useViewport();
  const n = REVIEWS.length;
  const [idx, setIdx] = React.useState(0);
  const [paused, setPaused] = React.useState(false);
  const [open, setOpen] = React.useState(false); // full review expanded
  React.useEffect(() => {
    if (paused || open) return undefined;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const t = setTimeout(() => setIdx((i) => (i + 1) % n), 9000);
    return () => clearTimeout(t);
  }, [idx, paused, open, n]);
  const step = (d) => { setOpen(false); setIdx((i) => (i + d + n) % n); };
  const quoteSize = isMobile ? '20px' : '27px';
  const fullSize = isMobile ? '17px' : '20px';
  const pad2 = (x) => (x < 10 ? '0' + x : '' + x);

  return (
    <section className="rv" aria-label="Client reviews"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <div className="rv-in">
        <Eyebrow tone="accent" style={{ marginBottom: '14px' }}>Kind Words</Eyebrow>
        {title ? <h2 className="lc-h2 lc-on-dark rv-title">{title}</h2> : null}
        <div className="rv-stars" role="img" aria-label="Rated 5 out of 5">{'★★★★★'}</div>
        <div className="rv-mark" aria-hidden="true">{'“'}</div>
        <div className="rv-stage">
          {REVIEWS.map((r, i) => (
            <figure key={r.name} className={'rv-card' + (i === idx ? ' on' : '')} aria-hidden={i !== idx}>
              {(() => {
                const full = !r.quote || (open && i === idx);
                return <blockquote style={{ fontSize: full && r.quote ? fullSize : quoteSize }}>{full ? r.text : r.quote}</blockquote>;
              })()}
              <figcaption>
                <span className="rv-name">{r.name}</span>
                {r.quote && (
                  <button type="button" className="rv-toggle" tabIndex={i === idx ? 0 : -1} onClick={() => setOpen((o) => !o)}>
                    {open && i === idx ? 'Show less' : 'Read the full review'}
                  </button>
                )}
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="rv-nav">
          <button type="button" className="rv-arrow" aria-label="Previous review" onClick={() => step(-1)}>{'←'}</button>
          <span className="rv-count">{pad2(idx + 1)} / {pad2(n)}</span>
          <button type="button" className="rv-arrow" aria-label="Next review" onClick={() => step(1)}>{'→'}</button>
        </div>
      </div>
    </section>
  );
}

window.LC = { REVIEWS, NavLink, TextLink, SecHead, OfferGrid, WhatWeOffer, Steps, FAQ, OneQuote, CTA, Reviews };
