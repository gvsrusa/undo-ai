
import React, { useRef } from 'react';
import { ClipboardPaste, X } from 'lucide-react';
import { cn, countWords } from '../../lib/utils';

interface InputAreaProps {
  input: string;
  setInput: (text: string) => void;
}

const InputArea: React.FC<InputAreaProps> = ({ input, setInput }) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const wordCount = countWords(input);

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setInput(text);
      textareaRef.current?.focus();
    } catch (err) {
      console.error('Failed to read clipboard contents: ', err);
    }
  };

  return (
    <div className="relative group h-full">
      <div className="absolute top-4 right-4 z-10 flex gap-2">
        {input && (
          <button
            onClick={() => setInput('')}
            className="p-1.5 text-gray-400 hover:text-white bg-[#2a2a2a] hover:bg-[#333] rounded-md transition-colors"
            title="Clear text"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      <textarea
        ref={textareaRef}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Paste your AI-generated text here to humanize it..."
        className="w-full h-full min-h-[300px] bg-[#1a1a1a] text-gray-200 p-6 rounded-xl border border-white/5 focus:outline-none focus:border-primary/30 focus:ring-1 focus:ring-primary/30 resize-none text-base leading-relaxed placeholder:text-gray-600 custom-scrollbar"
      />

      {!input && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <button
            onClick={handlePaste}
             className="pointer-events-auto flex flex-col items-center gap-3 text-gray-400 hover:text-primary transition-colors group/paste"
          >
            <div className="p-4 rounded-full bg-[#2a2a2a] group-hover/paste:bg-[#333] transition-colors shadow-lg border border-white/5">
              <ClipboardPaste className="w-8 h-8" />
            </div>
            <span className="font-medium">Paste Text</span>
          </button>
        </div>
      )}

      <div className="absolute bottom-4 left-6 text-xs text-gray-500 font-medium">
        <span className={cn(wordCount > 0 ? "text-primary" : "")}>{wordCount}</span> Words
      </div>
    </div>
  );
};

export default InputArea;
