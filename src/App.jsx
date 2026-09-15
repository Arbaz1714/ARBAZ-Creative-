import React from 'react';
import Hero from './components/Hero';
import TableOfContents from './components/TableOfContents';
import About from './components/About';
import SelectedWork from './components/SelectedWork';
import ServicesToolsWorkflow from './components/ServicesToolsWorkflow';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Hero />
      <div style={{ position: 'relative', zIndex: 10, background: 'var(--bg-color)' }}>
        <div className="editorial-container" style={{ display: 'flex', flexDirection: 'column', gap: '3vw', paddingBottom: '3vw' }}>
          <TableOfContents />
          <About />
          <SelectedWork />
          <ServicesToolsWorkflow />
          <Contact />
        </div>
        <Footer />
      </div>
    </>
  );
}

export default App;
