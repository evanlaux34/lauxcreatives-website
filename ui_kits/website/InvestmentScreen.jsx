/* global React */
const { Eyebrow, Divider } = window.LauxCreativesDesignSystem_2042c0;
const { SecHead, FAQ, OneQuote, CTA } = window.LC;

const PACKAGES = [
  {
    name: 'The First Package',
    best: 'smaller weddings and shorter timelines.',
    coverage: '4–5 hours',
    price: '$2,250',
    featured: false,
    includes: [
      'Engagement session included',
      '1 wedding photographer',
      'Next-day teasers',
      'Online gallery within 6 weeks',
    ],
  },
  {
    name: 'The Second Package',
    best: 'a full wedding day, from getting ready through the reception.',
    coverage: '6–8 hours',
    price: '$3,000',
    featured: false,
    includes: [
      'Engagement session included',
      '1 wedding photographer',
      'Next-day teasers',
      'Online gallery within 6 weeks',
    ],
  },
  {
    name: 'The Third Package',
    best: 'larger weddings, or two angles on the ceremony and both sides getting ready.',
    coverage: '6–8 hours',
    price: '$3,500',
    featured: true,
    includes: [
      'Engagement session included',
      '2 wedding photographers',
      'Next-day teasers',
      'Online gallery within 6 weeks',
    ],
  },
  {
    name: 'The Fourth Package',
    best: 'couples who want photos and a film of the day.',
    coverage: '6–8 hours',
    price: '$5,750',
    featured: false,
    includes: [
      'Engagement session included',
      '1 photographer & 1 videographer',
      'Next-day teasers',
      'Online gallery within 6 weeks',
      'Documentary-style video within 6 weeks',
      'Wide-angle video of the ceremony within 6 weeks',
    ],
  },
  {
    name: 'The Fifth Package',
    best: 'couples who already have a photographer and want video.',
    coverage: '6–8 hours',
    price: '$3,000',
    featured: false,
    includes: [
      'Videography only',
      'Documentary-style video within 6 weeks',
      '30–40 second reel within 1 week',
    ],
  },
];

const SESSION_INCLUDES = [
  'One location',
  'Lifestyle & documentary style',
  'Online gallery within 2 weeks',
];
const PORTRAIT_INCLUDES = [
  'One location',
  'Lifestyle & documentary style',
  'Online gallery within 2–3 weeks',
];
const SESSION_PACKAGES = [
  { name: 'Portraits', kind: 'Session', sub: '1 hour session', price: '$375', featured: false, includes: PORTRAIT_INCLUDES },
  { name: 'Family', kind: 'Session', sub: '1 hour session', price: '$375', featured: false, includes: PORTRAIT_INCLUDES },
  { name: 'Engagements', kind: 'Session', sub: '1 hour session', price: '$375', featured: false, includes: SESSION_INCLUDES },
  { name: 'Maternity', kind: 'Session', sub: '1 hour session', price: '$375', featured: false, includes: SESSION_INCLUDES },
];

const COURTHOUSE = {
  name: 'Courthouse & Micro Weddings',
  kind: 'Wedding',
  sub: 'Up to 2 hours of coverage',
  price: '$450',
  featured: true,
  includes: [
    'Ceremony + portraits',
    'Lifestyle & documentary style',
    'Online gallery within 2 weeks',
  ],
};

