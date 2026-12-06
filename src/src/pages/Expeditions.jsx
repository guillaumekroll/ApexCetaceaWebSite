import { useState } from 'react';
import { createPortal } from 'react-dom';
import { useTranslation } from 'react-i18next';

const MAPS_URL = 'https://www.google.fr/maps/place/APEX+CETACEA/@43.6547343,-1.4415508,889m/data=!3m2!1e3!4b1!4m6!3m5!1s0xd515bce0e0fb92b:0xbd701036f8131664!8m2!3d43.6547343!4d-1.4389705!16s%2Fg%2F11rfmz1n6q';
const EMBED_URL = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2795.0!2d-1.4389705!3d43.6547343!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd515bce0e0fb92b%3A0xbd701036f8131664!2sAPEX%20CETACEA!5e0!3m2!1sfr!2sfr!4v1710000000000!5m2!1sfr!2sfr';

function HeroBanner({ title, subtitle, bg }) {
  return (
    <section className="page-hero">
      <div style={{ position: 'absolute', inset: 0, backgroundImage: `url(${bg})`, backgroundSize: 'cover', backgroundPosition: 'top' }} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.05) 100%)' }} />
      <div className="container pb-5" style={{ position: 'relative', zIndex: 1 }}>
        <h1 className="section-title" style={{ fontSize: 'clamp(2rem,4.8vw,4rem)' }}>{title}</h1>
        {subtitle && <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '1.1rem', marginTop: '0.5rem', maxWidth: '700px' }}>{subtitle}</p>}
      </div>
    </section>
  );
}

const DEBUG_MODE = false;

