import React, { useRef, useEffect, useState } from 'react';
import { useInView } from 'framer-motion';



const ProjectCard = ({ project }) => {
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const isContainerInView = useInView(containerRef, { once: true, amount: 0.1 });
  const isVideoInView = useInView(containerRef, { once: false, amount: 0.5 });
  const [hasError, setHasError] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (isVideoInView && videoRef.current) {
      videoRef.current.play().catch(() => {});
    } else if (videoRef.current) {
      videoRef.current.pause();
    }
  }, [isVideoInView]);

  const cardWidth = project.format === '9:16' ? 'clamp(200px, 22vw, 280px)' : 'clamp(320px, 39vw, 497px)';

  return (
    <div 
      ref={containerRef} 
      style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        flex: '0 0 auto',
        width: cardWidth,
        scrollSnapAlign: 'start',
        cursor: 'pointer'
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Sleek Borderless Container */}
      <div style={{ 
        position: 'relative', 
        width: '100%', 
        aspectRatio: project.format === '9:16' ? '9/16' : '16/9',
        backgroundColor: 'rgba(255,255,255,0.03)', 
        overflow: 'hidden',
        borderRadius: '8px',
      }}>
        {isContainerInView && project.src && !hasError ? (
          <video
            ref={videoRef}
            src={project.src}
            muted
            loop
            playsInline
            preload="metadata"
            onError={() => setHasError(true)}
            style={{ 
              width: '100%', 
              height: '100%', 
              objectFit: 'contain',
              transition: 'transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1)',
              transform: project.rotate90 
                ? (isHovered ? 'rotate(-90deg) scale(1.8666)' : 'rotate(-90deg) scale(1.7777)')
                : (isHovered ? 'scale(1.05)' : 'scale(1)')
            }}
          />
        ) : (
          <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)', fontSize: '0.7rem', letterSpacing: '0.1em' }}>
            {hasError ? 'UNAVAILABLE' : (project.src ? 'LOADING...' : 'MISSING')}
          </div>
        )}
        
        {/* Play Icon Fallback */}
        {!isVideoInView && project.src && !hasError && (
          <div style={{ 
            position: 'absolute', 
            top: '50%', left: '50%', 
            transform: 'translate(-50%, -50%)', 
            width: '40px', height: '40px', 
            borderRadius: '50%', 
            backgroundColor: 'rgba(0,0,0,0.6)', 
            display: 'flex', alignItems: 'center', justifyContent: 'center', 
            pointerEvents: 'none',
            opacity: isHovered ? 1 : 0.7,
            transition: 'opacity 0.3s ease'
          }}>
             <svg width="14" height="14" viewBox="0 0 24 24" fill="var(--accent)"><path d="M8 5v14l11-7z"/></svg>
          </div>
        )}
      </div>
      
      {/* Reference Layout: Title on left, Meta/Category on right */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'baseline', 
        marginTop: '1.25rem',
        padding: '0 0.5rem'
      }}>
        <h4 style={{ 
          fontFamily: 'var(--font-hero)', 
          fontSize: '1rem', 
          margin: 0, 
          letterSpacing: '0.08em', 
          fontWeight: 400, 
          color: isHovered ? 'var(--accent)' : 'var(--text-primary)', 
          transition: 'color 0.3s ease' 
        }}>
          {project.title}
        </h4>
        <span style={{ 
          fontFamily: 'var(--font-sans)', 
          color: 'var(--text-secondary)', 
          fontSize: '0.7rem', 
          letterSpacing: '0.1em',
          textTransform: 'uppercase'
        }}>
          {project.format}
        </span>
      </div>
    </div>
  );
};

