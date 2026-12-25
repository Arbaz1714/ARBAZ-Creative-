import React, { useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import {
  isSfxEnabled,
  setSfxEnabled,
  subscribeSfx,
} from '../utils/soundEngine';

const SoundToggle = () => {
  const [enabled, setEnabled] = useState(isSfxEnabled);

  useEffect(() => {
    return subscribeSfx(setEnabled);
  }, []);

  return (
    <button
      type="button"
      data-sfx="none"
      onClick={() => setSfxEnabled(!enabled)}
      aria-label={enabled ? 'Mute click sound effects' : 'Enable click sound effects'}
      title={enabled ? 'Sound FX: ON' : 'Sound FX: OFF'}
      className={`fixed bottom-[76px] right-4 sm:bottom-[72px] sm:right-5 z-40 w-10 h-10 rounded-full flex items-center justify-center border shadow-[0_8px_20px_rgba(0,0,0,0.35)] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer backdrop-blur-md ${
        enabled
          ? 'bg-[#0B1934]/90 border-[#C6A14A]/70 text-[#DFBE6C] hover:bg-[#142A52]'
          : 'bg-[#060E1F]/85 border-white/25 text-white/60 hover:text-white'
      }`}
    >
      {enabled ? (
        <Volume2 className="w-4 h-4" />
      ) : (
        <VolumeX className="w-4 h-4" />
      )}
    </button>
  );
};

export default SoundToggle;
