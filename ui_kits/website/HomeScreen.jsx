/* global React */
const { Eyebrow, Button, PhotoCard, SectionHeader, Caption, Logo } = window.LauxCreativesDesignSystem_2042c0;

// Hero slideshow images (cross-fade + loop). First one is the initial/prerendered frame.
const HERO_SLIDES = [
  '/assets/photos/hero-web/IMG_9828-hero.jpg',
  '/assets/photos/hero-web/IMG_5504-2.jpg',
  '/assets/photos/hero-web/IMG_0861.jpg',
  '/assets/photos/hero-web/IMG_0092.jpg',
  '/assets/photos/hero-web/IMG_3051.jpg',
  '/assets/photos/hero-web/IMG_6926-3.jpg',
];

// Film strip under the hero (each frame opens the portfolio)
const STRIP = [
  '/assets/photos/weddings/DSCF2296.jpg',
  '/assets/photos/engagements/IMG_0374.jpg',
  '/assets/photos/weddings/IMG_5623.jpg',
  '/assets/photos/engagements/IMG_0861.jpg',
  '/assets/photos/weddings/IMG_4456.jpg',
  '/assets/photos/family/IMG_9244.jpg',
  '/assets/photos/weddings/IMG_5189.jpg',
];
const MARKS = ['LAUX 400', '\u25B8 12', '12A', 'LAUX 400', '\u25B8 13', '13A', 'LAUX 400', '\u25B8 14', '14A', 'LAUX 400', '\u25B8 15', '15A'];
// Edge numbers repeated so the sliding rows loop without a gap
const EDGE = MARKS.concat(MARKS, MARKS, MARKS);
const HOLES = Array.from({ length: 120 }, (_, i) => i);
// Landscape portfolio photos that rotate into the strip
const POOL = [
  '/assets/photos/weddings/DSCF2296.jpg',
  '/assets/photos/weddings/DSCF2359.jpg',
  '/assets/photos/weddings/DSCF8811.jpg',
  '/assets/photos/weddings/DSCF9235.jpg',
  '/assets/photos/weddings/DSCF9568.jpg',
  '/assets/photos/weddings/DSCF9578-2.jpg',
  '/assets/photos/weddings/IMG_0092.jpg',
  '/assets/photos/weddings/IMG_4456.jpg',
  '/assets/photos/weddings/IMG_4949.jpg',
  '/assets/photos/weddings/IMG_5189.jpg',
  '/assets/photos/weddings/IMG_5504-2.jpg',
  '/assets/photos/weddings/IMG_5532-Edit.jpg',
  '/assets/photos/weddings/IMG_5623.jpg',
  '/assets/photos/weddings/IMG_7770.jpg',
  '/assets/photos/weddings/IMG_8256.jpg',
  '/assets/photos/weddings/IMG_8504.jpg',
  '/assets/photos/weddings/IMG_8868.jpg',
  '/assets/photos/weddings/IMG_8979.jpg',
  '/assets/photos/weddings/IMG_9029.jpg',
  '/assets/photos/weddings/IMG_9204.jpg',
  '/assets/photos/weddings/IMG_9649-2.jpg',
  '/assets/photos/weddings/IMG_9828.jpg',
  '/assets/photos/weddings/IMG_9975.jpg',
  '/assets/photos/engagements/IMG_0002.jpg',
  '/assets/photos/engagements/IMG_0374.jpg',
  '/assets/photos/engagements/IMG_0392.jpg',
  '/assets/photos/engagements/IMG_0434.jpg',
  '/assets/photos/engagements/IMG_0517.jpg',
  '/assets/photos/engagements/IMG_0644.jpg',
  '/assets/photos/engagements/IMG_0861.jpg',
  '/assets/photos/engagements/IMG_6684.jpg',
  '/assets/photos/engagements/IMG_6787.jpg',
  '/assets/photos/engagements/IMG_6926-3.jpg',
  '/assets/photos/engagements/IMG_7141.jpg',
  '/assets/photos/engagements/IMG_7150.jpg',
  '/assets/photos/engagements/IMG_7351-2.jpg',
  '/assets/photos/engagements/IMG_9568.jpg',
  '/assets/photos/engagements/IMG_9994-2.jpg',
  '/assets/photos/family/IMG_7850-2.jpg',
  '/assets/photos/family/IMG_8076.jpg',
  '/assets/photos/family/IMG_8266.jpg',
  '/assets/photos/family/IMG_8361-3.jpg',
  '/assets/photos/family/IMG_8638.jpg',
  '/assets/photos/family/IMG_8807.jpg',
  '/assets/photos/family/IMG_8861.jpg',
  '/assets/photos/family/IMG_8996.jpg',
  '/assets/photos/family/IMG_9244.jpg',
  '/assets/photos/portraits/DSCF1750.jpg',
  '/assets/photos/portraits/DSCF3673.jpg',
  '/assets/photos/portraits/DSCF3731.jpg',
  '/assets/photos/portraits/DSCF3824.jpg',
];

