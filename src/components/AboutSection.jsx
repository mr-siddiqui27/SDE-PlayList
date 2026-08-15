import React, { useState } from 'react';
import { 
  Code2, 
  ExternalLink, 
  Terminal, 
  Cpu 
} from 'lucide-react';
import profileData from '../data/profile';

const AboutSection = () => {
  const [imgSrc, setImgSrc] = useState(profileData.photo);

  const handleImageError = () => {
    if (imgSrc !== profileData.fallbackPhoto) {
      setImgSrc(profileData.fallbackPhoto);
    }
  };

  return (
    <section 
      aria-label="About Section"
      className="relative z-10 w-full max-w-6xl mx-auto px-4 md:px-6 py-1 select-none animate-in fade-in duration-300 flex flex-col justify-center"
    >
      {/* Main Glass Card Container (Single-Screen Fit) */}
      <div className="relative bg-[#080A10]/68 backdrop-blur-[24px] border border-white/14 rounded-2xl p-4 md:p-5 max-h-[calc(100vh-175px)] md:max-h-[calc(100vh-185px)] overflow-y-auto lg:overflow-hidden flex flex-col justify-between shadow-[0_15px_40px_rgba(0,0,0,0.7)] custom-scrollbar">
        
        {/* Technical Corner Accent Brackets */}
        <div className="absolute top-2.5 left-2.5 w-2.5 h-2.5 border-t border-l border-[#FF7A00]/60 pointer-events-none" />
        <div className="absolute top-2.5 right-2.5 w-2.5 h-2.5 border-t border-r border-[#FF7A00]/60 pointer-events-none" />
        <div className="absolute bottom-2.5 left-2.5 w-2.5 h-2.5 border-b border-l border-[#FF7A00]/60 pointer-events-none" />
        <div className="absolute bottom-2.5 right-2.5 w-2.5 h-2.5 border-b border-r border-[#FF7A00]/60 pointer-events-none" />

        {/* Section Header */}
        <div className="pb-2 mb-3 border-b border-white/10 relative">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF7A00] shadow-[0_0_6px_#FF7A00]" />
                <h1 className="text-base md:text-lg lg:text-xl font-bold tracking-wider text-white">
                  ABOUT DSA MODE
                </h1>
              </div>
              <p className="text-[10px] font-mono text-[#8A8F98] tracking-widest mt-0.5">
                // DEVELOPER PROFILE
              </p>
            </div>

            <div className="hidden sm:flex items-center gap-1.5 text-[9px] font-mono text-[#FF7A00] bg-[#FF7A00]/10 border border-[#FF7A00]/30 px-2.5 py-0.5 rounded-full">
              <Cpu className="w-3 h-3" />
              <span>DSA//DEV_CORE</span>
            </div>
          </div>

          {/* Thin Orange Accent Line */}
          <div className="h-[1px] w-full bg-gradient-to-r from-[#FF7A00]/60 via-[#FF7A00]/20 to-transparent mt-2" />
        </div>

        {/* Grid Layout: Left Technical Specs, Center Profile Card, Right Intro & Links */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-center">
          
          {/* LEFT COLUMN: Compact Technical Information Panel */}
          <div className="lg:col-span-3 space-y-2.5">
            <div className="p-3 rounded-xl bg-white/5 border border-white/8 space-y-2">
              <div className="flex items-center gap-1.5 text-[11px] font-bold font-mono text-white tracking-wider border-b border-white/10 pb-1.5">
                <Terminal className="w-3 h-3 text-[#FF7A00]" />
                <span>SYSTEM INFO</span>
              </div>

              <div className="space-y-1.5 text-[10px] font-mono">
                <div className="flex items-center justify-between">
                  <span className="text-[#8A8F98]">MODE</span>
                  <span className="text-[#FF7A00] font-semibold">{profileData.techInfo.mode}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#8A8F98]">TRACKS</span>
                  <span className="text-white font-medium">{profileData.techInfo.tracks}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#8A8F98]">SOURCE</span>
                  <span className="text-white font-medium">{profileData.techInfo.source}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#8A8F98]">ENGINE</span>
                  <span className="text-white font-medium">{profileData.techInfo.engine}</span>
                </div>
                <div className="flex items-center justify-between pt-1 border-t border-white/5">
                  <span className="text-[#8A8F98]">STATUS</span>
                  <span className="text-[#FF7A00] font-bold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF7A00] animate-pulse" />
                    {profileData.techInfo.status}
                  </span>
                </div>
              </div>
            </div>

            <div className="hidden lg:block p-2.5 rounded-xl bg-white/3 border border-white/5 text-[10px] font-mono text-[#8A8F98] leading-relaxed">
              <p className="text-[#FF7A00] font-semibold mb-0.5">// MISSION</p>
              A soundtrack built for developers. Code. Focus. Conquer.
            </div>
          </div>

          {/* CENTER COLUMN: Developer Profile Photo Card */}
          <div className="lg:col-span-4 flex flex-col items-center">
            <div className="relative w-full max-w-[220px] md:max-w-[240px] lg:max-w-[250px] rounded-xl overflow-hidden border border-white/14 shadow-xl bg-[#080A10]/80 group">
              
              {/* Profile Image with Object-Cover */}
              <div className="relative w-full h-[200px] md:h-[230px] lg:h-[250px] overflow-hidden">
                <img 
                  src={imgSrc} 
                  onError={handleImageError}
                  alt={profileData.name} 
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080A10] via-transparent to-transparent opacity-60" />
              </div>

              {/* Photo Card Bottom Technical Tag */}
              <div className="p-2 text-center border-t border-white/10 bg-[#080B12]/90 flex items-center justify-center gap-1.5">
                <Code2 className="w-3.5 h-3.5 text-[#FF7A00]" />
                <span className="font-mono text-[11px] font-bold tracking-widest text-[#FF7A00]">
                  &lt;/&gt; DEVELOPER
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Name, Intro, Slogan & Social Buttons */}
          <div className="lg:col-span-5 space-y-3">
            {/* Name & Role */}
            <div>
              <h2 className="text-xl md:text-2xl font-black text-white tracking-wide">
                {profileData.name}
              </h2>
              <p className="text-[11px] font-mono text-[#8A8F98] mt-0.5 font-medium">
                {profileData.role}
              </p>
            </div>

            {/* Intro Copy */}
            <div className="space-y-1.5 text-xs text-[#E6E6E6]/90 leading-snug font-sans border-l-2 border-[#FF7A00]/50 pl-3 bg-white/3 py-1.5 rounded-r-lg">
              {profileData.intro.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Social Links Panel */}
            <div className="space-y-2 pt-1">
              <span className="text-[9px] font-mono text-[#8A8F98] tracking-widest uppercase font-semibold block">
                CONNECT / SOCIALS
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {/* Instagram Button */}
                <a
                  href={profileData.socials.instagram || '#'}
                  target={profileData.socials.instagram ? "_blank" : "_self"}
                  rel="noopener noreferrer"
                  className={`p-2 rounded-lg border flex items-center justify-between text-[10px] font-mono transition-all duration-200 ${
                    profileData.socials.instagram 
                      ? 'border-white/10 hover:border-[#FF7A00]/50 bg-white/5 hover:bg-white/10 text-white hover:text-[#FF7A00] hover:-translate-y-0.5 cursor-pointer' 
                      : 'border-white/5 bg-white/3 text-[#8A8F98]/50 cursor-not-allowed'
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    <svg className="w-3 h-3 text-[#FF7A00] fill-current" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                    <span className="font-semibold text-[10px]">INSTAGRAM</span>
                  </div>
                  <ExternalLink className="w-2.5 h-2.5 opacity-60" />
                </a>

                {/* GitHub Button */}
                <a
                  href={profileData.socials.github || '#'}
                  target={profileData.socials.github ? "_blank" : "_self"}
                  rel="noopener noreferrer"
                  className={`p-2 rounded-lg border flex items-center justify-between text-[10px] font-mono transition-all duration-200 ${
                    profileData.socials.github 
                      ? 'border-white/10 hover:border-[#FF7A00]/50 bg-white/5 hover:bg-white/10 text-white hover:text-[#FF7A00] hover:-translate-y-0.5 cursor-pointer' 
                      : 'border-white/5 bg-white/3 text-[#8A8F98]/50 cursor-not-allowed'
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    <svg className="w-3 h-3 text-[#FF7A00] fill-current" viewBox="0 0 24 24">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                    </svg>
                    <span className="font-semibold text-[10px]">GITHUB</span>
                  </div>
                  <ExternalLink className="w-2.5 h-2.5 opacity-60" />
                </a>

                {/* LinkedIn Button */}
                <a
                  href={profileData.socials.linkedin || '#'}
                  target={profileData.socials.linkedin ? "_blank" : "_self"}
                  rel="noopener noreferrer"
                  className={`p-2 rounded-lg border flex items-center justify-between text-[10px] font-mono transition-all duration-200 ${
                    profileData.socials.linkedin 
                      ? 'border-white/10 hover:border-[#FF7A00]/50 bg-white/5 hover:bg-white/10 text-[#FF7A00] hover:-translate-y-0.5 cursor-pointer' 
                      : 'border-white/5 bg-white/3 text-[#8A8F98]/50 cursor-not-allowed'
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    <svg className="w-3 h-3 text-[#FF7A00] fill-current" viewBox="0 0 24 24">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                    </svg>
                    <span className="font-semibold text-[10px]">LINKEDIN</span>
                  </div>
                  <ExternalLink className="w-2.5 h-2.5 opacity-60" />
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Closing Statement */}
        <div className="mt-4 pt-3 border-t border-white/10 text-center">
          <h3 className="text-sm md:text-base font-black tracking-widest text-[#FF7A00] drop-shadow-[0_0_10px_rgba(255,122,0,0.3)]">
            {profileData.slogan}
          </h3>
          <p className="text-[10px] font-mono text-[#8A8F98] mt-0.5 tracking-wider">
            {profileData.subSlogan}
          </p>
        </div>

      </div>
    </section>
  );
};

export default AboutSection;
