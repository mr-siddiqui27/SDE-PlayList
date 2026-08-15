import React, { useRef, useState, useEffect } from 'react';
import { 
  Shuffle, 
  SkipBack, 
  Play,
  Pause, 
  SkipForward, 
  Repeat, 
  Volume2, 
  VolumeX,
  Heart, 
  MoreVertical 
} from 'lucide-react';
import defaultArtwork from '../assets/images/coding-workspace.png';

const formatTime = (seconds) => {
  if (!seconds || isNaN(seconds) || seconds < 0) return '00:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

const MusicPlayer = ({
  currentSong,
  isPlaying = false,
  isBuffering = false,
  currentTime = 0,
  duration = 0,
  volume = 75,
  playerReady = false,
  playerError = null,
  isShuffle = false,
  repeatMode = 'off',
  onPlayPause,
  onNext,
  onPrev,
  onToggleShuffle,
  onCycleRepeat,
  onSeek,
  onVolumeChange
}) => {
  const progressRef = useRef(null);
  const volumeRef = useRef(null);
  const [isFading, setIsFading] = useState(false);

  // Soft opacity fade transition on track change
  useEffect(() => {
    if (!currentSong?.id) return;
    setIsFading(true);
    const timer = setTimeout(() => setIsFading(false), 200);
    return () => clearTimeout(timer);
  }, [currentSong?.id]);

  // Safe defaults
  const songTitle = currentSong?.title || 'Kun Faya Kun';
  const songArtist = currentSong?.artist || 'A.R. Rahman';
  const songArtwork = currentSong?.artwork || defaultArtwork;

  const progressPercent = duration > 0 ? Math.min(100, Math.max(0, (currentTime / duration) * 100)) : 0;

  // Interactive Seeking
  const handleProgressClick = (e) => {
    if (!duration || !progressRef.current || !onSeek) return;
    const rect = progressRef.current.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const percent = Math.max(0, Math.min(1, clickX / rect.width));
    onSeek(percent * duration);
  };

  // Interactive Volume Adjustment
  const handleVolumeClick = (e) => {
    if (!volumeRef.current || !onVolumeChange) return;
    const rect = volumeRef.current.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const newVol = Math.round(Math.max(0, Math.min(1, clickX / rect.width)) * 100);
    onVolumeChange(newVol);
  };

  return (
    <div className="w-full max-w-[740px] mx-auto px-4 select-none">
      {/* Compact Horizontal Glass HUD Panel (Height ~140px) */}
      <div className="relative bg-[#080A10]/38 backdrop-blur-[18px] border border-white/14 rounded-2xl p-3.5 md:p-4 shadow-[0_0_20px_rgba(255,122,0,0.08)] shadow-black/80 flex items-center gap-4 overflow-hidden transition-all duration-300">
        
        {/* Technical Corner Accents */}
        <div className="absolute top-2 left-2 w-2 h-2 border-t border-l border-[#FF7A00]/50 pointer-events-none" />
        <div className="absolute top-2 right-2 w-2 h-2 border-t border-r border-[#FF7A00]/50 pointer-events-none" />
        <div className="absolute bottom-2 left-2 w-2 h-2 border-b border-l border-[#FF7A00]/50 pointer-events-none" />
        <div className="absolute bottom-2 right-2 w-2 h-2 border-b border-r border-[#FF7A00]/50 pointer-events-none" />

        {/* LEFT COLUMN: 80x80 Album Artwork with subtle fade */}
        <div className={`relative shrink-0 group transition-opacity duration-200 ${isFading ? 'opacity-40' : 'opacity-100'}`}>
          <div className="w-20 h-20 md:w-20 md:h-20 rounded-xl overflow-hidden border border-[#FF7A00]/30 shadow-md shadow-black/50 relative">
            <img 
              src={songArtwork} 
              alt="Track Artwork" 
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-[#080B12]/20" />
          </div>
        </div>

        {/* RIGHT COLUMN: Compact Metadata, Progress & Controls */}
        <div className="flex-1 min-w-0 flex flex-col justify-between h-20 md:h-20 py-0.5">
          
          {/* Top Row: Meta Header, Title, Artist & Actions */}
          <div className="flex items-center justify-between gap-2">
            <div className={`flex items-center gap-2.5 min-w-0 transition-opacity duration-200 ${isFading ? 'opacity-40' : 'opacity-100'}`}>
              {/* Dynamic Status Tag */}
              <span className="text-[9px] font-mono tracking-[0.2em] font-semibold uppercase shrink-0 flex items-center gap-1">
                {playerError ? (
                  <span className="text-red-400 font-bold">{playerError}</span>
                ) : isBuffering || !playerReady ? (
                  <span className="text-[#FF7A00] animate-pulse flex items-center gap-1">
                    <span className="w-1 h-1 rounded-full bg-[#FF7A00] animate-ping" />
                    CONNECTING...
                  </span>
                ) : (
                  <span className="text-[#FF7A00] flex items-center gap-1">
                    <span className={`w-1 h-1 rounded-full bg-[#FF7A00] ${isPlaying ? 'animate-pulse' : ''}`} />
                    NOW PLAYING
                  </span>
                )}
              </span>
              <span className="text-white/30 text-xs font-mono">•</span>
              <h2 className="text-sm md:text-base font-bold text-white tracking-wide truncate">
                {songTitle}
              </h2>
              <span className="text-[#8A8F98] text-xs font-medium truncate hidden sm:inline">
                — {songArtist}
              </span>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-1.5 shrink-0">
              <button 
                type="button" 
                aria-label="Favorite" 
                className="text-[#8A8F98] hover:text-[#FF7A00] transition-colors p-1 cursor-pointer"
              >
                <Heart className="w-3.5 h-3.5" />
              </button>
              <button 
                type="button" 
                aria-label="Options" 
                className="text-[#8A8F98] hover:text-white transition-colors p-1 cursor-pointer"
              >
                <MoreVertical className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Middle Row: Subtle Waveform & Interactive Progress Bar */}
          <div className="flex flex-col gap-0.5 w-full my-0.5">
            {/* Integrated Compact Waveform */}
            <div className="flex items-end gap-0.5 h-2 px-0.5 opacity-60">
              {[30, 70, 40, 85, 50, 95, 35, 65, 80, 45, 90, 60, 30, 75, 50, 85, 40, 70, 90, 55, 35, 80, 60, 40, 75, 90, 50].map((h, i) => (
                <div 
                  key={i} 
                  className={`w-full rounded-full transition-all duration-200 ${
                    isPlaying && !isBuffering && i < Math.floor((progressPercent / 100) * 27) ? 'bg-[#FF7A00]' : 'bg-white/20'
                  }`}
                  style={{ height: `${h * 0.1}px` }}
                />
              ))}
            </div>

            {/* Interactive Progress Track */}
            <div className="flex items-center gap-2">
              <span className="text-[9px] font-mono text-[#8A8F98] shrink-0 w-8">{formatTime(currentTime)}</span>
              <div 
                ref={progressRef}
                onClick={handleProgressClick}
                className="relative flex-1 h-1.5 bg-white/10 rounded-full cursor-pointer group py-1 -my-1"
              >
                <div className="absolute top-1/2 -translate-y-1/2 left-0 w-full h-1 bg-white/10 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-[#FF7A00] rounded-full shadow-[0_0_5px_#FF7A00] transition-all duration-100" 
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
                {playerReady && (
                  <div 
                    className="absolute top-1/2 -translate-y-1/2 w-2.5 h-2.5 bg-white border border-[#FF7A00] rounded-full shadow-[0_0_6px_#FF7A00] group-hover:scale-125 transition-transform duration-150" 
                    style={{ left: `calc(${progressPercent}% - 5px)` }}
                  />
                )}
              </div>
              <span className="text-[9px] font-mono text-[#8A8F98] shrink-0 w-8 text-right">{formatTime(duration)}</span>
            </div>
          </div>

          {/* Bottom Row: Control Buttons & Technical Label */}
          <div className="flex items-center justify-between gap-2">
            
            {/* Control Cluster */}
            <div className="flex items-center gap-3.5 md:gap-4 mx-auto sm:mx-0">
              {/* Shuffle Button */}
              <button 
                type="button" 
                aria-label="Shuffle" 
                onClick={onToggleShuffle}
                className={`transition-colors p-1 cursor-pointer ${
                  isShuffle ? 'text-[#FF7A00] drop-shadow-[0_0_8px_rgba(255,122,0,0.5)]' : 'text-[#8A8F98] hover:text-[#FF7A00]'
                }`}
              >
                <Shuffle className="w-3.5 h-3.5" />
              </button>

              {/* Previous Button */}
              <button 
                type="button" 
                aria-label="Previous" 
                onClick={onPrev}
                className="text-[#E6E6E6] hover:text-[#FF7A00] transition-colors p-1 cursor-pointer"
              >
                <SkipBack className="w-4 h-4 fill-current" />
              </button>

              {/* Main Play / Pause Button */}
              <button 
                type="button" 
                aria-label={isPlaying ? "Pause" : "Play"}
                onClick={onPlayPause}
                disabled={!playerReady}
                className={`w-9 h-9 rounded-full border border-[#FF7A00] bg-[#080B12]/80 text-[#FF7A00] hover:bg-[#FF7A00] hover:text-black shadow-[0_0_10px_rgba(255,122,0,0.3)] flex items-center justify-center transition-all duration-300 cursor-pointer active:scale-95 shrink-0 ${
                  !playerReady || isBuffering ? 'opacity-70 cursor-wait' : ''
                }`}
              >
                {isPlaying && !isBuffering ? (
                  <Pause className="w-3.5 h-3.5 fill-current" />
                ) : (
                  <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                )}
              </button>

              {/* Next Button */}
              <button 
                type="button" 
                aria-label="Next" 
                onClick={onNext}
                className="text-[#E6E6E6] hover:text-[#FF7A00] transition-colors p-1 cursor-pointer"
              >
                <SkipForward className="w-4 h-4 fill-current" />
              </button>

              {/* Repeat Button */}
              <button 
                type="button" 
                aria-label={`Repeat mode: ${repeatMode}`} 
                onClick={onCycleRepeat}
                className={`relative transition-colors p-1 cursor-pointer ${
                  repeatMode !== 'off' ? 'text-[#FF7A00] drop-shadow-[0_0_8px_rgba(255,122,0,0.5)]' : 'text-[#8A8F98] hover:text-[#FF7A00]'
                }`}
              >
                <Repeat className="w-3.5 h-3.5" />
                {repeatMode === 'one' && (
                  <span className="absolute -top-1 -right-1 text-[8px] font-mono font-bold text-[#FF7A00] leading-none">
                    1
                  </span>
                )}
              </button>
            </div>

            {/* Right: Volume & Technical Brand */}
            <div className="hidden sm:flex items-center gap-3 text-[9px] font-mono text-[#8A8F98]">
              <div 
                className="flex items-center gap-1.5 hover:text-[#E6E6E6] transition-colors cursor-pointer"
                onClick={() => onVolumeChange && onVolumeChange(volume === 0 ? 75 : 0)}
              >
                {volume === 0 ? (
                  <VolumeX className="w-3.5 h-3.5 text-red-400" />
                ) : (
                  <Volume2 className="w-3.5 h-3.5 text-[#8A8F98]" />
                )}
                <div 
                  ref={volumeRef}
                  onClick={handleVolumeClick}
                  className="w-12 h-1.5 bg-white/15 rounded-full overflow-hidden cursor-pointer relative py-0.5 -my-0.5"
                >
                  <div className="h-1 bg-white/15 rounded-full w-full">
                    <div 
                      className="h-full bg-[#E6E6E6] rounded-full" 
                      style={{ width: `${volume}%` }}
                    />
                  </div>
                </div>
              </div>
              <span className="text-[#FF7A00]/80 tracking-widest font-semibold uppercase text-[9px]">
                DSA//FM
              </span>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

export default MusicPlayer;