function PackageCard({ pkg, onNav, gridStyle }) {
  const f = pkg.featured;
  const pAccent = f ? '#F2EAD4' : 'var(--lc-accent)';
  const { isMobile } = window.useViewport();
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', ...(gridStyle || {}),
      background: f ? 'var(--surface-dark)' : 'var(--surface-card)',
      color: f ? 'var(--lc-paper-text)' : 'var(--lc-ink)',
      border: '1px solid ' + (f ? 'var(--surface-dark)' : 'var(--lc-line-soft)'),
      boxShadow: 'var(--shadow-card)',
      padding: '26px 28px',
    }}>
      <div style={{
        fontFamily: 'var(--font-label)', fontSize: '10.5px', letterSpacing: '0.24em',
        textTransform: 'uppercase', color: f ? pAccent : 'var(--lc-ink-muted)',
      }}>{pkg.kind || 'Package'}</div>
      <div style={{
        fontFamily: 'var(--font-display)', fontSize: '24px', lineHeight: 1.05,
        whiteSpace: 'normal', letterSpacing: '-0.01em', marginTop: '14px',
        color: f ? 'var(--lc-paper-text)' : 'var(--lc-ink)',
      }}>{pkg.name}</div>
      <div style={{
        fontFamily: 'var(--font-label)', fontSize: '11px', letterSpacing: '0.2em',
        textTransform: 'uppercase', color: f ? 'rgba(242,234,212,0.7)' : 'var(--lc-ink-muted)', marginTop: '4px',
      }}>{pkg.sub || `${pkg.coverage} coverage`}</div>
      {pkg.best ? (
        <p style={{ margin: '14px 0 0', fontFamily: 'var(--font-editorial)', fontStyle: 'italic', fontSize: '16px', lineHeight: 1.45, color: f ? 'rgba(242,234,212,0.82)' : 'var(--lc-ink-soft)' }}>
          Best for {pkg.best}
        </p>
      ) : null}

      <div style={{ height: '1px', background: f ? 'rgba(242,234,212,0.2)' : 'var(--lc-line)', margin: '16px 0' }}></div>

      <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '9px', flex: 1 }}>
        {pkg.includes.map((t) => (
          <li key={t} style={{
            fontFamily: 'var(--font-editorial)', fontSize: '16.5px', lineHeight: 1.5,
            color: f ? 'rgba(242,234,212,0.9)' : 'var(--lc-ink-soft)',
            paddingLeft: '18px', position: 'relative',
          }}>
            <span style={{ position: 'absolute', left: 0, top: 0, color: pAccent }}>·</span>{t}
          </li>
        ))}
      </ul>

      <div style={{ height: '1px', background: f ? 'rgba(242,234,212,0.2)' : 'var(--lc-line)', margin: '16px 0' }}></div>

      <div style={{
        fontFamily: 'var(--font-label)', fontSize: '10px', letterSpacing: '0.24em',
        textTransform: 'uppercase', color: f ? 'rgba(242,234,212,0.6)' : 'var(--lc-ink-muted)',
      }}>Starting at</div>
      <div style={{
        fontFamily: 'var(--font-display)', fontSize: '42px', letterSpacing: '-0.01em',
        color: f ? pAccent : 'var(--lc-ink)', marginTop: '2px',
      }}>{pkg.price}</div>

      <div onClick={() => onNav('Contact')} style={{
        marginTop: '18px', fontFamily: 'var(--font-label)', fontSize: '11px', letterSpacing: '0.2em',
        textTransform: 'uppercase', textAlign: 'center', cursor: 'pointer', padding: '13px',
        border: '1px solid ' + (f ? 'rgba(242,234,212,0.45)' : 'var(--lc-ink-muted)'),
        background: f ? pAccent : 'transparent',
        color: f ? 'var(--surface-dark)' : 'var(--lc-ink)',
      }}>Inquire</div>
    </div>
  );
}

const INV_FAQ = [
  ['How much does a wedding photographer cost near Chicago?', 'Laux Creatives wedding photography packages start at $2,250 for 4\u20135 hours of coverage. Packages with more hours, a second photographer, or video range from $3,000 to $5,750.'],
  ['What\u2019s included in your wedding photography packages?', 'Every photo package includes an engagement session, next-day teasers, and an online gallery within 6 weeks. Higher packages add more coverage, a second photographer, or videography.'],
  ['How much does a wedding videographer cost near Chicago?', 'Video-only coverage starts at $3,000 for 6\u20138 hours, with a documentary-style video within 6 weeks and a 30\u201340 second reel within 1 week. A photo and video package starts at $5,750.'],
  ['Do you have a second photographer?', 'Yes. The Third Package includes 2 photographers and 6\u20138 hours of coverage, starting at $3,500.'],
  ['Do you photograph elopements, courthouse weddings, and micro weddings?', 'Yes. Pricing varies by session, and smaller sessions start around $350. Tell us what you\u2019re looking for, and we\u2019ll put something together. Custom packages and elopements are always welcome.'],
  ['Do you travel outside Chicagoland?', 'Yes. We\u2019re based in Warrenville and photograph weddings near Chicago, across Chicagoland, and beyond.'],
  ['How do we reserve our wedding date?', 'Send a note through our inquiry page. We\u2019ll reply within 24 hours, confirm your date is open, and walk you through the next steps.'],
];