const SelectedWork = () => {
  const sliderRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const projects = [
    { num: '01', title: 'PERFUME ADS', category: 'Product Ad', src: `${import.meta.env.BASE_URL}videos/perfume_ads.mp4`, format: '9:16' },
    { num: '02', title: 'FOGG MASTER', category: 'Advertisement', src: `${import.meta.env.BASE_URL}videos/fogg_master.mp4`, format: '16:9' },
    { num: '03', title: 'HAWKINS', category: 'Product Ad', src: `${import.meta.env.BASE_URL}videos/hawkins.mp4`, format: '9:16' },
    { num: '04', title: 'RAMPUR MOVIE', category: 'AI Film', src: `${import.meta.env.BASE_URL}videos/rampur_movie.mp4`, format: '16:9' },
    { num: '05', title: 'RESTAURANT ADS', category: 'Commercial', src: `${import.meta.env.BASE_URL}videos/restaurant_ads.mp4`, format: '16:9' },
    { num: '06', title: 'CLOTH REVEAL', category: 'Social Content', src: `${import.meta.env.BASE_URL}videos/cloth_reveal.mp4`, format: '9:16' },
    { num: '07', title: 'JEWELLERY REVEAL', category: 'Product Ad', src: `${import.meta.env.BASE_URL}videos/jewellery_reveal.mp4`, format: '9:16' },
    { num: '08', title: 'RESTAURANT MENU', category: 'Social Content', src: `${import.meta.env.BASE_URL}videos/restaurant_menu.mp4`, format: '16:9', rotate90: true }, 
  ];

  const handleScroll = () => {
    if (!sliderRef.current) return;
    const slider = sliderRef.current;
    const maxScroll = slider.scrollWidth - slider.clientWidth;
    if (maxScroll <= 0) return;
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
      sliderRef.current.style.scrollSnapType = 'none';
      sliderRef.current.style.scrollBehavior = 'auto';
    }
  };

  const handleMouseUpOrLeave = () => {
    setIsDragging(false);
    if (sliderRef.current) {
      sliderRef.current.style.scrollSnapType = 'x mandatory';
      sliderRef.current.style.scrollBehavior = 'smooth';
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
    <div id="work" style={{ padding: '6rem 0', position: 'relative' }}>
      
      {/* Centered Hierarchy Header exactly matching the reference */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '4rem', textAlign: 'center' }}>
        <span style={{ 
          fontFamily: 'var(--font-sans)', 
          color: 'var(--accent)', 
          fontSize: '0.75rem', 
          letterSpacing: '0.2em', 
          textTransform: 'uppercase',
          marginBottom: '1rem' 
        }}>FEATURED PROJECTS</span>
        
        <h3 style={{ 
          fontFamily: 'var(--font-hero)', 
          color: 'var(--text-primary)', 
          fontSize: 'clamp(2rem, 3.5vw, 3rem)', 
          margin: '0 0 1rem 0',
          fontWeight: 400,
          letterSpacing: '0.02em',
        }}>Some of My Recent Work</h3>
        
        <div style={{ width: '50px', height: '2px', backgroundColor: 'var(--accent)' }} />
      </div>

      <div style={{ position: 'relative', width: '100%' }}>
        
        {/* Navigation Arrows */}
        <div style={{ 
          position: 'absolute', top: '50%', left: 0, right: 0, transform: 'translateY(-50%)',
          display: 'flex', justifyContent: 'space-between',
          padding: '0 2vw', pointerEvents: 'none', zIndex: 10
        }}>
          <button 
            onClick={() => scrollByAmount(-500)}
            style={{ 
              pointerEvents: 'auto',
              background: 'rgba(13,13,13,0.8)', border: '1px solid var(--border-light)',
              width: '48px', height: '48px', borderRadius: '50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', backdropFilter: 'blur(5px)',
              opacity: progress <= 0.01 ? 0 : 1, transition: 'opacity 0.3s ease',
              color: 'var(--text-primary)'
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M15 18l-6-6 6-6"/></svg>
          </button>
          <button 
            onClick={() => scrollByAmount(500)}
            style={{ 
              pointerEvents: 'auto',
              background: 'rgba(13,13,13,0.8)', border: '1px solid var(--border-light)',
              width: '48px', height: '48px', borderRadius: '50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', backdropFilter: 'blur(5px)',
              opacity: progress >= 0.99 ? 0 : 1, transition: 'opacity 0.3s ease',
              color: 'var(--text-primary)'
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M9 18l6-6-6-6"/></svg>
          </button>
        </div>

        {/* Horizontal Carousel */}
        <div 
          ref={sliderRef}
          onScroll={handleScroll}
          onMouseDown={handleMouseDown}
          onMouseLeave={handleMouseUpOrLeave}
          onMouseUp={handleMouseUpOrLeave}
          onMouseMove={handleMouseMove}
          style={{ 
            display: 'flex', 
            gap: '3vw',
            padding: '0 4vw',
            overflowX: 'auto',
            scrollSnapType: 'x mandatory',
            scrollBehavior: 'smooth',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
            cursor: isDragging ? 'grabbing' : 'grab'
          }}
        >
          <style>{`
            #work div::-webkit-scrollbar {
              display: none;
            }
          `}</style>
          
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} />
          ))}
        </div>
      </div>

      {/* Progress Indicator */}
      <div style={{ 
        width: '200px', height: '2px', 
        backgroundColor: 'rgba(255,255,255,0.1)', 
        margin: '4rem auto 0', 
        position: 'relative',
        borderRadius: '2px',
        overflow: 'hidden'
      }}>
        <div style={{ 
          position: 'absolute', top: 0, left: 0, bottom: 0, 
          backgroundColor: 'var(--accent)', 
          width: '100%',
          transform: `translateX(${-100 + (progress * 100)}%)`,
          transition: isDragging ? 'none' : 'transform 0.3s ease-out'
        }} />
      </div>
    </div>
  );
};

export default SelectedWork;
