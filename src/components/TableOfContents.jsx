import React from 'react';

const TOCItem = ({ num, title, link }) => (
  <a href={link} style={{
    display: 'flex',
    alignItems: 'baseline',
    gap: '2rem',
    padding: '1.5rem 0',
    borderBottom: '1px solid var(--border-light)',
    textDecoration: 'none',
    color: 'var(--text-primary)',
    transition: 'all 0.3s ease',
    cursor: 'pointer'
  }}
  onMouseOver={(e) => {
    e.currentTarget.style.color = 'var(--accent)';
    e.currentTarget.style.paddingLeft = '1rem';
  }}
  onMouseOut={(e) => {
    e.currentTarget.style.color = 'var(--text-primary)';
    e.currentTarget.style.paddingLeft = '0';
  }}>
    <span style={{ fontFamily: 'var(--font-hero)', fontSize: '1rem', color: 'var(--accent)' }}>{num}</span>
    <span style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', fontStyle: 'italic', letterSpacing: '0.05em' }}>{title}</span>
  </a>
);

const TableOfContents = () => {
  return (
    <div className="border-box" style={{ marginTop: '0', gridColumn: '1 / -1' }}>
      <h3 className="section-title" style={{ marginBottom: '3rem' }}>TABLE OF CONTENTS</h3>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '0 4rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <TOCItem num="01" title="About" link="#about" />
          <TOCItem num="02" title="Services" link="#services" />
          <TOCItem num="03" title="Selected Work" link="#work" />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <TOCItem num="04" title="Workflow" link="#workflow" />
          <TOCItem num="05" title="Process" link="#process" />
          <TOCItem num="06" title="Contact" link="#contact" />
        </div>
      </div>
    </div>
  );
};

export default TableOfContents;
