/* global React */
const { Eyebrow, Input, Button } = window.LauxCreativesDesignSystem_2042c0;
const { SecHead, Steps, FAQ, TextLink } = window.LC;

// Web3Forms delivers submissions to evan@lauxcreatives.com. This access key is
// public by design — it only routes mail to the verified address.
const WEB3FORMS_KEY = '3dc2c42e-67b8-4666-991f-24b2d2228b1d';
const ENDPOINT = 'https://api.web3forms.com/submit';

const KINDS = ['Wedding', 'Elopement or micro wedding', 'Engagement', 'Family', 'Portraits', 'Maternity'];
const FIELDS = [
  { name: 'names', label: 'Your names', placeholder: 'Jordan & Sam' },
  { name: 'email', label: 'Email', type: 'email', placeholder: 'hello@example.com' },
  { name: 'kind', label: 'What are we photographing?', options: KINDS },
  { name: 'date', label: 'Your date', placeholder: "10/1/2026, or a season if you're still deciding" },
  { name: 'headed', label: 'Where are we headed?', placeholder: 'Venue? City? State?' },
  { name: 'found', label: 'How did you find Laux Creatives?', placeholder: 'Google, Instagram, The Knot, Facebook, referral?' },
  { name: 'more', label: 'Tell us more!', placeholder: 'What else should we know?', multiline: true },
];


const AFTER_STEPS = [
  'We read your note ourselves and reply within 24 hours.',
  'We confirm your date and help you find the right package.',
  'We walk you through the next steps to reserve your date.',
];
const CONTACT_FAQ = [
  ['How quickly will you reply?', 'Within 24 hours. We read every note ourselves.'],
  ['Can we reach out before we\u2019ve picked a date or venue?', 'Yes. Tell us what you know so far, and we\u2019ll help with the rest.'],
  ['Do you photograph outside Chicagoland?', 'Yes. We\u2019re based in Warrenville and photograph weddings and families near Chicago and across Chicagoland. Travel beyond is always welcome.'],
];

// Dropdown styled to match the design-system Input.
function SelectField({ label, options, value, onChange, invalid }) {
  const [focus, setFocus] = React.useState(false);
  const id = 'lc-' + label.replace(/[^a-z0-9]+/gi, '-').toLowerCase();
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
      <label htmlFor={id} style={{ fontFamily: 'var(--font-label)', fontSize: '10.5px', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--lc-ink-muted)' }}>{label}</label>
      <select id={id} value={value} onChange={onChange} onFocus={() => setFocus(true)} onBlur={() => setFocus(false)} aria-invalid={invalid ? 'true' : undefined}
        className="lc-select"
        style={{ borderBottom: '1px solid ' + (invalid ? 'var(--status-danger)' : focus ? 'var(--lc-accent)' : 'var(--lc-line)'), color: value ? 'var(--lc-ink)' : 'var(--lc-ink-faint)' }}>
        <option value="" disabled>Choose one</option>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  );
}

