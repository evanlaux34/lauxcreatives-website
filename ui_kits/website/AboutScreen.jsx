/* global React */
const { Eyebrow, Divider, PhotoCard } = window.LauxCreativesDesignSystem_2042c0;
const { SecHead, OfferGrid, WhatWeOffer, FAQ, OneQuote, CTA, TextLink } = window.LC;

const HOW_WE_WORK = [
  { title: 'Warm', text: 'We learn names, keep things light, and make sure the people you love feel looked after.' },
  { title: 'Candid', text: 'We watch for the real moments as they happen, so your photos feel like you.' },
  { title: 'Unhurried', text: 'We keep a calm, easy pace, so you can enjoy your day instead of feeling rushed.' },
];
const ABOUT_FAQ = [
  ['Who are the photographers at Laux Creatives?', 'Evan and Alexis Laux, who founded Laux Creatives in 2024.'],
  ['Where is Laux Creatives based?', 'Warrenville, Illinois, west of Chicago. We photograph near Chicago and across Chicagoland, and travel is always welcome.'],
  ['What is your photography style?', 'Warm, candid, and documentary. We watch for the real moments as they happen, along with the details that make your day yours.'],
  ['Do you offer video as well as photos?', 'Yes. We offer wedding videography on its own or alongside photography. You can see every package on our Investment page.'],
  ['How do we get started?', 'Send us a note through our inquiry page with your date and a little about your day. We\u2019ll reply within 24 hours.'],
];

function AboutScreen({ onNav }) {
  const { isMobile } = window.useViewport();
  const body = { fontFamily: 'var(--font-editorial)', fontSize: isMobile ? '17px' : '19px', lineHeight: 1.62, color: 'var(--lc-ink-soft)', maxWidth: '520px', textWrap: 'pretty' };

  return (
    <div style={{ background: 'var(--surface-page)' }}>
      {/* Hero */}
      <section style={{ maxWidth: '1180px', margin: '0 auto', padding: isMobile ? '56px 22px' : '84px 48px', display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1.1fr', gap: isMobile ? '36px' : '56px', alignItems: 'center' }}>
        <div>
          <Eyebrow tone="accent" style={{ marginBottom: '20px' }}>Our Story</Eyebrow>
          <h1 className="lc-h1">Meet the Team</h1>
          <div className="lc-sig">Storytellers at heart.</div>
          <p style={{ ...body, marginTop: '22px' }}>
            Laux Creatives was founded in 2024 by Evan and Alexis Laux with one simple hope: to serve people well through photography and design. We're drawn to the moments, details, and ideas that make your story worth telling.
          </p>
          <p style={{ ...body, marginTop: '18px' }}>
            We're not here to check boxes. We're here to show up, earn your trust, and create something that <em style={{ fontStyle: 'italic', color: 'var(--lc-ink)' }}>actually feels like you.</em>
          </p>
        </div>
        <div className="lc-square" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', alignItems: 'start' }}>
          <PhotoCard src="/assets/photos/evan.jpg" alt="Evan Laux, wedding photographer at Laux Creatives in Warrenville, Illinois" tone="bw" caption="Evan" fig="Fig. 01" height="auto" />
          <PhotoCard src="/assets/photos/alexis.jpg" alt="Alexis Laux, photographer at Laux Creatives in Warrenville, Illinois" tone="bw" caption="Alexis" fig="Fig. 02" height="auto" />
        </div>
      </section>

      {/* How we work */}
      <section className="lc-sec lc-alt">
        <div className="lc-wrap">
          <SecHead title="How we work on your wedding day" />
          <OfferGrid items={HOW_WE_WORK} cols={3} />
        </div>
      </section>

      {/* Quote band */}
      <section style={{ background: 'var(--surface-dark)', color: 'var(--lc-paper-text)', position: 'relative', padding: isMobile ? '64px 22px' : '88px 48px' }}>
        <div className="lc-grain"></div>
        <div style={{ position: 'relative', maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
          <img src="/assets/logos/mono-paper.png" alt="Laux Creatives" style={{ height: isMobile ? '56px' : '78px', width: 'auto', opacity: 0.95 }} />
          <div style={{ fontFamily: 'var(--font-editorial)', fontStyle: 'italic', fontSize: isMobile ? '22px' : '30px', lineHeight: 1.3, marginTop: '26px' }}>
            "Drawn to the moments, details, and ideas that make your story worth telling."
          </div>
          <Divider label="Chicago & Beyond · Est. 2024" tone="onDark" style={{ marginTop: '38px', maxWidth: '440px', marginLeft: 'auto', marginRight: 'auto' }} />
        </div>
      </section>

      {/* What we offer */}
      <WhatWeOffer onNav={onNav} />

      {/* Kind words */}
      <section className="lc-sec lc-alt">
        <div className="lc-narrow"><OneQuote name="Alexsa S." /></div>
      </section>

      {/* Questions */}
      <section className="lc-sec">
        <div className="lc-narrow">
          <SecHead eyebrow="Questions" title="Questions about Laux Creatives" />
          <FAQ items={ABOUT_FAQ} />
        </div>
      </section>

      <CTA onNav={onNav} title="Let's tell your story." text="If our approach sounds like a fit, we'd love to hear about your day." link={{ label: 'See the work', screen: 'Portfolio' }} />
    </div>
  );
}

window.AboutScreen = AboutScreen;
