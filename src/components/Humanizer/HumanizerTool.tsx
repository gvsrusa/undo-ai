
import React, { useState } from 'react';
import InputArea from './InputArea';
import OutputArea from './OutputArea';
import Controls from './Controls';
import ModeToggle from './ModeToggle';
import { humanizeText } from '../../lib/api';
import { Sparkles } from 'lucide-react';

const HumanizerTool: React.FC = () => {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [language, setLanguage] = useState('English (US)');
  const [tone, setTone] = useState('Basic');
  const [mode, setMode] = useState<'standard' | 'ultra'>('standard');
  const [model, setModel] = useState('');
  const [error, setError] = useState('');

  const handleHumanize = async () => {
    if (!input.trim()) {
      setError('Please enter some text to humanize.');
      setTimeout(() => setError(''), 3000);
      return;
    }

    setLoading(true);
    setError('');
    setOutput('');

    try {
      const result = await humanizeText({
        text: input,
        language,
        tone,
        mode,
        modelId: model
      });
      setOutput(result);
    } catch (err) {
      setError('Failed to humanize text. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center w-full max-w-5xl mx-auto">
        
      <div className="text-center mb-10 space-y-4">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">
          Humanize AI Text <br className="hidden md:block" />
          <span className="text-primary bg-clip-text">Bypass AI Detectors</span>
        </h1>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          Convert AI-generated content into natural, human-like text that bypasses all major AI detectors with 100% confidence.
        </p>
      </div>

      <ModeToggle mode={mode} setMode={setMode} />
      
      <div className="w-full bg-[#111] p-1 rounded-2xl border border-white/5 shadow-2xl">
        <div className="bg-[#151515] rounded-xl p-4 md:p-6">
          <Controls 
            language={language} 
            setLanguage={setLanguage} 
            tone={tone} 
            setTone={setTone}
            model={model}
            setModel={setModel}
          />
          
          <div className="grid md:grid-cols-2 gap-4 md:gap-6">
            <InputArea input={input} setInput={setInput} />
            <OutputArea output={output} loading={loading} />
          </div>

          <div className="mt-6 flex justify-between items-center">
             <div className="text-red-500 text-sm font-medium h-5">{error}</div>
             <button
               onClick={handleHumanize}
               disabled={loading || !input}
               className="bg-primary hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed text-white px-8 py-3 rounded-xl font-bold text-lg shadow-[0_0_20px_rgba(31,173,90,0.4)] hover:shadow-[0_0_30px_rgba(31,173,90,0.6)] transition-all flex items-center gap-2"
             >
               <Sparkles className="w-5 h-5" />
               Humanize
             </button>
          </div>
        </div>
      </div>
      
      <div className="mt-12 w-full grid grid-cols-2 md:grid-cols-4 gap-6 text-center opacity-70">
         <div className="p-4 bg-white/5 rounded-lg border border-white/5">
            <div className="text-2xl font-bold text-white mb-1">100%</div>
            <div className="text-xs text-gray-400 uppercase tracking-widest">Undetectable</div>
         </div>
         <div className="p-4 bg-white/5 rounded-lg border border-white/5">
            <div className="text-2xl font-bold text-white mb-1">50+</div>
            <div className="text-xs text-gray-400 uppercase tracking-widest">Languages</div>
         </div>
         <div className="p-4 bg-white/5 rounded-lg border border-white/5">
            <div className="text-2xl font-bold text-white mb-1">Free</div>
            <div className="text-xs text-gray-400 uppercase tracking-widest">Forever</div>
         </div>
         <div className="p-4 bg-white/5 rounded-lg border border-white/5">
            <div className="text-2xl font-bold text-white mb-1">24/7</div>
            <div className="text-xs text-gray-400 uppercase tracking-widest">Support</div>
         </div>
      </div>
    </div>
  );
};

export default HumanizerTool;
