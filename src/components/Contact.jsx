import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = `Hello Arbaz!%0A%0AName: ${formData.name}%0AEmail: ${formData.email}%0ASubject: ${formData.subject}%0A%0AMessage:%0A${formData.message}`;
    window.open(`https://wa.me/917979941775?text=${text}`, '_blank');
  };

  const inputStyle = {
    width: '100%',
    background: 'transparent',
    border: 'none',
    borderBottom: '1px solid var(--border-light)',
    padding: '1rem 0',
    color: 'var(--text-primary)',
    fontFamily: 'var(--font-sans)',
    fontSize: '0.9rem',
    outline: 'none',
    marginBottom: '2rem'
  };

  return (
    <div id="contact" className="border-box" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 400px), 1fr))', gap: '4rem', padding: 'clamp(3rem, 5vw, 6rem) clamp(2rem, 4vw, 4rem)' }}>
      
      <div>
        <h3 className="section-title" style={{ marginBottom: '3rem' }}>CONTACT</h3>
        <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2.5rem, 6vw, 5rem)', lineHeight: 1, margin: '0 0 2rem 0', fontStyle: 'italic', color: 'var(--accent)' }}>
          Let's Work<br/>Together.
        </h2>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginTop: '3rem' }}>
          <div>
            <div style={{ fontFamily: 'var(--font-hero)', fontSize: '0.75rem', color: 'var(--text-secondary)', letterSpacing: '0.1em' }}>EMAIL</div>
            <a href="mailto:arbazrollbazz@gmail.com" style={{ fontFamily: 'var(--font-sans)', fontSize: 'clamp(1rem, 2.5vw, 1.2rem)', color: 'var(--text-primary)', textDecoration: 'none' }}>arbazrollbazz@gmail.com</a>
          </div>
          <div>
            <div style={{ fontFamily: 'var(--font-hero)', fontSize: '0.75rem', color: 'var(--text-secondary)', letterSpacing: '0.1em' }}>WHATSAPP</div>
            <a href="https://wa.me/917979941775" target="_blank" rel="noreferrer" style={{ fontFamily: 'var(--font-sans)', fontSize: 'clamp(1rem, 2.5vw, 1.2rem)', color: 'var(--text-primary)', textDecoration: 'none' }}>+91 7979941775</a>
          </div>
          <div style={{ marginTop: '1rem', fontFamily: 'var(--font-hero)', fontSize: '0.9rem', color: 'var(--accent)', letterSpacing: '0.2em' }}>
            AVAILABLE WORLDWIDE
          </div>
        </div>
      </div>

      <div style={{ padding: 'clamp(1.5rem, 4vw, 3rem)', backgroundColor: '#111', border: '1px solid var(--border-light)' }}>
        <form onSubmit={handleSubmit}>
          <input style={inputStyle} type="text" name="name" placeholder="YOUR NAME" required onChange={handleChange} />
          <input style={inputStyle} type="email" name="email" placeholder="YOUR EMAIL" required onChange={handleChange} />
          <input style={inputStyle} type="text" name="subject" placeholder="SUBJECT" required onChange={handleChange} />
          <textarea style={{ ...inputStyle, minHeight: '100px', resize: 'vertical' }} name="message" placeholder="YOUR MESSAGE" required onChange={handleChange} />
          
          <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '1rem' }}>
            SEND MESSAGE
          </button>
        </form>
      </div>

    </div>
  );
};

export default Contact;
