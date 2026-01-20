
import React from 'react';
import { Copy, Check } from 'lucide-react';

interface OutputAreaProps {
  output: string;
  loading: boolean;
}

const OutputArea: React.FC<OutputAreaProps> = ({ output, loading }) => {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    if (!output) return;
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative h-full">
      <div className="w-full h-full min-h-[300px] bg-[#1a1a1a] text-gray-200 p-6 rounded-xl border border-white/5 relative overflow-hidden">
        {loading ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
            <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
            <p className="text-gray-400 text-sm animate-pulse">Humanizing your text...</p>
          </div>
        ) : output ? (
          <>
            <div className="whitespace-pre-wrap leading-relaxed animate-in fade-in duration-500">{output}</div>
            <button
              onClick={handleCopy}
              className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white bg-[#2a2a2a] hover:bg-[#333] rounded-md transition-all flex items-center gap-2"
              title="Copy result"
            >
              {copied ? <Check className="w-4 h-4 text-primary" /> : <Copy className="w-4 h-4" />}
            </button>
          </>
        ) : (
          <div className="h-full flex items-center justify-center text-gray-600 text-sm">
            Humanized text will appear here
          </div>
        )}
      </div>
    </div>
  );
};

export default OutputArea;
