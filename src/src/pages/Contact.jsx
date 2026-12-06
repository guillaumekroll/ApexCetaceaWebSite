import { useState } from 'react';
import { useTranslation } from 'react-i18next';

export default function Contact() {
  const { t } = useTranslation();
  const [form, setForm] = useState({ firstname: '', lastname: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState(null);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('success');
  };

  const inputStyle = {
    width: '100%', background: '#1a1a1a', border: '1px solid rgba(255,255,255,0.1)',
    color: '#fff', padding: '0.75rem 1rem', fontSize: '0.95rem', outline: 'none',
  };
  const labelStyle = {
    fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.1em',
    textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)', marginBottom: '0.4rem', display: 'block',
  };

  return (
    <>
      <section style={{ position: 'relative', height: '40vh', minHeight: '280px', display: 'flex', alignItems: 'flex-end', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'url(/images/hero-bg.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.05) 100%)' }} />
        <div className="container pb-5" style={{ position: 'relative', zIndex: 1 }}>
          <h1 className="section-title" style={{ fontSize: 'clamp(2rem,4.8vw,4rem)' }}>{t('contact.hero.title')}</h1>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <div className="row g-5">
            <div className="col-12 col-lg-7">
              {status === 'success' ? (
                <div style={{ background: 'rgba(0,180,216,0.1)', border: '1px solid #00b4d8', padding: '1.5rem', color: '#00b4d8' }}>
                  {t('contact.form.success')}
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="row g-3">
                    <div className="col-12 col-sm-6">
                      <label style={labelStyle}>{t('contact.form.firstname')} <span style={{ color: '#00b4d8' }}>*</span></label>
                      <input type="text" name="firstname" value={form.firstname} onChange={handleChange} required style={inputStyle} onFocus={e => e.target.style.borderColor = '#00b4d8'} onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'} />
                    </div>
                    <div className="col-12 col-sm-6">
                      <label style={labelStyle}>{t('contact.form.lastname')} <span style={{ color: '#00b4d8' }}>*</span></label>
                      <input type="text" name="lastname" value={form.lastname} onChange={handleChange} required style={inputStyle} onFocus={e => e.target.style.borderColor = '#00b4d8'} onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'} />
                    </div>
                    <div className="col-12">
                      <label style={labelStyle}>{t('contact.form.email')} <span style={{ color: '#00b4d8' }}>*</span></label>
                      <input type="email" name="email" value={form.email} onChange={handleChange} required style={inputStyle} onFocus={e => e.target.style.borderColor = '#00b4d8'} onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'} />
                    </div>
                    <div className="col-12">
                      <label style={labelStyle}>{t('contact.form.subject')}</label>
                      <input type="text" name="subject" value={form.subject} onChange={handleChange} style={inputStyle} onFocus={e => e.target.style.borderColor = '#00b4d8'} onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'} />
                    </div>
                    <div className="col-12">
                      <label style={labelStyle}>{t('contact.form.message')} <span style={{ color: '#00b4d8' }}>*</span></label>
                      <textarea name="message" value={form.message} onChange={handleChange} required rows={5} style={{ ...inputStyle, resize: 'vertical' }} onFocus={e => e.target.style.borderColor = '#00b4d8'} onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'} />
                    </div>
                    <div className="col-12">
                      <button type="submit" className="btn btn-primary btn-lg">{t('contact.form.submit')}</button>
                    </div>
                  </div>
                </form>
              )}
            </div>

            <div className="col-12 col-lg-4 offset-lg-1">
              <div style={{ borderLeft: '3px solid #00b4d8', paddingLeft: '1.5rem' }}>
                <h4 style={{ fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 800, fontSize: '1.2rem', textTransform: 'uppercase', color: '#fff', marginBottom: '1rem' }}>
                  Apex Cetacea
                </h4>
                <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.875rem', lineHeight: 1.8 }}>
                  Port de Capbreton<br />
                  Landes, France<br /><br />
                  <a href="mailto:info@apex-cetacea.com" style={{ color: '#00b4d8', textDecoration: 'none' }}>
                    info@apex-cetacea.com
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
