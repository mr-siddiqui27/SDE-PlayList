import React, { useState, useEffect, useCallback, useMemo } from 'react';
import Background from './components/Background';
import Navbar from './components/Navbar';
import MusicPlayer from './components/MusicPlayer';
import YouTubePlayer from './components/YouTubePlayer';
import PlaylistDrawer from './components/PlaylistDrawer';
import AboutSection from './components/AboutSection';
import { modes } from './data/modes';
import { playlists } from './data/playlists';
import { getTracksByMode } from './utils/playlistUtils';

function App() {
  const [currentMode, setCurrentMode] = useState('dsa');
  const [activeTab, setActiveTab] = useState('home'); // 'home' | 'about'
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Single source of truth for active mode playlist
  const activePlaylist = useMemo(() => {
    const sourcePlaylist = playlists[currentMode] || playlists.dsa;
    return getTracksByMode(sourcePlaylist, currentMode);
  }, [currentMode]);

  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [currentSong, setCurrentSong] = useState(activePlaylist[0] || null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(75);
  const [seekTime, setSeekTime] = useState(null);
  const [isShuffle, setIsShuffle] = useState(false);
  const [repeatMode, setRepeatMode] = useState('off'); // 'off' | 'all' | 'one'
  const [playerReady, setPlayerReady] = useState(false);
  const [playerError, setPlayerError] = useState(null);
  const [isPlaylistOpen, setIsPlaylistOpen] = useState(false);

  // Navigation handlers
  const handleNavigateHome = useCallback(() => {
    setActiveTab('home');
  }, []);

  const handleNavigateAbout = useCallback(() => {
    setActiveTab('about');
  }, []);

  // Play a specific song by index
  const playSong = useCallback((index) => {
    if (!activePlaylist || index < 0 || index >= activePlaylist.length) return;
    setCurrentSongIndex(index);
    setCurrentSong(activePlaylist[index]);
    setCurrentTime(0);
    setDuration(0);
    setSeekTime(0);
    setIsBuffering(true);
    setIsPlaying(true);
    setPlayerError(null);
    setTimeout(() => setSeekTime(null), 50);
  }, [activePlaylist]);

  // Mode switching function
  const switchMode = useCallback((modeId) => {
    const targetModeObj = modes.find((m) => m.id === modeId);
    if (!targetModeObj || !targetModeObj.enabled) return;

    if (currentMode === modeId) return;

    const source = playlists[modeId];
    const newPlaylist = source ? getTracksByMode(source, modeId) : [];
    if (newPlaylist.length === 0) return;

    setCurrentMode(modeId);
    setCurrentSongIndex(0);
    setCurrentSong(newPlaylist[0]);
    setCurrentTime(0);
    setDuration(0);
    setSeekTime(0);
    setIsBuffering(true);
    setIsPlaying(true);
    setPlayerError(null);
  }, [currentMode]);

  // Toggle Mode Selector Menu
  const handleToggleMenu = useCallback(() => {
    setIsMenuOpen((prev) => !prev);
  }, []);

  const handleCloseMenu = useCallback(() => {
    setIsMenuOpen(false);
  }, []);

  // Play / Pause Toggle
  const handlePlayPause = useCallback(() => {
    if (!playerReady && !playerError) return;
    setIsPlaying((prev) => !prev);
  }, [playerReady, playerError]);

  // Direct Seek
  const handleSeek = useCallback((newTime) => {
    setSeekTime(newTime);
    setCurrentTime(newTime);
    setTimeout(() => setSeekTime(null), 50);
  }, []);

  // Next Track Logic
  const handleNext = useCallback(() => {
    if (!activePlaylist || activePlaylist.length === 0) return;

    if (repeatMode === 'one') {
      handleSeek(0);
      setIsPlaying(true);
      return;
    }

    if (isShuffle && activePlaylist.length > 1) {
      let randomIndex;
      do {
        randomIndex = Math.floor(Math.random() * activePlaylist.length);
      } while (randomIndex === currentSongIndex);
      playSong(randomIndex);
      return;
    }

    if (currentSongIndex < activePlaylist.length - 1) {
      playSong(currentSongIndex + 1);
    } else if (repeatMode === 'all') {
      playSong(0);
    } else {
      // Repeat off -> Stop at final song
      setIsPlaying(false);
      setIsBuffering(false);
      setCurrentTime(0);
    }
  }, [activePlaylist, currentSongIndex, isShuffle, repeatMode, playSong, handleSeek]);

  // Previous Track Logic
  const handlePrev = useCallback(() => {
    if (!activePlaylist || activePlaylist.length === 0) return;

    // Rule: If playing > 3s, restart current track
    if (currentTime > 3) {
      handleSeek(0);
      return;
    }

    if (isShuffle && activePlaylist.length > 1) {
      let randomIndex;
      do {
        randomIndex = Math.floor(Math.random() * activePlaylist.length);
      } while (randomIndex === currentSongIndex);
      playSong(randomIndex);
      return;
    }

    if (currentSongIndex > 0) {
      playSong(currentSongIndex - 1);
    } else if (repeatMode === 'all') {
      playSong(activePlaylist.length - 1);
    } else {
      handleSeek(0);
    }
  }, [activePlaylist, currentTime, currentSongIndex, isShuffle, repeatMode, playSong, handleSeek]);

  // Toggle Shuffle
  const handleToggleShuffle = useCallback(() => {
    setIsShuffle((prev) => !prev);
  }, []);

  // Cycle Repeat Mode ('off' -> 'all' -> 'one' -> 'off')
  const handleCycleRepeat = useCallback(() => {
    setRepeatMode((prev) => {
      if (prev === 'off') return 'all';
      if (prev === 'all') return 'one';
      return 'off';
    });
  }, []);

  // Toggle / Close Playlist Drawer
  const handleTogglePlaylist = useCallback(() => {
    setIsPlaylistOpen((prev) => !prev);
  }, []);

  const handleClosePlaylist = useCallback(() => {
    setIsPlaylistOpen(false);
  }, []);

  // Song Selection from Playlist Drawer
  const handleSelectSong = useCallback((song) => {
    const index = activePlaylist.findIndex((item) => item.id === song.id);
    if (index !== -1) {
      playSong(index);
      setIsPlaylistOpen(false);
    }
  }, [activePlaylist, playSong]);

  const handleVolumeChange = useCallback((newVolume) => {
    setVolume(newVolume);
  }, []);

  const handlePlayerReady = useCallback(() => {
    setPlayerReady(true);
    setPlayerError(null);
  }, []);

  // YouTube Player State Change Event Handler
  const handleStateChange = useCallback((state) => {
    // YT.PlayerState: 1 = PLAYING, 2 = PAUSED, 3 = BUFFERING, 0 = ENDED
    if (state === 1) {
      setIsPlaying(true);
      setIsBuffering(false);
      setPlayerReady(true);
    } else if (state === 2) {
      setIsPlaying(false);
      setIsBuffering(false);
    } else if (state === 3) {
      setIsBuffering(true);
    } else if (state === 0) {
      setIsBuffering(false);
      if (repeatMode === 'one') {
        handleSeek(0);
        setIsPlaying(true);
      } else {
        handleNext();
      }
    }
  }, [repeatMode, handleSeek, handleNext]);

  const handleTimeUpdate = useCallback((time) => {
    setCurrentTime(time);
  }, []);

  const handleDurationChange = useCallback((dur) => {
    if (dur && !isNaN(dur)) {
      setDuration(dur);
    }
  }, []);

  const handleError = useCallback((errorMsg) => {
    setPlayerError(errorMsg);
    setPlayerReady(false);
    setIsPlaying(false);
    setIsBuffering(false);
  }, []);

  // Global Keyboard Shortcuts (Space: Play/Pause, ArrowRight: Next, ArrowLeft: Prev)
  useEffect(() => {
    const handleKeyDown = (e) => {
      const activeTag = document.activeElement ? document.activeElement.tagName.toLowerCase() : '';
      if (activeTag === 'input' || activeTag === 'textarea' || activeTag === 'select') {
        return;
      }

      if (e.code === 'Space') {
        e.preventDefault();
        handlePlayPause();
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handlePlayPause, handleNext, handlePrev]);

  return (
    <div className={`relative min-h-screen w-full bg-[#080B12] text-[#E6E6E6] font-sans overflow-x-hidden ${
      activeTab === 'about' ? 'h-screen overflow-hidden' : ''
    }`}>
      {/* Background Layer Architecture (z-0 to z-1) */}
      <Background />

      {/* Hidden Unobtrusive YouTube Embedded Engine */}
      <YouTubePlayer
        youtubeId={currentSong?.youtubeId}
        isPlaying={isPlaying}
        volume={volume}
        seekTime={seekTime}
        onPlayerReady={handlePlayerReady}
        onStateChange={handleStateChange}
        onTimeUpdate={handleTimeUpdate}
        onDurationChange={handleDurationChange}
        onError={handleError}
      />

      {/* Floating Right-Side Playlist Drawer (z-30 & z-40) */}
      <PlaylistDrawer
        isOpen={isPlaylistOpen}
        onClose={handleClosePlaylist}
        playlist={activePlaylist}
        currentSong={currentSong}
        onSelectSong={handleSelectSong}
        isPlaying={isPlaying}
        isBuffering={isBuffering}
      />

      {/* Visible UI Layer (z-10+) */}
      <main className={`relative z-10 w-full flex flex-col justify-between ${
        activeTab === 'about' ? 'h-screen overflow-hidden' : 'min-h-screen'
      }`}>
        {/* Step 3, 7, 13 & About: Top Navigation */}
        <Navbar 
          currentMode={currentMode}
          isMenuOpen={isMenuOpen}
          onToggleMenu={handleToggleMenu}
          onCloseMenu={handleCloseMenu}
          onSwitchMode={switchMode}
          isPlaylistOpen={isPlaylistOpen} 
          onTogglePlaylist={handleTogglePlaylist} 
          activeTab={activeTab}
          onNavigateHome={handleNavigateHome}
          onNavigateAbout={handleNavigateAbout}
        />

        {/* View Switcher: HOME View vs ABOUT View */}
        <div className="flex-1 w-full flex flex-col justify-center min-h-0 overflow-hidden">
          {activeTab === 'about' && (
            <AboutSection />
          )}
        </div>

        {/* Synchronized Music Player UI (Floating Bottom-Center) */}
        <div className="w-full pb-3 md:pb-6 pt-2 z-20 shrink-0">
          <MusicPlayer
            currentSong={currentSong}
            isPlaying={isPlaying}
            isBuffering={isBuffering}
            currentTime={currentTime}
            duration={duration}
            volume={volume}
            playerReady={playerReady}
            playerError={playerError}
            isShuffle={isShuffle}
            repeatMode={repeatMode}
            onPlayPause={handlePlayPause}
            onNext={handleNext}
            onPrev={handlePrev}
            onToggleShuffle={handleToggleShuffle}
            onCycleRepeat={handleCycleRepeat}
            onSeek={handleSeek}
            onVolumeChange={handleVolumeChange}
          />
        </div>
      </main>
    </div>
  );
}

export default App;