function BookingPanel({ t }) {
  const [form, setForm] = useState({ firstname: '', lastname: '', phone: '', email: '', date: '', persons: '1', message: '' });
  const [status, setStatus] = useState(null); // null | 'sending' | 'success' | 'error'
  const [errorMsg, setErrorMsg] = useState('');
  const [debugInfo, setDebugInfo] = useState(null);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  // ── Bon cadeau ────────────────────────────────────────────────────────────
  const giftFormInit = { firstname: '', lastname: '', phone: '', email: '', gift_firstname: '', gift_lastname: '', gift_phone: '', gift_email: '', message: '' };
  const [showGiftModal, setShowGiftModal] = useState(false);
  const [giftForm, setGiftForm] = useState(giftFormInit);
  const [giftStatus, setGiftStatus] = useState(null); // null | 'sending' | 'success' | 'error'
  const [giftErrorMsg, setGiftErrorMsg] = useState('');

  const handleGiftChange = (e) => setGiftForm({ ...giftForm, [e.target.name]: e.target.value });

  const handleGiftSubmit = async (e) => {
    e.preventDefault();
    setGiftStatus('sending');
    setGiftErrorMsg('');
    try {
      const res = await fetch('/send_gift.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(giftForm),
      });
      const json = await res.json().catch(() => ({}));
      if (json.success) {
        setGiftStatus('success');
        setGiftForm(giftFormInit);
      } else {
        setGiftStatus('error');
        setGiftErrorMsg(json.errors ? json.errors.join(', ') : (json.error || 'Une erreur est survenue.'));
      }
    } catch {
      setGiftStatus('error');
      setGiftErrorMsg('Une erreur est survenue.');
    }
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    setErrorMsg('');
    setDebugInfo(null);

    const payload = JSON.stringify(form);
    const startTime = Date.now();

    try {
      const res = await fetch('/send_booking.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: payload,
      });

      const rawText = await res.text();
      const duration = Date.now() - startTime;
      let json = {};
      try { json = JSON.parse(rawText); } catch { /* pas du JSON */ }

      if (DEBUG_MODE) {
        setDebugInfo({
          url: '/send_booking.php',
          httpStatus: res.status,
          duration: `${duration}ms`,
          requestPayload: JSON.parse(payload),
          responseRaw: rawText,
          responseParsed: json,
        });
      }

      if (json.success) {
        setStatus('success');
        setShowSuccessModal(true);
        setForm({ firstname: '', lastname: '', phone: '', email: '', date: '', persons: '1', message: '' });
      } else {
        setStatus('error');
        setErrorMsg(json.errors ? json.errors.join(', ') : (json.error || t('expeditions.booking.form.error')));
      }
    } catch (err) {
      const duration = Date.now() - startTime;
      if (DEBUG_MODE) {
        setDebugInfo({
          url: '/send_booking.php',
          httpStatus: 'N/A (fetch failed)',
          duration: `${duration}ms`,
          requestPayload: JSON.parse(payload),
          responseRaw: String(err),
          responseParsed: null,
        });
      }
      setStatus('error');
      setErrorMsg(t('expeditions.booking.form.error'));
    }
  };

  const inputStyle = {
    width: '100%', background: '#111', border: '1px solid rgba(255,255,255,0.1)',
    color: '#fff', padding: '0.7rem 1rem', fontSize: '0.9rem', outline: 'none',
  };
  const labelStyle = {
    fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.1em',
    textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)',
    marginBottom: '0.35rem', display: 'block',
  };

  return (
    <>
    {/* ── MODAL SUCCÈS ── */}
    {showSuccessModal && createPortal(
      <div
        style={{ position: 'fixed', inset: 0, zIndex: 99998, background: 'rgba(0,0,0,0.75)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}
        onClick={() => setShowSuccessModal(false)}
      >
        <div
          style={{ background: '#0d0d0d', border: '1px solid rgba(0,180,216,0.4)', borderRadius: '4px', maxWidth: '480px', width: '100%', padding: '2.5rem 2rem', textAlign: 'center' }}
          onClick={e => e.stopPropagation()}
        >
          <div style={{ width: '3rem', height: '3rem', borderRadius: '50%', border: '2px solid #00b4d8', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem', color: '#00b4d8', fontSize: '1.4rem' }}>✓</div>
          <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: '1.6rem', textTransform: 'uppercase', color: '#fff', marginBottom: '1rem', letterSpacing: '0.05em' }}>
            Demande envoyée
          </h3>
          <p style={{ color: 'rgba(255,255,255,0.6)', lineHeight: 1.8, marginBottom: '2rem', fontSize: '0.95rem' }}>
            Votre demande de réservation a bien été transmise. Nous reviendrons vers vous dans les plus brefs délais afin de traiter votre demande.
          </p>
          <button onClick={() => setShowSuccessModal(false)} className="btn btn-primary w-100">Fermer</button>
        </div>
      </div>,
      document.body
    )}

    {/* ── MODAL BON CADEAU ── */}
    {showGiftModal && createPortal(
      <div
        style={{ position: 'fixed', inset: 0, zIndex: 99998, background: 'rgba(0,0,0,0.75)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem', overflowY: 'auto' }}
        onClick={() => setShowGiftModal(false)}
      >
        <div
          style={{ background: '#0d0d0d', border: '1px solid rgba(0,180,216,0.4)', borderRadius: '4px', maxWidth: '560px', width: '100%', padding: '2rem', margin: 'auto' }}
          onClick={e => e.stopPropagation()}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: '1.4rem', textTransform: 'uppercase', color: '#fff', margin: 0, letterSpacing: '0.05em' }}>
              🎁 Bon cadeau
            </h3>
            <button onClick={() => setShowGiftModal(false)} style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.4)', cursor: 'pointer', fontSize: '1.3rem', lineHeight: 1 }}>✕</button>
          </div>

          {giftStatus === 'success' ? (
            <div style={{ textAlign: 'center', padding: '2rem 0' }}>
              <div style={{ width: '3rem', height: '3rem', borderRadius: '50%', border: '2px solid #00b4d8', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem', color: '#00b4d8', fontSize: '1.4rem' }}>✓</div>
              <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '1.5rem', lineHeight: 1.8 }}>Votre demande de bon cadeau a bien été transmise. Nous reviendrons vers vous dans les plus brefs délais afin de traiter votre demande.</p>
              <button onClick={() => setShowGiftModal(false)} className="btn btn-primary w-100">Fermer</button>
            </div>
          ) : (
            <form onSubmit={handleGiftSubmit}>
              <p style={{ color: '#00b4d8', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>Vos coordonnées</p>
              <div className="row g-2" style={{ marginBottom: '1.25rem' }}>
                {[['firstname', 'col-12 col-sm-6', 'Prénom'], ['lastname', 'col-12 col-sm-6', 'Nom'], ['phone', 'col-12 col-sm-6', 'Téléphone'], ['email', 'col-12 col-sm-6', 'Email']].map(([name, cls, label]) => (
                  <div key={name} className={cls}>
                    <label style={{ fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', marginBottom: '0.35rem', display: 'block' }}>
                      {label} <span style={{ color: '#00b4d8' }}>*</span>
                    </label>
                    <input
                      type={name === 'email' ? 'email' : name === 'phone' ? 'tel' : 'text'}
                      name={name} value={giftForm[name]} onChange={handleGiftChange} required disabled={giftStatus === 'sending'}
                      style={{ width: '100%', background: '#111', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', padding: '0.7rem 1rem', fontSize: '0.9rem', outline: 'none' }}
                      onFocus={e => e.target.style.borderColor = '#00b4d8'}
                      onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                    />
                  </div>
                ))}
              </div>

              <p style={{ color: '#00b4d8', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>Bénéficiaire</p>
              <div className="row g-2" style={{ marginBottom: '1.25rem' }}>
                {[['gift_firstname', 'col-12 col-sm-6', 'Prénom'], ['gift_lastname', 'col-12 col-sm-6', 'Nom'], ['gift_phone', 'col-12 col-sm-6', 'Téléphone'], ['gift_email', 'col-12 col-sm-6', 'Email']].map(([name, cls, label]) => (
                  <div key={name} className={cls}>
                    <label style={{ fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', marginBottom: '0.35rem', display: 'block' }}>
                      {label} <span style={{ color: '#00b4d8' }}>*</span>
                    </label>
                    <input
                      type={name === 'gift_email' ? 'email' : name === 'gift_phone' ? 'tel' : 'text'}
                      name={name} value={giftForm[name]} onChange={handleGiftChange} required disabled={giftStatus === 'sending'}
                      style={{ width: '100%', background: '#111', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', padding: '0.7rem 1rem', fontSize: '0.9rem', outline: 'none' }}
                      onFocus={e => e.target.style.borderColor = '#00b4d8'}
                      onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                    />
                  </div>
                ))}
              </div>

              <div style={{ marginBottom: '1.25rem' }}>
                <label style={{ fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', marginBottom: '0.35rem', display: 'block' }}>Message (optionnel)</label>
                <textarea
                  name="message" value={giftForm.message} onChange={handleGiftChange} rows={3} disabled={giftStatus === 'sending'}
                  style={{ width: '100%', background: '#111', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', padding: '0.7rem 1rem', fontSize: '0.9rem', outline: 'none', resize: 'vertical' }}
                  onFocus={e => e.target.style.borderColor = '#00b4d8'}
                  onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                />
              </div>

              {giftStatus === 'error' && (
                <div style={{ background: 'rgba(255,60,60,0.1)', border: '1px solid rgba(255,60,60,0.4)', borderRadius: '8px', padding: '0.75rem 1rem', color: '#ff6b6b', fontSize: '0.85rem', marginBottom: '1rem' }}>
                  ⚠ {giftErrorMsg}
                </div>
              )}
              <button type="submit" className="btn btn-primary w-100" disabled={giftStatus === 'sending'}>
                {giftStatus === 'sending' ? '…' : 'Envoyer la demande'}
              </button>
            </form>
          )}
        </div>
      </div>,
      document.body
    )}

    <div id="reserver" style={{ background: '#0d0d0d', border: '1px solid rgba(255,255,255,0.06)', padding: '2rem' }}>
      {/* ── DEBUG POPUP ── */}
      {DEBUG_MODE && debugInfo && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 99999, background: 'rgba(0,0,0,0.85)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }} onClick={() => setDebugInfo(null)}>
          <div style={{ background: '#0d1117', border: '1px solid #30363d', borderRadius: '12px', maxWidth: '700px', width: '100%', maxHeight: '90vh', overflow: 'auto', padding: '1.5rem', fontFamily: 'monospace', fontSize: '0.82rem' }} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <span style={{ color: '#58a6ff', fontWeight: 700, fontSize: '1rem' }}>🔍 Debug — send_booking.php</span>
              <button onClick={() => setDebugInfo(null)} style={{ background: 'none', border: 'none', color: '#8b949e', cursor: 'pointer', fontSize: '1.2rem' }}>✕</button>
            </div>

            {/* HTTP Status */}
            <div style={{ marginBottom: '1rem' }}>
              <div style={{ color: '#8b949e', marginBottom: '0.25rem' }}>HTTP Status</div>
              <div style={{ color: debugInfo.httpStatus === 200 ? '#3fb950' : '#f85149', fontWeight: 700, fontSize: '1.1rem' }}>{debugInfo.httpStatus} — {debugInfo.duration}</div>
            </div>

            {/* URL */}
            <div style={{ marginBottom: '1rem' }}>
              <div style={{ color: '#8b949e', marginBottom: '0.25rem' }}>URL appelée</div>
              <div style={{ color: '#e3b341' }}>{window.location.origin}{debugInfo.url}</div>
            </div>

            {/* Payload envoyé */}
            <div style={{ marginBottom: '1rem' }}>
              <div style={{ color: '#8b949e', marginBottom: '0.25rem' }}>Payload envoyé (JSON)</div>
              <pre style={{ background: '#161b22', border: '1px solid #30363d', borderRadius: '6px', padding: '0.75rem', color: '#e6edf3', margin: 0, whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>{JSON.stringify(debugInfo.requestPayload, null, 2)}</pre>
            </div>

            {/* Réponse brute */}
            <div style={{ marginBottom: '1rem' }}>
              <div style={{ color: '#8b949e', marginBottom: '0.25rem' }}>Réponse brute du serveur</div>
              <pre style={{ background: '#161b22', border: '1px solid #30363d', borderRadius: '6px', padding: '0.75rem', color: debugInfo.responseParsed?.success ? '#3fb950' : '#f85149', margin: 0, whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>{debugInfo.responseRaw || '(vide)'}</pre>
            </div>

            {/* Réponse parsée */}
            {debugInfo.responseParsed && (
              <div style={{ marginBottom: '1rem' }}>
                <div style={{ color: '#8b949e', marginBottom: '0.25rem' }}>Réponse parsée</div>
                <pre style={{ background: '#161b22', border: '1px solid #30363d', borderRadius: '6px', padding: '0.75rem', color: '#e6edf3', margin: 0, whiteSpace: 'pre-wrap' }}>{JSON.stringify(debugInfo.responseParsed, null, 2)}</pre>
              </div>
            )}

            <div style={{ color: '#8b949e', fontSize: '0.75rem', marginTop: '0.5rem' }}>Cliquer en dehors pour fermer • Mettre <code style={{ color: '#e3b341' }}>DEBUG_MODE = false</code> avant la mise en prod</div>
          </div>
        </div>
      )}
      {/* Prix */}
      <div className="price-tag" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', width: '100%', marginBottom: '1.5rem' }}>
        <div style={{ flexShrink: 0 }}>
          <div className="price-amount">{t('expeditions.booking.price')}</div>
          <div className="price-label">{t('expeditions.booking.priceLabel')}</div>
        </div>
        {/* Bon cadeau */}
        <div style={{ textAlign: 'right', flexShrink: 0 }}>
          <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.75rem', marginBottom: '0.4rem' }}>
            {t('expeditions.booking.giftText')}
          </div>
          <button
            onClick={() => { setShowGiftModal(true); setGiftStatus(null); setGiftErrorMsg(''); }}
            style={{
              display: 'inline-block', fontFamily: "'Barlow Condensed', sans-serif",
              fontWeight: 700, fontSize: '0.75rem', letterSpacing: '0.1em',
              textTransform: 'uppercase', color: '#fff', border: '1px solid rgba(255,255,255,0.3)',
              padding: '0.4rem 0.75rem', background: 'none', cursor: 'pointer', whiteSpace: 'nowrap',
            }}
          >
            🎁 {t('expeditions.booking.gift')}
          </button>
        </div>
      </div>

      {/* Titre formulaire */}
      <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.85rem', marginBottom: '1.25rem' }}>
        {t('expeditions.booking.intro')}
      </p>

      {/* Formulaire */}
      {status === 'success' ? (
        <div style={{ background: 'rgba(0,180,216,0.1)', border: '1px solid #00b4d8', borderRadius: '30px', padding: '1.5rem', color: '#00b4d8', textAlign: 'center' }}>
          ✓ {t('expeditions.booking.form.success')}
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <div className="row g-2">
            {[
              ['firstname', 'col-12 col-sm-6'], ['lastname', 'col-12 col-sm-6'],
              ['phone', 'col-12 col-sm-6'], ['email', 'col-12 col-sm-6'],
              ['date', 'col-12 col-sm-6'], ['persons', 'col-12 col-sm-6'],
            ].map(([field, cls]) => (
              <div key={field} className={cls}>
                <label style={labelStyle}>
                  {t(`expeditions.booking.form.${field}`)} <span style={{ color: '#00b4d8' }}>*</span>
                </label>
                <input
                  type={field === 'email' ? 'email' : field === 'date' ? 'date' : field === 'persons' ? 'number' : field === 'phone' ? 'tel' : 'text'}
                  name={field}
                  value={form[field]}
                  onChange={handleChange}
                  required
                  disabled={status === 'sending'}
                  min={field === 'persons' ? 1 : undefined}
                  max={field === 'persons' ? 10 : undefined}
                  style={inputStyle}
                  onFocus={e => e.target.style.borderColor = '#00b4d8'}
                  onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                />
              </div>
            ))}
            <div className="col-12">
              <label style={labelStyle}>{t('expeditions.booking.form.message')}</label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={3}
                disabled={status === 'sending'}
                style={{ ...inputStyle, resize: 'vertical' }}
                onFocus={e => e.target.style.borderColor = '#00b4d8'}
                onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
              />
            </div>
            {/* Message d'erreur */}
            {status === 'error' && (
              <div className="col-12">
                <div style={{ background: 'rgba(255,60,60,0.1)', border: '1px solid rgba(255,60,60,0.4)', borderRadius: '8px', padding: '0.75rem 1rem', color: '#ff6b6b', fontSize: '0.85rem' }}>
                  ⚠ {errorMsg}
                </div>
              </div>
            )}
            <div className="col-12">
              <button type="submit" className="btn btn-primary w-100" disabled={status === 'sending'}>
                {status === 'sending' ? '…' : t('expeditions.booking.form.submit')}
              </button>
            </div>
          </div>
        </form>
      )}

      {/* Séparateur */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', margin: '1.5rem 0' }} />

      {/* Contact direct */}
      <div style={{ marginBottom: '1rem' }}>
        <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
          {t('expeditions.booking.contactDirect')}
        </p>
        <a href={`tel:${t('expeditions.booking.phone')}`} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'rgba(255,255,255,0.65)', textDecoration: 'none', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#00b4d8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
            <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.8a19.79 19.79 0 01-3.07-8.67A2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92z"/>
          </svg>
          {t('expeditions.booking.phone')}
        </a>
        <a href={`mailto:${t('expeditions.booking.email')}`} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'rgba(255,255,255,0.65)', textDecoration: 'none', fontSize: '0.9rem' }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#00b4d8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
          </svg>
          {t('expeditions.booking.email')}
        </a>
      </div>

      {/* WhatsApp + Instagram */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
        <a
          href="https://wa.me/33610762816"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-outline-light"
          style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', justifyContent: 'center' }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
          {t('expeditions.booking.whatsapp')}
        </a>
        <a
          href="https://www.instagram.com/apexcetacea/"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-outline-light"
          style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', justifyContent: 'center' }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
          </svg>
          {t('expeditions.booking.instagram')}
        </a>
      </div>

      {/* Localisation */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', marginTop: '1.5rem', paddingTop: '1.5rem' }}>
        <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
          {t('location.label')}
        </p>
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start', marginBottom: '1rem' }}>
          <span style={{ color: '#00b4d8', fontSize: '1rem', flexShrink: 0 }}>📍</span>
          <div>
            <div style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.85rem', fontWeight: 500 }}>{t('location.detail')}</div>
            <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem' }}>{t('location.address')}</div>
          </div>
        </div>
        <div style={{ position: 'relative', width: '100%', paddingBottom: '56%' }}>
          <iframe
            src={EMBED_URL}
            title="Apex Cetacea — Port de Capbreton"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            style={{
              position: 'absolute', inset: 0,
              width: '100%', height: '100%',
              border: 0, filter: 'grayscale(40%) contrast(1.05)',
            }}
            allowFullScreen
          />
        </div>
        <a
          href={MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'block', marginTop: '0.75rem', textAlign: 'center',
            color: '#00b4d8', fontSize: '0.8rem', textDecoration: 'none',
            fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700,
            letterSpacing: '0.08em', textTransform: 'uppercase',
          }}
        >
          {t('location.openMaps')} →
        </a>
      </div>
    </div>
    </>
  );
}

export default function Expeditions() {
  const { t } = useTranslation();

  const steps = t('expeditions.steps.items', { returnObjects: true });
  const equipmentItems = t('expeditions.practical.equipment.items', { returnObjects: true });
  const pricingItems = t('expeditions.practical.pricing.items', { returnObjects: true });
  const faqItems = t('expeditions.faq.items', { returnObjects: true });

  return (
    <>
      <HeroBanner
        title={t('expeditions.hero.title')}
        subtitle={t('expeditions.hero.subtitle')}
        bg="/images/observation.jpg"
      />

      {/* Layout principal 2 colonnes */}
      <section className="section section-dark">
        <div className="container">
          <div className="row g-5">

            {/* ── Colonne gauche : contenu ── */}
            {/* Sur mobile : order-2 (après le formulaire) / Sur desktop : order-1 */}
            <div className="col-12 col-lg-7 order-2 order-lg-1">

              {/* Intro */}
              <p style={{ color: '#00b4d8', fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: '1.1rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '2.5rem' }}>
                {t('expeditions.intro')}
              </p>

              {/* Déroulement */}
              <span className="section-label d-block mb-2">{t('expeditions.steps.label')}</span>
              <div style={{ borderLeft: '3px solid #00b4d8', paddingLeft: '2rem', marginBottom: '1.5rem' }}>
                <h2 className="section-title mb-0">{t('expeditions.steps.title')}</h2>
              </div>
              <div style={{ marginBottom: '3rem' }}>
                {steps.map((step, i) => (
                  <div key={step.id || i} style={{
                    display: 'flex', gap: '1.5rem', padding: '1.5rem 0',
                    borderBottom: '1px solid rgba(255,255,255,0.07)', alignItems: 'flex-start',
                  }}>
                    <div style={{
                      flexShrink: 0, width: '2.25rem', height: '2.25rem',
                      borderRadius: '50%', border: '2px solid #00b4d8',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: '#00b4d8', fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: '0.95rem',
                    }}>
                      {i + 1}
                    </div>
                    <div>
                      <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: '1.3rem', textTransform: 'uppercase', color: '#fff', marginBottom: '0.5rem' }}>
                        {step.title}
                      </h3>
                      <p style={{ color: 'rgba(255,255,255,0.65)', lineHeight: 1.8, marginBottom: 0 }}>
                        {step.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Détails pratiques */}
              <div style={{ borderLeft: '3px solid #00b4d8', paddingLeft: '2rem', marginBottom: '1.5rem' }}>
                <h2 className="section-title mb-0">{t('expeditions.practical.title')}</h2>
              </div>
              <div className="row g-3" style={{ marginBottom: '3rem' }}>
                {[
                  { key: 'duration', content: <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.875rem', lineHeight: 1.7, marginBottom: 0 }}>{t('expeditions.practical.duration.text')}</p> },
                  { key: 'capacity', content: <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.875rem', lineHeight: 1.7, marginBottom: 0 }}>{t('expeditions.practical.capacity.text')}</p> },
                  { key: 'equipment', content: <ul style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.875rem', lineHeight: 1.7, paddingLeft: '1rem', marginBottom: 0 }}>{equipmentItems.map((item, i) => <li key={i}>{item}</li>)}</ul> },
                  { key: 'pricing', content: <ul style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.875rem', lineHeight: 1.7, paddingLeft: '1rem', marginBottom: 0 }}>{pricingItems.map((item, i) => <li key={i}>{item}</li>)}</ul> },
                ].map(({ key, content }) => (
                  <div key={key} className="col-12 col-sm-6">
                    <div style={{
                      background: 'linear-gradient(135deg, rgba(0,180,216,0.1) 0%, rgba(0,180,216,0.03) 100%)',
                      border: '1px solid rgba(0,180,216,0.35)',
                      padding: '1.25rem 1.5rem',
                      height: '100%',
                    }}>
                      <h4 style={{ fontFamily: "'Barlow Condensed', sans-serif", textTransform: 'uppercase', color: '#00b4d8', fontSize: '0.85rem', letterSpacing: '0.12em', fontWeight: 700, marginBottom: '0.6rem' }}>
                        {t(`expeditions.practical.${key}.title`)}
                      </h4>
                      {content}
                    </div>
                  </div>
                ))}
              </div>

              {/* Équipe */}
              <div style={{ paddingTop: '40px' }} />
              <span className="section-label d-block mb-2">{t('expeditions.team.title')}</span>
              <div style={{ borderLeft: '3px solid #00b4d8', paddingLeft: '2rem', marginBottom: '1rem' }}>
                <h2 className="section-title mb-0">{t('expeditions.team.subtitle')}</h2>
              </div>
              <p style={{ color: 'rgba(255,255,255,0.6)', lineHeight: 1.8, marginBottom: '2rem' }}>
                {t('expeditions.team.text')}
              </p>
              <div className="row g-4" style={{ marginBottom: '3rem' }}>
                {t('expeditions.team.members', { returnObjects: true }).map((member, i) => (
                  <div key={i} className="col-12 col-sm-4">
                    <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '4px', overflow: 'hidden' }}>
                      <img
                        src={member.photo}
                        alt={member.name}
                        style={{ width: '100%', aspectRatio: '3/4', objectFit: 'cover', objectPosition: 'top', display: 'block' }}
                      />
                      <div style={{ padding: '1rem' }}>
                        <p style={{ color: '#00b4d8', fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase', margin: '0 0 0.25rem' }}>{member.role}</p>
                        <p style={{ color: '#fff', fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: '1.1rem', margin: '0 0 0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{member.name}</p>
                        <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.85rem', lineHeight: 1.6, margin: 0 }}>{member.bio}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* FAQ */}
              <div style={{ borderLeft: '3px solid #00b4d8', paddingLeft: '2rem', marginBottom: '1.5rem' }}>
                <h2 className="section-title mb-0">{t('expeditions.faq.title')}</h2>
              </div>
              {faqItems.map((item, i) => (
                <details key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.07)', paddingBottom: '0.75rem', marginBottom: '0.75rem' }}>
                  <summary style={{
                    cursor: 'pointer', fontFamily: "'Barlow Condensed', sans-serif",
                    fontWeight: 700, fontSize: '1rem', color: '#fff',
                    textTransform: 'uppercase', letterSpacing: '0.05em',
                    listStyle: 'none', display: 'flex', justifyContent: 'space-between',
                    alignItems: 'center', paddingTop: '0.5rem',
                  }}>
                    {item.q}
                    <span style={{ color: '#00b4d8', fontSize: '1.3rem', lineHeight: 1, flexShrink: 0, marginLeft: '1rem' }}>+</span>
                  </summary>
                  <div style={{ color: 'rgba(255,255,255,0.6)', marginTop: '0.6rem', lineHeight: 1.8, fontSize: '0.9rem' }}>
                    {item.a.split('\n').map((line, j) => {
                      if (line.startsWith('•')) return (
                        <div key={j} style={{ display: 'flex', gap: '0.5rem', paddingLeft: '0.5rem', marginBottom: '0.15rem' }}>
                          <span style={{ color: '#00b4d8', flexShrink: 0 }}>•</span>
                          <span>{line.slice(1).trim()}</span>
                        </div>
                      );
                      if (line === '') return <div key={j} style={{ height: '0.5rem' }} />;
                      return <p key={j} style={{ margin: 0 }}>{line}</p>;
                    })}
                  </div>
                </details>
              ))}
            </div>

            {/* ── Colonne droite : formulaire sticky ── */}
            {/* Sur mobile : order-1 (en premier) / Sur desktop : order-2 sticky */}
            <div className="col-12 col-lg-5 order-1 order-lg-2">
              <div style={{ position: 'sticky', top: '5rem' }}>
                <BookingPanel t={t} />
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
