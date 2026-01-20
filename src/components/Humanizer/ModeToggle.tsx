
import React from 'react';
import { Lock } from 'lucide-react';
import { cn } from '../../lib/utils';

interface ModeToggleProps {
  mode: 'standard' | 'ultra';
  setMode: (mode: 'standard' | 'ultra') => void;
}

const ModeToggle: React.FC<ModeToggleProps> = ({ mode, setMode }) => {
  return (
    <div className="flex bg-[#1a1a1a] p-1 rounded-lg inline-flex mb-6 border border-white/5">
      <button
        onClick={() => setMode('standard')}
        className={cn(
          "px-6 py-2 rounded-md text-sm font-medium transition-all duration-200",
          mode === 'standard' 
            ? "bg-[#2a2a2a] text-white shadow-sm" 
            : "text-gray-400 hover:text-white"
        )}
      >
        Standard
      </button>
      <button
        onClick={() => setMode('ultra')}
        className={cn(
          "px-6 py-2 rounded-md text-sm font-medium transition-all duration-200 flex items-center gap-2",
          mode === 'ultra' 
            ? "bg-[#2a2a2a] text-white shadow-sm" 
            : "text-gray-400 hover:text-white"
        )}
      >
        Ultra
        <Lock className="w-3 h-3 text-primary" />
      </button>
    </div>
  );
};

export default ModeToggle;