function InvestmentScreen({ onNav }) {
  const { isMobile, isTablet } = window.useViewport();
  return (
    <div style={{ background: 'var(--surface-page)' }}>
      <section style={{ maxWidth: '1180px', margin: '0 auto', padding: isMobile ? '56px 22px 24px' : '72px 48px 28px', textAlign: 'center' }}>
        <Eyebrow tone="accent" style={{ marginBottom: '18px' }}>Investment</Eyebrow>
        <h1 className="lc-h1" style={{ maxWidth: '820px', margin: '0 auto' }}>Wedding Photography Packages &amp; Prices near Chicago</h1>
        <p style={{ fontFamily: 'var(--font-editorial)', fontSize: isMobile ? '17px' : '19px', lineHeight: 1.62, color: 'var(--lc-ink-soft)', margin: '20px auto 0', maxWidth: '640px', textWrap: 'pretty' }}>
          Wedding photography packages with Laux Creatives start at $2,250. Every photo package includes an engagement session, next-day teasers, and an online gallery within 6 weeks. Not sure which fits your day? <em style={{ fontStyle: 'italic', color: 'var(--lc-ink)' }}>Reach out and we'll help you find the right one.</em>
        </p>
        <Divider label="Weddings · Chicago & Beyond" style={{ maxWidth: '360px', margin: '30px auto 0' }} />
      </section>

      <section style={{ maxWidth: '1180px', margin: '0 auto', padding: isMobile ? '24px 22px 56px' : '24px 48px 84px' }}>
        <h2 className="lc-h2 lc-center" style={{ margin: isMobile ? '12px 0 26px' : '18px 0 34px' }}>Wedding Packages</h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2,1fr)' : 'repeat(6,1fr)',
          gridAutoRows: isMobile ? 'auto' : '1fr',
          gap: '18px', alignItems: 'stretch',
        }}>
          {PACKAGES.map((p, i) => (
            <PackageCard key={p.name} pkg={p} onNav={onNav}
              gridStyle={(!isMobile && !isTablet) ? { gridColumn: `${[1, 3, 5, 2, 4][i]} / span 2` } : null} />
          ))}
        </div>
        <p style={{ fontFamily: 'var(--font-editorial)', fontStyle: 'italic', fontSize: '17px', color: 'var(--lc-ink-muted)', textAlign: 'center', margin: '40px auto 0', maxWidth: '620px', textWrap: 'pretty' }}>
          Custom packages, elopements, and travel are always welcome. Tell us about your day and we'll tailor something to fit.
        </p>
      </section>

      <section style={{ maxWidth: '1180px', margin: '0 auto', padding: isMobile ? '8px 22px 72px' : '12px 48px 104px', textAlign: 'center' }}>
        <Eyebrow tone="accent" style={{ marginBottom: '16px' }}>Also Offered</Eyebrow>
        <h2 className="lc-h2">Sessions &amp; Small Weddings</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', gap: isMobile ? '6px 14px' : '8px 22px', maxWidth: '880px', margin: isMobile ? '24px auto 0' : '30px auto 0' }}>
          {[...SESSION_PACKAGES.map((p) => p.name), COURTHOUSE.name].map((n, i) => (
            <React.Fragment key={n}>
              {i > 0 && <span style={{ color: 'var(--lc-accent)', fontSize: '12px', opacity: 0.75 }}>·</span>}
              <span style={{ fontFamily: 'var(--font-display)', fontSize: isMobile ? '19px' : '22px', color: 'var(--lc-ink)' }}>{n}</span>
            </React.Fragment>
          ))}
        </div>
        <p style={{ fontFamily: 'var(--font-editorial)', fontSize: isMobile ? '17px' : '19px', lineHeight: 1.6, color: 'var(--lc-ink-soft)', margin: '22px auto 0', maxWidth: '600px', textWrap: 'pretty' }}>
          Pricing varies by session, and smaller sessions start around $350. We photograph portraits, families, engagements, maternity, and courthouse and micro weddings near Chicago and across Chicagoland. <em style={{ fontStyle: 'italic', color: 'var(--lc-ink)' }}>Tell us what you're looking for, and we'll put something together.</em>
        </p>
        <div style={{ marginTop: isMobile ? '26px' : '32px' }}>
          <div onClick={() => onNav('Contact')} style={{
            display: 'inline-block', cursor: 'pointer',
            fontFamily: 'var(--font-label)', fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase',
            padding: '13px 34px', border: '1px solid var(--lc-ink-muted)', color: 'var(--lc-ink)',
          }}>Inquire</div>
        </div>
      </section>

      {/* How many hours */}
      <section className="lc-sec lc-alt">
        <div className="lc-wrap lc-split">
          <SecHead title="How many hours of wedding coverage do you need?" />
          <p className="lc-p lc-lead">
            Most couples need 6–8 hours to cover getting ready through the main reception moments. 4–5 hours usually covers the ceremony, family photos, portraits, and the start of the reception. If you have a large guest list, want two angles on the ceremony, or want both of you photographed while getting ready, 2 photographers for 6–8 hours is the better fit.
          </p>
        </div>
      </section>

      {/* Kind words */}
      <section className="lc-sec">
        <div className="lc-narrow"><OneQuote name="Lizeth Z." /></div>
      </section>

      {/* Questions */}
      <section className="lc-sec lc-alt">
        <div className="lc-narrow">
          <SecHead eyebrow="Questions" title="Wedding photography pricing questions" />
          <FAQ items={INV_FAQ} />
        </div>
      </section>

      <CTA onNav={onNav} title="Let's find the right package for your day." text="Tell us your date and venue, and we'll reply within 24 hours to check availability and help you choose." />
    </div>
  );
}

window.InvestmentScreen = InvestmentScreen;
