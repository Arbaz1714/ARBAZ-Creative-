import React from 'react';

const Footer = () => {
  return (
    <footer style={{ 
      padding: '4rem 4vw', 
      borderTop: '1px solid var(--border-light)', 
      marginTop: '4rem',
      backgroundColor: 'var(--bg-panel)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '2rem'
    }}>
      <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(1.5rem, 5vw, 2.5rem)', letterSpacing: '0.05em', color: 'var(--accent)', margin: 0, textAlign: 'center' }}>
        ARBAZ / <span style={{ fontStyle: 'italic' }}>ROLLBAZZ</span>
      </h2>
      <div style={{ fontFamily: 'var(--font-hero)', fontSize: 'clamp(0.7rem, 2.5vw, 0.85rem)', letterSpacing: '0.2em', color: 'var(--text-secondary)', textAlign: 'center' }}>
        AI FILMMAKER • VIDEO EDITOR • CREATIVE VISUAL ARTIST
      </div>
      <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.75rem', color: '#555', marginTop: '2rem' }}>
        © 2026 ARBAZ. ALL RIGHTS RESERVED.
      </div>
    </footer>
  );
};

export default Footer;
