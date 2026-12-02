/* global React */
const { Eyebrow, Divider } = window.LauxCreativesDesignSystem_2042c0;

const PACKAGES = [
  {
    name: 'The First Package',
    coverage: '4–5 hours',
    price: '$2,250',
    featured: false,
    includes: [
      'Engagement session included',
      '1 wedding photographer (myself)',
      'Next-day teasers',
      'Online gallery within 6 weeks',
    ],
  },
  {
    name: 'The Second Package',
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
    coverage: '8 hours',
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
    coverage: '8 hours',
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
      }}>{pkg.kind || 'Collection'}</div>
      <div style={{
        fontFamily: 'var(--font-display)', fontSize: '24px', lineHeight: 1.05,
        whiteSpace: 'normal', letterSpacing: '-0.01em', marginTop: '14px',
        color: f ? 'var(--lc-paper-text)' : 'var(--lc-ink)',
      }}>{pkg.name}</div>
      <div style={{
        fontFamily: 'var(--font-label)', fontSize: '11px', letterSpacing: '0.2em',
        textTransform: 'uppercase', color: f ? 'rgba(242,234,212,0.7)' : 'var(--lc-ink-muted)', marginTop: '4px',
      }}>{pkg.sub || `${pkg.coverage} coverage`}</div>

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

function InvestmentScreen({ onNav }) {
  const { isMobile, isTablet } = window.useViewport();
  return (
    <div style={{ background: 'var(--surface-page)' }}>
      <section style={{ maxWidth: '1180px', margin: '0 auto', padding: isMobile ? '56px 22px 24px' : '72px 48px 28px', textAlign: 'center' }}>
        <Eyebrow tone="accent" style={{ marginBottom: '18px' }}>Investment</Eyebrow>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: isMobile ? '38px' : isTablet ? '50px' : '60px', lineHeight: 0.98, color: 'var(--lc-ink)' }}>Wedding Collections</div>
        <p style={{ fontFamily: 'var(--font-editorial)', fontSize: isMobile ? '17px' : '19px', lineHeight: 1.62, color: 'var(--lc-ink-soft)', margin: '20px auto 0', maxWidth: '600px', textWrap: 'pretty' }}>
          Every collection includes an engagement session and next-day teasers. Not sure which fits your day? <em style={{ fontStyle: 'italic', color: 'var(--lc-ink)' }}>Reach out — we'll help you find the right one.</em>
        </p>
        <Divider label="Weddings · Chicago & Beyond" style={{ maxWidth: '360px', margin: '30px auto 0' }} />
      </section>

      <section style={{ maxWidth: '1180px', margin: '0 auto', padding: isMobile ? '24px 22px 56px' : '24px 48px 84px' }}>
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
          Custom collections, elopements, and travel are always welcome — tell us about your day and we'll tailor something to fit.
        </p>
      </section>

      <section style={{ maxWidth: '1180px', margin: '0 auto', padding: isMobile ? '8px 22px 72px' : '12px 48px 104px', textAlign: 'center' }}>
        <Eyebrow tone="accent" style={{ marginBottom: '16px' }}>Also Offered</Eyebrow>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: isMobile ? '32px' : isTablet ? '40px' : '46px', lineHeight: 1.02, color: 'var(--lc-ink)' }}>Sessions &amp; Small Weddings</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', gap: isMobile ? '6px 14px' : '8px 22px', maxWidth: '880px', margin: isMobile ? '24px auto 0' : '30px auto 0' }}>
          {[...SESSION_PACKAGES.map((p) => p.name), COURTHOUSE.name].map((n, i) => (
            <React.Fragment key={n}>
              {i > 0 && <span style={{ color: 'var(--lc-accent)', fontSize: '12px', opacity: 0.75 }}>·</span>}
              <span style={{ fontFamily: 'var(--font-display)', fontSize: isMobile ? '19px' : '22px', color: 'var(--lc-ink)' }}>{n}</span>
            </React.Fragment>
          ))}
        </div>
        <p style={{ fontFamily: 'var(--font-editorial)', fontSize: isMobile ? '17px' : '19px', lineHeight: 1.6, color: 'var(--lc-ink-soft)', margin: '22px auto 0', maxWidth: '520px', textWrap: 'pretty' }}>
          Sessions start around $350. <em style={{ fontStyle: 'italic', color: 'var(--lc-ink)' }}>Reach out and we'll put something together.</em>
        </p>
        <div style={{ marginTop: isMobile ? '26px' : '32px' }}>
          <div onClick={() => onNav('Contact')} style={{
            display: 'inline-block', cursor: 'pointer',
            fontFamily: 'var(--font-label)', fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase',
            padding: '13px 34px', border: '1px solid var(--lc-ink-muted)', color: 'var(--lc-ink)',
          }}>Inquire</div>
        </div>
      </section>
    </div>
  );
}

window.InvestmentScreen = InvestmentScreen;
