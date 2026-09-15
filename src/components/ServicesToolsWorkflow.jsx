import React, { useRef, useState, useEffect } from 'react';
import { Video, Sparkles, Film, Package, Share2, Palette, Scissors, Wand2, MonitorPlay, Layers, Box, Cpu, Send, Lightbulb, PenTool } from 'lucide-react';

const HorizontalCarousel = ({ children }) => {
  const sliderRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [showArrows, setShowArrows] = useState(false);

  useEffect(() => {
    const checkScrollable = () => {
      if (sliderRef.current) {
        setShowArrows(sliderRef.current.scrollWidth > sliderRef.current.clientWidth + 10);
      }
    };
    checkScrollable();
    window.addEventListener('resize', checkScrollable);
    return () => window.removeEventListener('resize', checkScrollable);
  }, [children]);

  const handleScroll = () => {
    if (!sliderRef.current) return;
    const slider = sliderRef.current;
    const maxScroll = slider.scrollWidth - slider.clientWidth;
    if (maxScroll <= 0) {
      setProgress(0);
      return;
    }
    setProgress(slider.scrollLeft / maxScroll);
  };

  const scrollByAmount = (offset) => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({ left: offset, behavior: 'smooth' });
    }
  };

  const handleMouseDown = (e) => {
    setIsDragging(true);
    setStartX(e.pageX - sliderRef.current.offsetLeft);
    setScrollLeft(sliderRef.current.scrollLeft);
    if (sliderRef.current) {
      sliderRef.current.style.scrollBehavior = 'auto';
      sliderRef.current.style.scrollSnapType = 'none';
    }
  };

  const handleMouseUpOrLeave = () => {
    setIsDragging(false);
    if (sliderRef.current) {
      sliderRef.current.style.scrollBehavior = 'smooth';
      sliderRef.current.style.scrollSnapType = 'x mandatory';
    }
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - sliderRef.current.offsetLeft;
    const walk = (x - startX) * 2;
    sliderRef.current.scrollLeft = scrollLeft - walk;
  };

  return (
    <div style={{ position: 'relative', width: '100%' }}>
      {showArrows && (
        <div style={{ 
          position: 'absolute', top: '50%', left: '-2rem', right: '-2rem', transform: 'translateY(-50%)',
          display: 'flex', justifyContent: 'space-between',
          pointerEvents: 'none', zIndex: 10
        }}>
          <button 
            onClick={() => scrollByAmount(-300)}
            style={{ 
              pointerEvents: 'auto',
              background: 'rgba(13,13,13,0.8)', border: '1px solid var(--border-light)',
              width: '40px', height: '40px', borderRadius: '50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', backdropFilter: 'blur(5px)',
              opacity: progress <= 0.01 ? 0 : 1, transition: 'opacity 0.3s ease',
              color: 'var(--text-primary)'
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M15 18l-6-6 6-6"/></svg>
          </button>
          <button 
            onClick={() => scrollByAmount(300)}
            style={{ 
              pointerEvents: 'auto',
              background: 'rgba(13,13,13,0.8)', border: '1px solid var(--border-light)',
              width: '40px', height: '40px', borderRadius: '50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', backdropFilter: 'blur(5px)',
              opacity: progress >= 0.99 ? 0 : 1, transition: 'opacity 0.3s ease',
              color: 'var(--text-primary)'
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M9 18l6-6-6-6"/></svg>
          </button>
        </div>
      )}

      <div 
        ref={sliderRef}
        onScroll={handleScroll}
        onMouseDown={handleMouseDown}
        onMouseLeave={handleMouseUpOrLeave}
        onMouseUp={handleMouseUpOrLeave}
        onMouseMove={handleMouseMove}
        style={{ 
          display: 'flex',
          flexWrap: 'nowrap',
          overflowX: 'auto',
          gap: '1.5rem',
          paddingBottom: '1rem',
          scrollBehavior: 'smooth',
          scrollSnapType: 'x mandatory',
          msOverflowStyle: 'none',
          scrollbarWidth: 'none',
          cursor: isDragging ? 'grabbing' : 'grab'
        }}
        className="horizontal-scroll"
      >
        {children}
      </div>

      {showArrows && (
        <div style={{ 
          width: '100px', height: '2px', 
          backgroundColor: 'rgba(255,255,255,0.1)', 
          margin: '2rem auto 0', 
          position: 'relative',
          borderRadius: '2px',
          overflow: 'hidden'
        }}>
          <div style={{ 
            position: 'absolute', top: 0, left: 0, bottom: 0, 
            backgroundColor: 'var(--accent)', 
            width: '100%',
            transform: 'translateX(' + (-100 + (progress * 100)) + '%)',
            transition: isDragging ? 'none' : 'transform 0.3s ease-out'
          }} />
        </div>
      )}
    </div>
  );
};

const ServiceItem = ({ icon: Icon, title, description }) => (
  <div style={{ display: 'flex', gap: '1rem', padding: '1.5rem', border: '1px solid var(--border-light)', backgroundColor: '#111', flex: '0 0 280px', scrollSnapAlign: 'start' }}>
    <Icon size={20} color="var(--accent)" strokeWidth={1.5} style={{ flexShrink: 0, marginTop: '2px' }} />
    <div>
      <h4 style={{ fontFamily: 'var(--font-hero)', fontSize: '1.1rem', letterSpacing: '0.05em', margin: '0 0 0.5rem 0', color: 'var(--text-primary)' }}>{title}</h4>
      <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5, margin: 0 }}>{description}</p>
    </div>
  </div>
);

const ToolItem = ({ icon: Icon, title }) => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem', padding: '1.5rem 1rem', border: '1px solid var(--border-light)', flex: '0 0 110px', scrollSnapAlign: 'start' }}>
    <Icon size={24} color="var(--accent)" strokeWidth={1} />
    <span style={{ fontFamily: 'var(--font-hero)', fontSize: '0.8rem', letterSpacing: '0.1em', color: 'var(--text-secondary)', textAlign: 'center' }}>{title}</span>
  </div>
);

