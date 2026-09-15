import React, { useEffect, useRef } from 'react';

const Hero = () => {
  const canvasBgRef = useRef(null);
  const canvasFgRef = useRef(null);
  const containerRef = useRef(null);
  const frameCount = 240;

  const currentFrame = (index) => `${import.meta.env.BASE_URL}frames/frame_${index.toString().padStart(5, '0')}.jpg`;
  const currentMask = (index) => `${import.meta.env.BASE_URL}masks/frame_${index.toString().padStart(5, '0')}.png`;

  useEffect(() => {
    const canvasBg = canvasBgRef.current;
    const canvasFg = canvasFgRef.current;
    if (!canvasBg || !canvasFg) return;
    
    const contextBg = canvasBg.getContext('2d', { alpha: false });
    const contextFg = canvasFg.getContext('2d');
    
    const bgImages = [];
    const fgImages = [];
    
    const preloadImages = () => {
      for (let i = 1; i <= frameCount; i++) {
        const bgImg = new Image();
        bgImg.src = currentFrame(i);
        bgImages.push(bgImg);
        
        const fgImg = new Image();
        fgImg.src = currentMask(i);
        fgImages.push(fgImg);
        
        if (i === 1) {
          bgImg.onload = () => {
            canvasBg.width = 1920; 
            canvasBg.height = 1080;
            contextBg.drawImage(bgImg, 0, 0, canvasBg.width, canvasBg.height);
          };
          fgImg.onload = () => {
            canvasFg.width = 1920;
            canvasFg.height = 1080;
            contextFg.drawImage(fgImg, 0, 0, canvasFg.width, canvasFg.height);
          };
        }
      }
    };
    
    preloadImages();

    let ticking = false;

    const updateImages = (index) => {
      if (bgImages[index - 1] && bgImages[index - 1].complete) {
        contextBg.drawImage(bgImages[index - 1], 0, 0, canvasBg.width, canvasBg.height);
      }
      if (fgImages[index - 1] && fgImages[index - 1].complete) {
        contextFg.clearRect(0, 0, canvasFg.width, canvasFg.height);
        contextFg.drawImage(fgImages[index - 1], 0, 0, canvasFg.width, canvasFg.height);
      }
    };

    const handleScroll = () => {
      if (!containerRef.current) return;
      const { top, height } = containerRef.current.getBoundingClientRect();
      const scrollY = -top;
      
      const maxScroll = height - window.innerHeight;
      let scrollFraction = scrollY / maxScroll;
      scrollFraction = Math.max(0, Math.min(1, scrollFraction));
      
      const frameIndex = Math.min(
        frameCount,
        Math.max(1, Math.ceil(scrollFraction * frameCount))
      );
      
      if (!ticking) {
        window.requestAnimationFrame(() => {
          updateImages(frameIndex);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div ref={containerRef} style={{ height: '350vh', position: 'relative' }}>
      <div style={{ 
        position: 'sticky', 
        top: 0, 
        height: '100vh', 
        overflow: 'hidden', 
        backgroundColor: 'var(--bg-color)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        
        {/* LAYER 1: Background Canvas (Original JPG frames) */}
        <canvas
          ref={canvasBgRef}
          style={{ 
            position: 'absolute',
            inset: 0,
            width: '100%', 
            height: '100%', 
            objectFit: 'cover',
            zIndex: 1,
          }}
        />

        {/* LAYER 2: Giant PORTFOLIO typography (Sandwiched) */}
        <div style={{ 
          position: 'absolute', 
          zIndex: 2, 
          top: '12vh', /* Aligned with head/neck */
          left: 0,
          right: 0,
          fontFamily: 'var(--font-hero)', 
          fontSize: 'clamp(10rem, 20vw, 25rem)', 
          color: '#d6bc9f', /* Editorial cream */
          letterSpacing: '-0.01em', 
          lineHeight: 1, 
          textAlign: 'center', 
          whiteSpace: 'nowrap',
          textTransform: 'uppercase',
          pointerEvents: 'none',
        }}>
          PORTFOLIO
        </div>

        {/* LAYER 3: Foreground Character Mask (Transparent PNG masks) */}
        <canvas
          ref={canvasFgRef}
          style={{ 
            position: 'absolute',
            inset: 0,
            width: '100%', 
            height: '100%', 
            objectFit: 'cover',
            zIndex: 3,
            /* This canvas contains only the character, perfectly occluding the text */
          }}
        />

        {/* Layer 4: Subtle vignette */}
        <div style={{ 
          position: 'absolute', 
          inset: 0, 
          zIndex: 4,
          background: 'radial-gradient(circle, transparent 40%, rgba(13,13,13,0.85) 100%), linear-gradient(to top, rgba(13,13,13,0.95) 0%, transparent 25%, transparent 75%, rgba(13,13,13,0.9) 100%)',
          pointerEvents: 'none' 
        }} />

        {/* LAYER 5: Foreground UI */}
        <div style={{ position: 'absolute', zIndex: 5, inset: 0, padding: '3vw 4vw', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', pointerEvents: 'none' }}>
          
          {/* Top Bar */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div style={{ fontFamily: 'var(--font-sans)', color: 'var(--text-primary)', letterSpacing: '0.15em' }}>
              <h1 style={{ fontSize: '1.2rem', margin: 0, fontWeight: 500 }}>ARBAZ</h1>
              <p style={{ fontSize: '0.7rem', margin: '0.2rem 0 0 0', color: 'var(--accent)' }}>CREATIVE VISUALS</p>
            </div>
            
            <div style={{ fontFamily: 'var(--font-sans)', color: 'var(--text-primary)', letterSpacing: '0.1em' }}>
              <p style={{ fontSize: '0.8rem', margin: 0, fontWeight: 400 }}>2026</p>
            </div>
          </div>
          
          {/* Bottom Content Area */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '2rem', flexWrap: 'wrap' }}>
            
            {/* Left Info */}
            <div style={{ maxWidth: '450px', pointerEvents: 'auto' }}>
              <h2 style={{ fontFamily: 'var(--font-hero)', color: 'var(--text-primary)', fontSize: 'clamp(2rem, 4vw, 3.5rem)', marginBottom: '1.5rem', lineHeight: 1.1, letterSpacing: '0.02em' }}>
                AI FILMMAKER<br/>
                <span className="gold-text">& VIDEO EDITOR</span>
              </h2>
              <p style={{ fontFamily: 'var(--font-sans)', color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: 1.7, marginBottom: '2.5rem', fontWeight: 300 }}>
                I create cinematic AI advertisements, visual stories, product films and social content by combining AI, filmmaking and professional editing.
              </p>
              
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <a href="#work" className="btn btn-primary">VIEW MY WORK</a>
                <a href="#contact" className="btn">LET'S WORK TOGETHER</a>
              </div>
            </div>

            {/* Right Info */}
            <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
              <div style={{ width: '40px', height: '1px', backgroundColor: 'var(--accent)', marginBottom: '1rem' }} />
              <div style={{ fontFamily: 'var(--font-sans)', color: 'var(--text-secondary)', fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
                AVAILABLE WORLDWIDE
              </div>
            </div>
            
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