// One frame of the strip; crossfades whenever its photo changes.
function FilmFrame({ src, href, onClick, onHover }) {
  const [layers, setLayers] = React.useState([{ src, id: 0 }]);
  React.useEffect(() => {
    setLayers((ls) => (ls[ls.length - 1].src === src ? ls : [ls[ls.length - 1], { src, id: ls[ls.length - 1].id + 1 }]));
  }, [src]);
  React.useEffect(() => {
    if (layers.length < 2) return undefined;
    const t = setTimeout(() => setLayers((ls) => ls.slice(-1)), 1300);
    return () => clearTimeout(t);
  }, [layers]);
  return (
    <a className="dk-frame" href={href} onClick={onClick} onMouseEnter={onHover} aria-label="Open the portfolio">
      {layers.map((l, i) => (
        <img key={l.id} src={l.src} alt="" loading="lazy" className={layers.length > 1 && i === layers.length - 1 ? 'dk-in' : undefined} />
      ))}
    </a>
  );
}

// Client reviews, word for word from The Knot. The first one shows first.
// `quote` (optional) is a shorter excerpt shown by default; `text` is the full review.
const REVIEWS = [
  { name: 'George L.', text: 'Evan understood my vision for how I wanted my wedding photos to feel and he executed it beautifully. Super chill and easy-going, and willing to be creative in the unexpected moments!' },
  { name: 'Alexsa S.', quote: 'He has a great eye for detail and clearly knows what he\u2019s doing, but he also listens well and makes sure you feel confident throughout. \u2026 I had a specific style I was looking for and he got it exactly right!', text: 'Working with Evan was such a great experience from start to finish. He\u2019s incredibly professional but also super easygoing, which makes the whole process feel comfortable and natural. He has a great eye for detail and clearly knows what he\u2019s doing, but he also listens well and makes sure you feel confident throughout. Communication was smooth, everything felt well-organized, and he created a really relaxed environment. You can tell he genuinely cares about his work and the people he\u2019s working with. I\u2019d absolutely recommend him to anyone looking for a talented photographer. I had a specific style I was looking for and he got it exactly right!' },
  { name: 'Lizeth Z.', quote: 'Both Evan and Alexis were punctual, professional, easygoing, and adaptable, which made working with them such a pleasure. \u2026 We\'re grateful to have these memories to look back on for years to come and would absolutely work with Laux Creatives again!', text: 'We had the pleasure of working with Evan for our engagement photos, elopement, and wedding day photography and videography. Throughout the entire experience, communication was great. He was receptive to feedback, listened to our wish list, and was incredibly accommodating. Both Evan and Alexis were punctual, professional, easygoing, and adaptable, which made working with them such a pleasure. They made us feel comfortable in front of the camera and offered guidance with posing along the way. We loved having so many special moments captured throughout our wedding journey. Our wedding video captured the emotions of the day beautifully, and the interviews were such a fun surprise that made it even more personal. We truly appreciated their time, effort, and flexibility throughout the entire process. We\'re grateful to have these memories to look back on for years to come and would absolutely work with Laux Creatives again!' },
  { name: 'Cora L.', text: 'I had a really great experience with Evan. He is really accommodating and makes you feel so confident/ comfortable. His work speaks for itself and I don\u2019t think there are a lot of wedding photographers out there that can offer this style and quality of photo. A great energy and person to have on your wedding day!' },
];

