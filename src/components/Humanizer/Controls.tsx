
import React from 'react';
import ModelSelector from './ModelSelector';

interface ControlsProps {
  language: string;
  setLanguage: (lang: string) => void;
  tone: string;
  setTone: (tone: string) => void;
  model: string;
  setModel: (model: string) => void;
}

const Controls: React.FC<ControlsProps> = ({ language, setLanguage, tone, setTone, model, setModel }) => {
  return (
    <div className="flex flex-wrap gap-4 mb-4">
      <div className="flex-1 min-w-[150px]">
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="w-full bg-[#1a1a1a] text-white border border-white/10 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all appearance-none cursor-pointer"
        >
          <option value="English (US)">English (US)</option>
          <option value="English (UK)">English (UK)</option>
          <option value="Spanish">Spanish</option>
          <option value="French">French</option>
          <option value="German">German</option>
        </select>
      </div>
      <div className="flex-1 min-w-[150px]">
        <select
          value={tone}
          onChange={(e) => setTone(e.target.value)}
          className="w-full bg-[#1a1a1a] text-white border border-white/10 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all appearance-none cursor-pointer"
        >
          <option value="Basic">Basic</option>
          <option value="Standard">Standard</option>
          <option value="Professional">Professional</option>
          <option value="Casual">Casual</option>
          <option value="Academic">Academic</option>
        </select>
      </div>
      <ModelSelector model={model} setModel={setModel} />
    </div>
  );
};

export default Controls;
