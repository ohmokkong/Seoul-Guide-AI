import React from 'react';
import { SUGGESTED_QUERIES } from '../constants';
import { Language } from '../types';

interface SuggestedQueriesProps {
  onSelect: (query: string) => void;
  language: Language;
}

const SuggestedQueries: React.FC<SuggestedQueriesProps> = ({ onSelect, language }) => {
  const queries = SUGGESTED_QUERIES[language];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8 w-full">
      {queries.map((query, index) => (
        <button
          key={index}
          onClick={() => onSelect(query)}
          className="text-left p-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 hover:border-blue-200 hover:shadow-sm transition-all text-sm text-slate-700 font-medium"
        >
          {query}
        </button>
      ))}
    </div>
  );
};

export default SuggestedQueries;