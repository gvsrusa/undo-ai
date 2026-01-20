
import React, { useEffect, useState } from 'react';
import { fetchModels, type Model } from '../../lib/api';

interface ModelSelectorProps {
  model: string;
  setModel: (id: string) => void;
}

const ModelSelector: React.FC<ModelSelectorProps> = ({ model, setModel }) => {
  const [models, setModels] = useState<Model[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchModels().then((fetchedModels) => {
      setModels(fetchedModels);
      if (fetchedModels.length > 0 && !model) {
        setModel(fetchedModels[0].id);
      }
      setLoading(false);
    });
  }, []);

  return (
    <div className="flex-1 min-w-[200px]">
      <select
        value={model}
        onChange={(e) => setModel(e.target.value)}
        disabled={loading}
        className="w-full bg-[#1a1a1a] text-white border border-white/10 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all appearance-none cursor-pointer disabled:opacity-50"
      >
        {loading ? (
          <option>Loading models...</option>
        ) : (
          models.map((m) => (
            <option key={m.id} value={m.id}>
              {m.name}
            </option>
          ))
        )}
      </select>
    </div>
  );
};

export default ModelSelector;