const EMPTY = FIELDS.reduce((acc, f) => ({ ...acc, [f.name]: '' }), {});
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function ContactScreen({ onNav }) {
  const [sent, setSent] = React.useState(false);
  const [sending, setSending] = React.useState(false);
  const [submitError, setSubmitError] = React.useState('');
  const [values, setValues] = React.useState(EMPTY);
  const [errors, setErrors] = React.useState({});
  const [shaking, setShaking] = React.useState({});
  const botRef = React.useRef(null);
  const { isMobile, isTablet } = window.useViewport();

  const onField = (name) => (e) => {
    const v = e.target.value;
    setValues((p) => ({ ...p, [name]: v }));
    // Clear the error as soon as they start fixing the field.
    setErrors((p) => (p[name] ? { ...p, [name]: undefined } : p));
  };

  const validate = () => {
    const errs = {};
    FIELDS.forEach((f) => {
      const val = (values[f.name] || '').trim();
      if (!val) errs[f.name] = f.options ? 'Please choose one' : 'Please fill this out';
      else if (f.type === 'email' && !EMAIL_RE.test(val)) errs[f.name] = 'Enter a valid email';
    });
    return errs;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      const s = {};
      Object.keys(errs).forEach((n) => { s[n] = true; });
      // Clear first, then re-apply on the next frame so the shake restarts every
      // submit even if a previous one is still animating (re-applying the same
      // CSS animation is otherwise a no-op). No remount, so typing keeps focus.
      setShaking({});
      requestAnimationFrame(() => requestAnimationFrame(() => setShaking(s)));
      return;
    }
    setErrors({});
    // Honeypot: a real person never fills this hidden field. If it's set, quietly
    // drop the (bot) submission while still showing the thank-you.
    if (botRef.current && botRef.current.value) { setSent(true); return; }

    setSubmitError('');
    setSending(true);
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: 'New Inquiry!',
          from_name: 'Laux Creatives Website',
          replyto: values.email,
          'Your names': values.names,
          'Email': values.email,
          'What are we photographing?': values.kind,
          'Your date': values.date,
          'Where are we headed?': values.headed,
          'How did you find Laux Creatives?': values.found,
          'Tell us more!': values.more,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setSent(true);
      } else {
        setSubmitError(data.message || 'Something went wrong sending your note. Please try again, or email evan@lauxcreatives.com.');
      }
    } catch (err) {
      setSubmitError('Could not send — please check your connection and try again, or email evan@lauxcreatives.com.');
    } finally {
      setSending(false);
    }
  };

  const reset = () => { setValues(EMPTY); setErrors({}); setShaking({}); setSubmitError(''); setSending(false); setSent(false); };

  return (
    <div style={{ background: 'var(--surface-page)' }}>
      <style>{`@keyframes lc-shake {
        10%, 90% { transform: translateX(-1px); }
        20%, 80% { transform: translateX(2px); }
        30%, 50%, 70% { transform: translateX(-5px); }
        40%, 60% { transform: translateX(5px); }
      }`}</style>
      <section style={{ maxWidth: '1180px', margin: '0 auto', padding: isMobile ? '56px 22px' : '84px 48px', display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: isMobile ? '40px' : '64px', alignItems: 'start' }}>
        <div>
          <Eyebrow tone="accent" style={{ marginBottom: '20px' }}>Say Hello</Eyebrow>
          <h1 className="lc-h1">Inquire About Wedding &amp; Family Photography near Chicago</h1>
          <div className="lc-sig">Let's tell your story.</div>
          <p style={{ fontFamily: 'var(--font-editorial)', fontSize: isMobile ? '17px' : '19px', lineHeight: 1.62, color: 'var(--lc-ink-soft)', marginTop: '22px', maxWidth: '440px', textWrap: 'pretty' }}>
            Tell us a little about your day. We read every note ourselves and reply within 24 hours.
          </p>
          <div style={{ marginTop: '34px', fontFamily: 'var(--font-label)', fontSize: '12px', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--lc-ink-muted)', lineHeight: 2.2 }}>
            Based in Warrenville, Illinois<br />Chicago &amp; Beyond
          </div>
          <img src="/assets/logos/badge-gold.png" alt="Laux Creatives — Chicago & Beyond" style={{ height: '96px', width: 'auto', marginTop: '30px', opacity: 0.95 }} />
        </div>

        <div style={{ background: 'var(--surface-card)', border: '1px solid var(--lc-line-soft)', boxShadow: 'var(--shadow-card)', padding: isMobile ? '26px 22px' : '40px' }}>
          {sent ? (
            <div style={{ textAlign: 'center', padding: '40px 12px' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '40px', color: 'var(--lc-ink)' }}>Thank you.</div>
              <p style={{ fontFamily: 'var(--font-editorial)', fontStyle: 'italic', fontSize: '19px', color: 'var(--lc-ink-soft)', marginTop: '12px' }}>
                We'll reply within 24 hours. We can't wait to hear more.
              </p>
              <div style={{ marginTop: '24px' }}><Button variant="ghost" onClick={reset}>Send another →</Button></div>
            </div>
          ) : (
            <form noValidate onSubmit={onSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {/* Honeypot — hidden from real users, catches bots. */}
              <input ref={botRef} type="text" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true"
                style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }} />
              {FIELDS.map((f) => {
                const err = errors[f.name];
                return (
                  <div
                    key={f.name}
                    onAnimationEnd={() => setShaking((p) => (p[f.name] ? { ...p, [f.name]: false } : p))}
                    style={{ animation: shaking[f.name] ? 'lc-shake 0.42s cubic-bezier(.36,.07,.19,.97) both' : undefined }}
                  >
                    {f.options ? (
                      <SelectField label={f.label} options={f.options} value={values[f.name]} onChange={onField(f.name)} invalid={!!err} />
                    ) : (
                    <Input
                      label={f.label}
                      type={f.type}
                      multiline={f.multiline}
                      placeholder={f.placeholder}
                      value={values[f.name]}
                      onChange={onField(f.name)}
                      aria-invalid={err ? 'true' : undefined}
                      style={err ? { borderBottom: '1px solid var(--status-danger)' } : undefined}
                    />
                    )}
                    {err ? (
                      <div style={{ marginTop: '7px', fontFamily: 'var(--font-label)', fontSize: '10px', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--status-danger)' }}>{err}</div>
                    ) : null}
                  </div>
                );
              })}
              {submitError ? (
                <div style={{ fontFamily: 'var(--font-editorial)', fontSize: '15px', lineHeight: 1.5, color: 'var(--status-danger)' }}>{submitError}</div>
              ) : null}
              <Button variant="primary" size="lg" as="button" type="submit" disabled={sending}>{sending ? 'Sending…' : 'Send the note'}</Button>
            </form>
          )}
        </div>
      </section>

      {/* After you send */}
      <section className="lc-sec lc-alt">
        <div className="lc-wrap">
          <SecHead title="What happens after you send a note" />
          <Steps items={AFTER_STEPS} />
        </div>
      </section>

      {/* Before you reach out */}
      <section className="lc-sec">
        <div className="lc-narrow">
          <SecHead title="Before you reach out" />
          <FAQ items={CONTACT_FAQ} />
          <div style={{ marginTop: '36px' }}><TextLink screen="Investment" onNav={onNav}>Still comparing? See packages and prices &rarr;</TextLink></div>
        </div>
      </section>
    </div>
  );
}

window.ContactScreen = ContactScreen;
