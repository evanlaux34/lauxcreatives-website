/* global React */
const { Eyebrow, Button, PhotoCard, SectionHeader, Caption, Logo } = window.LauxCreativesDesignSystem_2042c0;
const { SecHead, WhatWeOffer, FAQ, CTA, Reviews, TextLink } = window.LC;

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

const HOME_FAQ = [
  ['How much does a wedding photographer cost near Chicago?', 'Laux Creatives wedding photography packages start at $2,250 for 4\u20135 hours of coverage. Packages with more hours, a second photographer, or video range from $3,000 to $5,750. See every package on our Investment page.'],
  ['Where are you based, and where do you photograph?', 'We\u2019re based in Warrenville, Illinois, west of Chicago. We photograph weddings and families near Chicago and across Chicagoland, and travel is always welcome.'],
  ['How long does it take to get our wedding photos?', 'You\u2019ll get teasers the day after your wedding and your full online gallery within 6 weeks.'],
  ['Do you offer wedding videography?', 'Yes. A photo and video package starts at $5,750, and video-only coverage starts at $3,000.'],
];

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
  const go = (s) => (e) => { e.preventDefault(); onNav(s); };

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
          <h1 className="dk-h1 dk-rise">Photography <span className="dk-nb"><span className="dk-amp">&amp;</span> Video</span></h1>
          <p className="dk-tag dk-rise dk-r2">Serving people well: warm, candid, and unhurried.</p>
          <p className="dk-sub dk-rise dk-r2">Documentary-style photos and video of weddings and families, based in Warrenville and working near Chicago, across Chicagoland, and beyond.</p>
          <div className="dk-btns dk-rise dk-r3">
            <a className="dk-btn" href={href('Portfolio')} onClick={go('Portfolio')}>View the Work</a>
            <a className="dk-btn dk-pill" href={href('Contact')} onClick={go('Contact')}>Inquire</a>
          </div>
        </div>
        <div className="dk-foot" aria-hidden="true"><span>Chicago &amp; Beyond</span><span>Est. 2024</span></div>
      </section>

      {/* Our Hope */}
      <section className="lc-sec lc-alt">
        <div className="lc-narrow lc-center">
          <Eyebrow tone="accent" style={{ marginBottom: '20px' }}>Our Hope</Eyebrow>
          <h2 className="lc-h2 lc-big">We're drawn to the moments that make your story worth telling.</h2>
          <p className="lc-p">
            We're not here to check boxes. We're here to show up, earn your trust, and create something that <em style={{ fontStyle: 'italic', color: 'var(--lc-ink)' }}>actually feels like you.</em> That means real laughter and a day that feels unhurried, even when the schedule is full.
          </p>
        </div>
      </section>

      {/* Reviews */}
      <Reviews title="What couples say about working with us" />

      {/* Featured work: film strip */}
      <section className="dk-feature" aria-label="Featured work">
        <div style={{ textAlign: 'center', padding: '0 22px' }}>
          <Eyebrow tone="accent" style={{ marginBottom: '14px' }}>Featured Work</Eyebrow>
          <h2 className="lc-h2 dk-feature-h">Story-driven photography from real Chicago-area weddings</h2>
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

      {/* What we offer */}
      <WhatWeOffer onNav={onNav} />

      {/* About teaser */}
      <section style={{ background: 'var(--surface-page-alt)', padding: pad }}>
        <div style={{ maxWidth: '1180px', margin: '0 auto', display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1.1fr 1fr', gap: isMobile ? '32px' : '56px', alignItems: 'center' }}>
          <div className="lc-square" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', alignItems: 'start' }}>
            <PhotoCard src="/assets/photos/evan.jpg" alt="Evan Laux, wedding photographer at Laux Creatives in Warrenville, Illinois" tone="bw" caption="Evan" fig="Fig. 01" height="auto" />
            <PhotoCard src="/assets/photos/alexis.jpg" alt="Alexis Laux, photographer at Laux Creatives in Warrenville, Illinois" tone="bw" caption="Alexis" fig="Fig. 02" height="auto" />
          </div>
          <div>
            <Eyebrow tone="accent" style={{ marginBottom: '20px' }}>Our Story</Eyebrow>
            <h2 className="lc-h2 lc-big">Meet the Team</h2>
            <div className="lc-sig">Storytellers at heart.</div>
            <p style={{ fontFamily: 'var(--font-editorial)', fontSize: isMobile ? '17px' : '19px', lineHeight: 1.62, color: 'var(--lc-ink-soft)', marginTop: '24px', maxWidth: '480px', textWrap: 'pretty' }}>
              Laux Creatives was founded in 2024 by Evan and Alexis Laux with one simple hope: to serve people well through photography and design.
            </p>
            <div style={{ marginTop: '24px' }}>
              <TextLink screen="About" onNav={onNav}>More about us &rarr;</TextLink>
            </div>
          </div>
        </div>
      </section>

      {/* Questions */}
      <section className="lc-sec">
        <div className="lc-narrow">
          <SecHead center eyebrow="Questions" title="Common questions about our wedding photography" />
          <FAQ center items={HOME_FAQ} />
        </div>
      </section>

      <CTA onNav={onNav} title="Let's tell your story." text="Tell us a little about your day: the date, the place, and what matters most to you. We'll reply within 24 hours." />
    </div>
  );
}

window.HomeScreen = HomeScreen;
