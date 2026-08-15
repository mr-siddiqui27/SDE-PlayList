import React, { useEffect, useRef } from 'react';
import { X, Volume2, Music, Play } from 'lucide-react';
import defaultArtwork from '../assets/images/coding-workspace.png';

const PlaylistDrawer = ({
  isOpen = false,
  onClose,
  playlist = [],
  currentSong,
  onSelectSong,
  isPlaying = false,
  isBuffering = false
}) => {
  const activeItemRef = useRef(null);

  // Handle Escape key listener & Body scroll lock
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen && onClose) {
        onClose();
      }
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  // Smooth Auto-scroll to active song when drawer opens or currentSong changes
  useEffect(() => {
    if (isOpen && activeItemRef.current) {
      const timer = setTimeout(() => {
        activeItemRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [isOpen, currentSong?.id]);

  const trackCount = playlist?.length || 0;
  const trackCountText = `${trackCount.toString().padStart(2, '0')} ${trackCount === 1 ? 'TRACK' : 'TRACKS'}`;

  return (
    <>
      {/* Subtle Backdrop Overlay */}
      <div 
        onClick={onClose}
        className={`fixed inset-0 bg-black/20 backdrop-blur-[2px] z-30 transition-opacity duration-300 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden="true"
      />

      {/* Floating Right-Side Glassmorphic Technical Drawer */}
      <div 
        className={`fixed top-0 right-0 h-screen w-[90vw] sm:w-[380px] md:w-[400px] max-w-[400px] bg-[#080A10]/68 backdrop-blur-[24px] border-l border-white/12 shadow-2xl z-40 flex flex-col justify-between select-none transition-transform duration-300 ease-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="DSA Playlist Drawer"
      >
        {/* Technical HUD Corner Accent Marks */}
        <div className="absolute top-3 left-3 w-2.5 h-2.5 border-t border-l border-[#FF7A00]/60 pointer-events-none" />
        <div className="absolute top-3 right-12 w-2.5 h-2.5 border-t border-r border-[#FF7A00]/60 pointer-events-none" />

        {/* Drawer Header Area */}
        <div className="relative">
          <div className="p-4 md:p-5 border-b border-white/10 flex items-center justify-between">
            <div className="min-w-0 pr-2">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF7A00] shadow-[0_0_8px_#FF7A00]" />
                <h2 className="text-base md:text-lg font-bold text-white tracking-wider">
                  DSA PLAYLIST
                </h2>
              </div>
              <div className="flex items-center gap-2.5 mt-1 text-[10px] font-mono">
                <span className="text-[#FF7A00] tracking-widest font-semibold uppercase shrink-0">
                  DSA//AUDIO
                </span>
                <span className="text-white/20">•</span>
                <span className="text-[#8A8F98] tracking-wider shrink-0">
                  MODE: DSA
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <span className="text-[10px] font-mono font-bold text-[#FF7A00] bg-[#FF7A00]/10 border border-[#FF7A00]/30 px-2 py-0.5 rounded tracking-wider">
                {trackCountText}
              </span>

              {/* Refined Circular Close Button */}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close playlist"
                className="w-8 h-8 rounded-full bg-white/5 border border-white/10 text-[#8A8F98] hover:text-[#FF7A00] hover:border-[#FF7A00]/40 transition-all duration-200 cursor-pointer flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Thin Orange Accent Line */}
          <div className="h-[1px] w-full bg-gradient-to-r from-[#FF7A00]/50 via-[#FF7A00]/20 to-transparent" />

          {/* Compact Now Playing Header Section */}
          {currentSong && (
            <div className="mx-4 mt-3 mb-1 px-3 py-2 rounded-xl bg-white/5 border border-white/8 flex items-center justify-between text-xs font-mono">
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF7A00] animate-pulse shrink-0" />
                <span className="text-[#FF7A00] font-semibold tracking-wider text-[10px] uppercase shrink-0">NOW PLAYING:</span>
                <span className="text-white font-bold truncate text-[11px]">{currentSong.title}</span>
              </div>
              <span className="text-[#8A8F98] text-[10px] shrink-0 font-medium ml-2">{currentSong.artist}</span>
            </div>
          )}
        </div>

        {/* Playlist Song Cards List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2.5 custom-scrollbar">
          {!playlist || playlist.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 text-[#8A8F98]">
              <Music className="w-10 h-10 text-[#FF7A00]/40 mb-3" />
              <p className="text-sm font-semibold text-white tracking-wider uppercase mb-1">
                NO TRACKS AVAILABLE
              </p>
              <p className="text-xs text-[#8A8F98]">
                Add songs to your DSA playlist.
              </p>
            </div>
          ) : (
            playlist.map((song, index) => {
              const isSelected = currentSong?.id === song.id;
              const trackNum = (index + 1).toString().padStart(2, '0');

              return (
                <div
                  key={song.id}
                  ref={isSelected ? activeItemRef : null}
                  aria-current={isSelected ? "true" : undefined}
                  onClick={() => onSelectSong && onSelectSong(song)}
                  className={`group relative p-2.5 rounded-xl cursor-pointer transition-all duration-200 flex items-center gap-3 ${
                    isSelected 
                      ? 'border border-[#FF7A00]/50 bg-[#FF7A00]/10 shadow-[0_0_15px_rgba(255,122,0,0.12)]' 
                      : 'border border-white/8 hover:border-white/20 bg-white/5 hover:bg-white/10 hover:translate-x-0.5'
                  }`}
                >
                  {/* Monospace Track Number */}
                  <span className={`text-xs font-mono w-5 shrink-0 text-center font-semibold ${
                    isSelected ? 'text-[#FF7A00]' : 'text-[#8A8F98] group-hover:text-white'
                  }`}>
                    {trackNum}
                  </span>

                  {/* Song Thumbnail (52px) */}
                  <div className="relative w-13 h-13 shrink-0 rounded-lg overflow-hidden border border-[#FF7A00]/30 shadow-md">
                    <img 
                      src={song.artwork || defaultArtwork} 
                      alt={song.title} 
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-[#080B12]/20" />
                  </div>

                  {/* Song Details */}
                  <div className="flex-1 min-w-0">
                    <h3 className={`text-xs md:text-sm font-bold tracking-wide truncate transition-colors duration-200 ${
                      isSelected ? 'text-[#FF7A00]' : 'text-white group-hover:text-[#FF7A00]'
                    }`}>
                      {song.title}
                    </h3>
                    <p className="text-[11px] text-[#8A8F98] font-medium truncate mt-0.5">
                      {song.artist}
                    </p>
                  </div>

                  {/* Differentiated Active Indicators (PLAYING / BUFFERING / PAUSED / INACTIVE) */}
                  <div className="shrink-0 p-1 flex items-center justify-center min-w-[32px]">
                    {isSelected ? (
                      isBuffering ? (
                        <span className="text-[9px] font-mono text-[#FF7A00] font-semibold animate-pulse tracking-wider">
                          CONNECTING
                        </span>
                      ) : isPlaying ? (
                        <div className="flex items-end gap-0.5 h-3.5">
                          <span className="w-0.5 bg-[#FF7A00] animate-[pulse_0.8s_ease-in-out_infinite] h-full rounded-full" />
                          <span className="w-0.5 bg-[#FF7A00] animate-[pulse_1.2s_ease-in-out_infinite] h-2/3 rounded-full" />
                          <span className="w-0.5 bg-[#FF7A00] animate-[pulse_1.0s_ease-in-out_infinite] h-4/5 rounded-full" />
                          <span className="w-0.5 bg-[#FF7A00] animate-[pulse_0.9s_ease-in-out_infinite] h-3/5 rounded-full" />
                        </div>
                      ) : (
                        <span className="text-[9px] font-mono text-[#FF7A00] font-semibold tracking-wider">
                          PAUSED
                        </span>
                      )
                    ) : (
                      <Play className="w-3.5 h-3.5 text-[#8A8F98] opacity-0 group-hover:opacity-100 transition-opacity duration-200 fill-current ml-0.5" />
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Drawer Footer Technical Branding */}
        <div className="p-3.5 border-t border-white/10 text-center text-[9px] font-mono text-[#8A8F98] tracking-[0.25em] uppercase flex items-center justify-between px-5">
          <span className="text-[#FF7A00]/80 font-semibold">DSA//FM</span>
          <span>AUDIO CORE ONLINE</span>
        </div>
      </div>
    </>
  );
};

export default PlaylistDrawer;
