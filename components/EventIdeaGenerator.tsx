
import React, { useState } from 'react';
import { Sparkles, Loader2 } from 'lucide-react';
import { geminiService } from '../geminiService';

export const EventIdeaGenerator: React.FC = () => {
  const [eventType, setEventType] = useState('Wedding');
  const [ideas, setIdeas] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    const result = await geminiService.generateEventIdeas(eventType);
    setIdeas(result);
    setLoading(false);
  };

  return (
    <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100 max-w-2xl mx-auto my-12">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-brand-purple/10 rounded-xl">
          <Sparkles className="text-brand-purple" />
        </div>
        <div>
          <h3 className="font-serif text-2xl font-bold">Creative Concept Generator</h3>
          <p className="text-gray-500 text-sm">Need inspiration? Let our AI suggest some themes.</p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <select 
          value={eventType}
          onChange={(e) => setEventType(e.target.value)}
          className="flex-1 p-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-purple outline-none"
        >
          <option>Wedding</option>
          <option>Corporate Gala</option>
          <option>Birthday Party</option>
          <option>Product Launch</option>
          <option>Community Festival</option>
        </select>
        <button 
          onClick={handleGenerate}
          disabled={loading}
          className="bg-brand-purple text-white px-8 py-3 rounded-xl font-bold hover:bg-brand-pink transition-all flex items-center justify-center gap-2 disabled:opacity-50"
        >
          {loading ? <Loader2 className="animate-spin" /> : 'Spark Magic'}
        </button>
      </div>

      {ideas.length > 0 && (
        <div className="space-y-4 animate-fade-in">
          {ideas.map((idea, idx) => (
            <div key={idx} className="p-4 bg-brand-gray rounded-xl border-l-4 border-brand-pink">
              <h4 className="font-bold text-brand-purple">{idea.themeName}</h4>
              <p className="text-gray-600 text-sm">{idea.description}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