const WorkflowStep = ({ num, title, icon: Icon }) => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', flex: '0 0 110px', position: 'relative', scrollSnapAlign: 'start' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
      <span style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', color: 'var(--accent)', fontSize: '1.5rem' }}>{num}</span>
      <Icon size={18} color="var(--text-secondary)" strokeWidth={1} />
    </div>
    <h4 style={{ fontFamily: 'var(--font-hero)', fontSize: '0.9rem', letterSpacing: '0.05em', margin: 0, color: 'var(--text-primary)' }}>{title}</h4>
  </div>
);

const ServicesToolsWorkflow = () => {
  return (
    <>
      <style>{`
        .horizontal-scroll::-webkit-scrollbar {
          display: none;
        }
      `}</style>
      
      <div id="services" className="border-box">
        <h3 className="section-title" style={{ marginBottom: '3rem' }}>SERVICES</h3>
        <HorizontalCarousel>
          <ServiceItem icon={Scissors} title="VIDEO EDITING" description="Professional cinematic editing with precise pacing and rhythm." />
          <ServiceItem icon={Sparkles} title="AI ADVERTISEMENTS" description="Next-generation commercials generated and enhanced by AI." />
          <ServiceItem icon={Film} title="AI FILMMAKING" description="End-to-end visual storytelling using advanced AI tools." />
          <ServiceItem icon={Package} title="PRODUCT COMMERCIALS" description="High-end product reveals and stylized advertisements." />
          <ServiceItem icon={Share2} title="SOCIAL MEDIA CONTENT" description="Engaging, high-retention vertical videos for modern platforms." />
          <ServiceItem icon={Palette} title="CREATIVE VISUALS" description="Bespoke visual artistry combining generative AI and motion." />
        </HorizontalCarousel>
      </div>

      <div className="border-box">
        <h3 className="section-title" style={{ marginBottom: '3rem' }}>TOOLS & SKILLS</h3>
        <HorizontalCarousel>
          <ToolItem icon={MonitorPlay} title="PREMIERE PRO" />
          <ToolItem icon={Layers} title="AFTER EFFECTS" />
          <ToolItem icon={Scissors} title="CAPCUT" />
          <ToolItem icon={MonitorPlay} title="ALIGHT MOTION" />
          <ToolItem icon={Cpu} title="AI VIDEO" />
          <ToolItem icon={Box} title="AI IMAGE GEN" />
          <ToolItem icon={Wand2} title="CREATIVE DIR." />
          <ToolItem icon={Film} title="CINEMATIC EDIT" />
        </HorizontalCarousel>
      </div>

      <div id="workflow" className="border-box">
        <h3 className="section-title" style={{ marginBottom: '4rem' }}>CREATIVE WORKFLOW</h3>
        <HorizontalCarousel>
          <WorkflowStep num="01" icon={Lightbulb} title="IDEA" />
          <WorkflowStep num="02" icon={PenTool} title="CONCEPT" />
          <WorkflowStep num="03" icon={Palette} title="AI VISUALS" />
          <WorkflowStep num="04" icon={Video} title="AI VIDEO" />
          <WorkflowStep num="05" icon={Scissors} title="EDITING" />
          <WorkflowStep num="06" icon={MonitorPlay} title="FINISHING" />
          <WorkflowStep num="07" icon={Send} title="DELIVERY" />
        </HorizontalCarousel>
      </div>

      <div id="process" className="border-box">
        <h3 className="section-title" style={{ marginBottom: '3rem' }}>PROCESS</h3>
        <HorizontalCarousel>
          {['CONCEPT', 'VISUAL DEVELOPMENT', 'AI PRODUCTION', 'EDITING', 'FINISHING', 'DELIVERY'].map((step, i) => (
            <div key={step} style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', padding: '1rem 1.5rem', border: '1px solid var(--border-light)', flex: '0 0 240px', scrollSnapAlign: 'start' }}>
              <div style={{ fontFamily: 'var(--font-hero)', color: 'var(--accent)', fontSize: '1rem', width: '24px' }}>0{i+1}</div>
              <div style={{ flexGrow: 1, height: '1px', background: 'var(--border-light)' }} />
              <h4 style={{ fontFamily: 'var(--font-sans)', fontSize: '0.85rem', letterSpacing: '0.1em', margin: 0, fontWeight: 500, textAlign: 'right' }}>{step}</h4>
            </div>
          ))}
        </HorizontalCarousel>
      </div>
    </>
  );
};

export default ServicesToolsWorkflow;
