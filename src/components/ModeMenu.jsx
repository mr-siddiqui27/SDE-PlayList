import React, { useEffect, useRef } from 'react';
import { modes } from '../data/modes';

const ModeMenu = ({
  isOpen = false,
  onClose,
  currentMode = 'dsa',
  onSwitchMode
}) => {
  const menuRef = useRef(null);

  // Outside click listener & Escape key handler
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen && onClose) {
        onClose();
      }
    };

    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        if (isOpen && onClose) {
          onClose();
        }
      }
    };

    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div 
      ref={menuRef}
      className="absolute top-14 right-4 md:right-8 z-50 w-64 md:w-72 bg-[#080A10]/90 backdrop-blur-[24px] border border-white/14 rounded-2xl p-3.5 shadow-[0_10px_30px_rgba(0,0,0,0.8)] shadow-black/80 select-none animate-in fade-in zoom-in-95 duration-200"
      role="menu"
      aria-label="Mode Selector Menu"
    >
      {/* Technical HUD Corner Accents */}
      <div className="absolute top-2 left-2 w-2 h-2 border-t border-l border-[#FF7A00]/50 pointer-events-none" />
      <div className="absolute top-2 right-2 w-2 h-2 border-t border-r border-[#FF7A00]/50 pointer-events-none" />

      {/* Header */}
      <div className="px-2 pb-2 mb-2 border-b border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#FF7A00] shadow-[0_0_6px_#FF7A00]" />
          <span className="text-xs font-bold font-mono tracking-widest text-white uppercase">
            MODES
          </span>
        </div>
        <span className="text-[9px] font-mono text-[#FF7A00] tracking-widest uppercase font-semibold">
          SYSTEM_CORE
        </span>
      </div>

      {/* Mode List */}
      <div className="space-y-1.5">
        {modes.map((mode) => {
          const isActive = currentMode === mode.id;
          const isEnabled = mode.enabled;

          if (isEnabled) {
            return (
              <button
                key={mode.id}
                type="button"
                role="menuitem"
                onClick={() => {
                  if (onSwitchMode) onSwitchMode(mode.id);
                  if (onClose) onClose();
                }}
                className={`w-full p-2.5 rounded-xl border text-left flex items-center justify-between transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'border-[#FF7A00]/50 bg-[#FF7A00]/10 shadow-[0_0_12px_rgba(255,122,0,0.15)] text-white'
                    : 'border-white/8 hover:border-white/20 bg-white/5 hover:bg-white/10 text-white'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className={`text-xs ${isActive ? 'text-[#FF7A00]' : 'text-[#8A8F98]'}`}>
                    ●
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs font-bold tracking-wide truncate">
                      {mode.label}
                    </div>
                    <div className="text-[10px] text-[#8A8F98] truncate">
                      {mode.description}
                    </div>
                  </div>
                </div>

                {isActive && (
                  <span className="text-[9px] font-mono font-bold text-[#FF7A00] bg-[#FF7A00]/15 border border-[#FF7A00]/30 px-2 py-0.5 rounded shrink-0">
                    ACTIVE
                  </span>
                )}
              </button>
            );
          }

          return (
            <div
              key={mode.id}
              role="menuitem"
              aria-disabled="true"
              className="w-full p-2.5 rounded-xl border border-white/5 bg-white/3 text-[#8A8F98]/50 opacity-60 cursor-not-allowed flex items-center justify-between"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="text-xs text-[#8A8F98]/40">
                  ○
                </span>
                <div className="min-w-0">
                  <div className="text-xs font-medium tracking-wide truncate">
                    {mode.label}
                  </div>
                  <div className="text-[10px] text-[#8A8F98]/40 truncate">
                    {mode.description}
                  </div>
                </div>
              </div>

              <span className="text-[9px] font-mono text-[#8A8F98]/70 bg-white/5 border border-white/10 px-1.5 py-0.5 rounded shrink-0 tracking-wider">
                COMING SOON
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ModeMenu;
