import React from 'react';

const About = () => {
  return (
    <div id="about" className="border-box" style={{ padding: 'clamp(3rem, 5vw, 6rem) clamp(2rem, 4vw, 4rem)' }}>
      <h3 className="section-title" style={{ marginBottom: '4rem' }}>ABOUT</h3>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 400px), 1fr))', gap: '4rem', alignItems: 'center' }}>
        
        <div>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2rem, 5vw, 4rem)', lineHeight: 1.1, marginBottom: '1.5rem' }}>
            ARBAZ / <span style={{ fontStyle: 'italic', color: 'var(--accent)' }}>ROLLBAZZ</span>
          </h2>
          <div style={{ fontFamily: 'var(--font-hero)', color: 'var(--accent)', letterSpacing: '0.15em', fontSize: '0.9rem', marginBottom: '3rem' }}>
            VIDEO EDITOR • AI FILMMAKER • AI ADVERTISEMENT CREATOR
          </div>
          <p style={{ fontSize: '1.1rem', lineHeight: 1.8, color: 'var(--text-secondary)', fontWeight: 300, marginBottom: '1.5rem', maxWidth: '600px' }}>
            I specialize in <span style={{ color: 'var(--text-primary)' }}>cinematic video editing</span> and <span style={{ color: 'var(--text-primary)' }}>AI filmmaking</span>. By blending traditional editing techniques with cutting-edge AI production, I create stunning AI advertisements, product commercials, and compelling social media creative content.
          </p>
          <p style={{ fontSize: '1.1rem', lineHeight: 1.8, color: 'var(--text-secondary)', fontWeight: 300, maxWidth: '600px' }}>
            My approach focuses on powerful visual storytelling—crafting high-end editorial experiences that capture attention and drive performance.
          </p>
        </div>

        {/* Portrait / About Visual */}
        <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderLeft: '1px solid var(--border-light)' }}>
           <img 
             src={`${import.meta.env.BASE_URL}about-image.jpg`}
             alt="Arbaz Rollbazz" 
             style={{ 
               width: '100%', 
               height: '100%',
               maxHeight: '400px',
               objectFit: 'contain',
               padding: '2rem'
             }} 
           />
           <div style={{ position: 'absolute', right: 0, bottom: 0, padding: '1rem', borderTop: '1px solid var(--border-light)', borderLeft: '1px solid var(--border-light)' }}>
             <span style={{ fontFamily: 'var(--font-hero)', letterSpacing: '0.2em', fontSize: '0.7rem', color: 'var(--accent)' }}>BASED IN INDIA</span>
           </div>
        </div>

      </div>
    </div>
  );
};

export default About;
