import React from 'react';
import { Code2, House, Music2, Info, Clock, Menu } from 'lucide-react';
import useClock from '../hooks/useClock';
import ModeMenu from './ModeMenu';
import { modes } from '../data/modes';

const Navbar = ({ 
  currentMode = 'dsa',
  isMenuOpen = false,
  onToggleMenu,
  onCloseMenu,
  onSwitchMode,
  isPlaylistOpen = false, 
  onTogglePlaylist,
  activeTab = 'home',
  onNavigateHome,
  onNavigateAbout
}) => {
  const time = useClock();

  // Find active mode config
  const activeModeObj = modes.find((m) => m.id === currentMode) || modes[0];
  const modeNameParts = (activeModeObj?.label || 'DSA MODE').split(' ');
  const modeFirstName = modeNameParts[0] || 'DSA';
  const modeRestName = modeNameParts.slice(1).join(' ') || 'MODE';

  const isHomeActive = activeTab === 'home' && !isPlaylistOpen;
  const isAboutActive = activeTab === 'about' && !isPlaylistOpen;

  return (
    <nav 
      aria-label="Main Navigation"
      className="relative w-full pt-6 md:pt-8 px-6 md:px-12 max-w-7xl mx-auto flex items-center justify-between select-none"
    >
      {/* Left Brand - Dynamic based on active mode */}
      <div 
        onClick={onNavigateHome}
        className="flex items-center gap-2 group cursor-pointer"
      >
        <Code2 className="w-5 h-5 text-[#8A8F98] group-hover:text-[#FF7A00] transition-colors duration-300" />
        <span className="font-bold text-lg md:text-xl tracking-wider flex items-center gap-1.5">
          <span className="text-[#FF7A00] font-black drop-shadow-[0_0_10px_rgba(255,122,0,0.3)]">
            {modeFirstName}
          </span>
          <span className="text-[#E6E6E6]">
            {modeRestName}
          </span>
        </span>
        <Code2 className="w-5 h-5 text-[#8A8F98] group-hover:text-[#FF7A00] transition-colors duration-300" />
      </div>

      {/* Center Navigation Links (Desktop) */}
      <div className="hidden md:flex items-center gap-8">
        {/* HOME Item */}
        <button 
          type="button"
          onClick={onNavigateHome}
          className={`relative flex flex-col items-center gap-1 group py-1 font-semibold text-xs tracking-widest uppercase transition-all duration-300 cursor-pointer ${
            isHomeActive 
              ? 'text-[#FF7A00] drop-shadow-[0_0_8px_rgba(255,122,0,0.4)]' 
              : 'text-[#8A8F98] hover:text-[#FF7A00] font-medium'
          }`}
        >
          <div className="flex items-center gap-2">
            <House className={`w-4 h-4 ${isHomeActive ? 'text-[#FF7A00]' : 'text-[#8A8F98] group-hover:text-[#FF7A00]'}`} />
            <span>HOME</span>
          </div>
          <span className={`w-1.5 h-1.5 rounded-full mt-0.5 transition-all duration-300 ${
            isHomeActive ? 'bg-[#FF7A00] shadow-[0_0_8px_#FF7A00]' : 'bg-transparent group-hover:bg-[#FF7A00]/50'
          }`} />
        </button>

        {/* PLAYLIST Item (Functional Toggle) */}
        <button
          type="button"
          onClick={onTogglePlaylist}
          aria-label="Toggle playlist drawer"
          className={`relative flex flex-col items-center gap-1 group py-1 font-semibold text-xs tracking-widest uppercase transition-all duration-300 cursor-pointer ${
            isPlaylistOpen 
              ? 'text-[#FF7A00] drop-shadow-[0_0_8px_rgba(255,122,0,0.4)]' 
              : 'text-[#8A8F98] hover:text-[#FF7A00] font-medium'
          }`}
        >
          <div className="flex items-center gap-2">
            <Music2 className={`w-4 h-4 ${isPlaylistOpen ? 'text-[#FF7A00]' : 'text-[#8A8F98] group-hover:text-[#FF7A00]'}`} />
            <span>PLAYLIST</span>
          </div>
          <span className={`w-1.5 h-1.5 rounded-full mt-0.5 transition-all duration-300 ${
            isPlaylistOpen ? 'bg-[#FF7A00] shadow-[0_0_8px_#FF7A00]' : 'bg-transparent group-hover:bg-[#FF7A00]/50'
          }`} />
        </button>

        {/* ABOUT Item */}
        <button 
          type="button"
          onClick={onNavigateAbout}
          className={`relative flex flex-col items-center gap-1 group py-1 font-semibold text-xs tracking-widest uppercase transition-all duration-300 cursor-pointer ${
            isAboutActive 
              ? 'text-[#FF7A00] drop-shadow-[0_0_8px_rgba(255,122,0,0.4)]' 
              : 'text-[#8A8F98] hover:text-[#FF7A00] font-medium'
          }`}
        >
          <div className="flex items-center gap-2">
            <Info className={`w-4 h-4 ${isAboutActive ? 'text-[#FF7A00]' : 'text-[#8A8F98] group-hover:text-[#FF7A00]'}`} />
            <span>ABOUT</span>
          </div>
          <span className={`w-1.5 h-1.5 rounded-full mt-0.5 transition-all duration-300 ${
            isAboutActive ? 'bg-[#FF7A00] shadow-[0_0_8px_#FF7A00]' : 'bg-transparent group-hover:bg-[#FF7A00]/50'
          }`} />
        </button>
      </div>

      {/* Right Controls: Live Clock & Menu Button */}
      <div className="flex items-center gap-3 md:gap-4">
        {/* Live Clock Pill */}
        <div className="hidden sm:flex items-center gap-2 bg-[#080B12]/60 backdrop-blur-md border border-white/10 rounded-full px-3.5 py-1.5 text-xs text-[#E6E6E6] font-medium tracking-wide shadow-lg shadow-black/30">
          <Clock className="w-3.5 h-3.5 text-[#FF7A00]" />
          <span className="font-mono text-[#E6E6E6]">{time || '12:00 AM'}</span>
        </div>

        {/* Menu Button */}
        <button
          type="button"
          aria-label="Open mode menu"
          aria-expanded={isMenuOpen}
          onClick={onToggleMenu}
          className={`bg-[#080B12]/60 backdrop-blur-md border hover:border-[#FF7A00]/50 hover:text-[#FF7A00] hover:shadow-[0_0_12px_rgba(255,122,0,0.3)] transition-all duration-300 p-2.5 rounded-xl cursor-pointer text-[#E6E6E6] focus:outline-none focus:ring-2 focus:ring-[#FF7A00]/50 ${
            isMenuOpen ? 'border-[#FF7A00]/50 text-[#FF7A00]' : 'border-white/10'
          }`}
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Floating Mode Menu Dropdown */}
        <ModeMenu
          isOpen={isMenuOpen}
          onClose={onCloseMenu}
          currentMode={currentMode}
          onSwitchMode={onSwitchMode}
        />
      </div>
    </nav>
  );
};

export default Navbar;