// Dark "Kind Words" band: one review at a time, crossfading every 9s (paused on hover/focus).
function Reviews() {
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
        <div className="rv-stars" role="img" aria-label="Rated 5 out of 5">{'\u2605\u2605\u2605\u2605\u2605'}</div>
        <div className="rv-mark" aria-hidden="true">{'\u201C'}</div>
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
          <button type="button" className="rv-arrow" aria-label="Previous review" onClick={() => step(-1)}>{'\u2190'}</button>
          <span className="rv-count">{pad2(idx + 1)} / {pad2(n)}</span>
          <button type="button" className="rv-arrow" aria-label="Next review" onClick={() => step(1)}>{'\u2192'}</button>
        </div>
      </div>
    </section>
  );
}

function HomeScreen({ onNav }) {
  const { isMobile, isTablet } = window.useViewport();
  const pad = isMobile ? '56px 22px' : isTablet ? '72px 40px' : '84px 48px';

  // Cross-fading hero slideshow — advance every 5.5s, looping.
  const [heroIdx, setHeroIdx] = React.useState(0);
  React.useEffect(() => {
    const id = setInterval(() => setHeroIdx(i => (i + 1) % HERO_SLIDES.length), 4600);
    return () => clearInterval(id);
  }, []);

  // Start the slow push-in after the first paint.
  const [ready, setReady] = React.useState(false);
  React.useEffect(() => { const t = setTimeout(() => setReady(true), 60); return () => clearTimeout(t); }, []);
  const go = (s) => (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button === 1) return; // allow open-in-new-tab
    e.preventDefault();
    onNav(s);
  };

  // Film strip photos. With a mouse, hovering a frame swaps its photo; on touch screens
  // one random frame changes every 3.5s. Never shows the same photo twice at once.
  const [slots, setSlots] = React.useState(STRIP);
  const slotsRef = React.useRef(STRIP);
  const busyRef = React.useRef({});
  const swapSlot = React.useCallback((i) => {
    if (busyRef.current[i]) return;
    busyRef.current[i] = true;
    const cur = slotsRef.current;
    const unused = POOL.filter((x) => cur.indexOf(x) === -1);
    const next = unused[Math.floor(Math.random() * unused.length)];
    const release = () => setTimeout(() => { busyRef.current[i] = false; }, 900);
    const img = new Image();
    img.onload = () => {
      const n = slotsRef.current.slice();
      n[i] = next;
      slotsRef.current = n;
      setSlots(n);
      release();
    };
    img.onerror = release;
    img.src = next;
  }, []);
  const canHover = React.useMemo(() => !!(window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches), []);
  React.useEffect(() => {
    if (canHover) return undefined;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let last = -1;
    const id = setInterval(() => {
      const count = slotsRef.current.length;
      let i = Math.floor(Math.random() * count);
      if (i === last) i = (i + 1 + Math.floor(Math.random() * (count - 1))) % count;
      last = i;
      swapSlot(i);
    }, 3500);
    return () => clearInterval(id);
  }, [canHover, swapSlot]);
  const href = (s) => window.LC_pathForScreen(s);

  // Featured grid: 3-up on desktop (first card tall), 2-up on tablet, stacked on mobile.
  const featCols = isMobile ? '1fr' : isTablet ? '1fr 1fr' : '1.3fr 1fr 1fr';
  const heroCard = !isMobile && !isTablet; // only desktop uses the tall span-2 hero card
  const smallH = heroCard ? 251 : isMobile ? 300 : 260;

  return (
    <div>
      {/* Hero: dark, cinematic */}
      <section className="dk-hero" aria-label="Laux Creatives">
        {HERO_SLIDES.map((src, i) => (
          <div key={src} aria-hidden="true" className={'dk-slide' + (ready ? (i === heroIdx ? ' on' : '') : (i === 0 ? ' first' : ''))}>
            <img src={src} alt="" loading={i === 0 ? 'eager' : 'lazy'} />
          </div>
        ))}
        <div className="dk-grade"></div>
        <div className="dk-grain"></div>
        <div className="dk-title">
          <h1 className="dk-h1 dk-rise">Photography <span className="dk-nb"><span className="dk-amp">&amp;</span> Film</span></h1>
          <p className="dk-tag dk-rise dk-r2">Serving people well &mdash; warm, candid, and unhurried.</p>
          <div className="dk-btns dk-rise dk-r3">
            <a className="dk-btn" href={href('Portfolio')} onClick={go('Portfolio')}>View the Work</a>
            <a className="dk-btn dk-pill" href={href('Contact')} onClick={go('Contact')}>Inquire</a>
          </div>
        </div>
        <div className="dk-foot" aria-hidden="true"><span>Chicago &amp; Beyond</span><span>Est. 2024</span></div>
      </section>

      {/* Intro */}
      <section style={{ background: 'var(--surface-page)', padding: pad }}>
        <div style={{ maxWidth: '720px', margin: '0 auto', textAlign: 'center' }}>
          <Eyebrow tone="accent" style={{ marginBottom: '20px' }}>Our Hope</Eyebrow>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: isMobile ? '30px' : isTablet ? '40px' : '46px', lineHeight: 1.06, color: 'var(--lc-ink)' }}>
            We're drawn to the moments that make your story worth telling.
          </div>
          <p style={{ fontFamily: 'var(--font-editorial)', fontSize: isMobile ? '17px' : '19px', lineHeight: 1.62, color: 'var(--lc-ink-soft)', marginTop: '24px', maxWidth: '600px', marginLeft: 'auto', marginRight: 'auto', textAlign: 'center', textWrap: 'balance' }}>
            We're not here to check boxes. We're here to show up, earn your trust, and create something that <em style={{ fontStyle: 'italic', color: 'var(--lc-ink)' }}>actually feels like you.</em>
          </p>
        </div>
      </section>

      {/* Featured work: film strip */}
      <section className="dk-feature" aria-label="Featured work">
        <div style={{ textAlign: 'center', padding: '0 22px' }}>
          <Eyebrow tone="accent" style={{ marginBottom: '14px' }}>Featured Work</Eyebrow>
          <p className="dk-cap dk-cap-ink">Story-driven photography</p>
        </div>
        <div className="dk-strip">
          <div className="dk-holes">{HOLES.map((i) => <span key={i}></span>)}</div>
          <div className="dk-edge dk-ltr"><div className="dk-track">{EDGE.map((m, i) => <span key={i}>{m}</span>)}</div></div>
          <div className="dk-frames">
            {slots.map((src, i) => (
              <FilmFrame key={i} src={src} href={href('Portfolio')} onClick={go('Portfolio')} onHover={canHover ? () => swapSlot(i) : undefined} />
            ))}
          </div>
          <div className="dk-edge dk-rtl"><div className="dk-track">{EDGE.map((m, i) => <span key={i}>{m}</span>)}</div></div>
          <div className="dk-holes">{HOLES.map((i) => <span key={i}></span>)}</div>
        </div>
        <div style={{ textAlign: 'center', marginTop: '48px' }}>
          <Button variant="secondary" onClick={() => onNav('Portfolio')}>See the full gallery</Button>
        </div>
      </section>

      {/* Reviews */}
      <Reviews />

      {/* About teaser */}
      <section style={{ background: 'var(--surface-page)', padding: pad }}>
        <div style={{ maxWidth: '1180px', margin: '0 auto', display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1.1fr 1fr', gap: isMobile ? '32px' : '56px', alignItems: 'center' }}>
          <div className="lc-square" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', alignItems: 'start' }}>
            <PhotoCard src="/assets/photos/evan.jpg" tone="bw" caption="Evan" fig="Fig. 01" height="auto" />
            <PhotoCard src="/assets/photos/alexis.jpg" tone="bw" caption="Alexis" fig="Fig. 02" height="auto" />
          </div>
          <div>
            <Eyebrow tone="accent" style={{ marginBottom: '20px' }}>Our Story</Eyebrow>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: isMobile ? '34px' : isTablet ? '44px' : '52px', lineHeight: 1.0, color: 'var(--lc-ink)' }}>Storytellers<br />at heart.</div>
            <p style={{ fontFamily: 'var(--font-editorial)', fontSize: isMobile ? '17px' : '19px', lineHeight: 1.62, color: 'var(--lc-ink-soft)', marginTop: '24px', maxWidth: '480px', textWrap: 'pretty' }}>
              Laux Creatives was founded by Evan &amp; Alexis Laux with one simple hope — to serve people well through photography and design.
            </p>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: isMobile ? '30px' : '38px', color: 'var(--lc-accent)', marginTop: '20px' }}>Evan &amp; Alexis</div>
            <div style={{ marginTop: '20px' }}>
              <Button variant="ghost" onClick={() => onNav('About')}>More about us →</Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

window.HomeScreen = HomeScreen;
