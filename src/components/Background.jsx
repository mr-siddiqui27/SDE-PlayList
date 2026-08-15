import React, { useState, useEffect } from 'react';
import codingWorkspace from '../assets/images/coding-workspace.png';

const Background = () => {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    // Disable parallax on touch devices or if reduced motion is preferred
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (isTouch || prefersReducedMotion) return;

    const handleMouseMove = (e) => {
      const { innerWidth, innerHeight } = window;
      const x = ((e.clientX / innerWidth) - 0.5) * 8; // -4px to +4px
      const y = ((e.clientY / innerHeight) - 0.5) * 6; // -3px to +3px
      setOffset({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Preset 12 ambient dust particle positions & delays
  const dustParticles = [
    { left: '15%', delay: '0s', duration: '14s', size: '2px' },
    { left: '28%', delay: '3s', duration: '16s', size: '3px' },
    { left: '42%', delay: '7s', duration: '12s', size: '2px' },
    { left: '55%', delay: '1s', duration: '18s', size: '2.5px' },
    { left: '68%', delay: '5s', duration: '15s', size: '2px' },
    { left: '82%', delay: '2s', duration: '17s', size: '3px' },
    { left: '22%', delay: '8s', duration: '13s', size: '2px' },
    { left: '35%', delay: '4s', duration: '19s', size: '2.5px' },
    { left: '48%', delay: '6s', duration: '14s', size: '2px' },
    { left: '62%', delay: '10s', duration: '16s', size: '3px' },
    { left: '75%', delay: '9s', duration: '15s', size: '2px' },
    { left: '88%', delay: '11s', duration: '13s', size: '2.5px' },
  ];

  return (
    <div className="fixed inset-0 w-full h-screen min-h-screen overflow-hidden select-none pointer-events-none z-0 bg-[#080B12]">
      
      {/* Layer 0: Fullscreen Background Image with Slow Zoom & Subtle Mouse Parallax */}
      <div 
        className="absolute inset-0 w-full h-full transition-transform duration-700 ease-out z-0"
        style={{
          transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`
        }}
      >
        <img
          src={codingWorkspace}
          alt="DSA MODE Coding Workspace"
          className="w-full h-full object-cover object-center animate-subtle-zoom scale-[1.01]"
        />
      </div>

      {/* Layer 1: Dark Cinematic Multi-Gradient Overlay */}
      <div className="absolute inset-0 bg-[#080B12]/35 mix-blend-multiply z-1" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#080B12]/50 via-transparent to-[#080B12]/70 z-1" />

      {/* Layer 1: Subtle Radial Vignette */}
      <div 
        className="absolute inset-0 z-1 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 45%, rgba(8, 11, 18, 0.75) 100%)'
        }}
      />

      {/* Layer 1: Ambient Desk/Monitor Soft Orange Lighting */}
      <div 
        className="absolute inset-0 z-1 pointer-events-none animate-ambient-glow"
        style={{
          background: 'radial-gradient(circle at 50% 65%, rgba(255, 122, 0, 0.16) 0%, transparent 60%)'
        }}
      />

      {/* Layer 5: Film Grain Texture Overlay */}
      <div 
        className="absolute inset-0 z-5 pointer-events-none opacity-[0.035] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
        }}
      />

      {/* Layer 5: Subtle Floating Ambient Dust Particles */}
      <div className="absolute inset-0 z-5 pointer-events-none overflow-hidden">
        {dustParticles.map((particle, idx) => (
          <div
            key={idx}
            className="absolute bottom-10 bg-[#FF7A00]/40 rounded-full animate-dust-float blur-[0.5px]"
            style={{
              left: particle.left,
              width: particle.size,
              height: particle.size,
              animationDelay: particle.delay,
              animationDuration: particle.duration
            }}
          />
        ))}
      </div>

    </div>
  );
};

export default Background;
