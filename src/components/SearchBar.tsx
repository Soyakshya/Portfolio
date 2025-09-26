import React, { useState, useEffect } from 'react';
import { Search, Loader2 } from 'lucide-react';

interface SearchBarProps {
  onSearch: (word: string) => void;
  isLoading: boolean;
  searchHistory: string[];
  onHistorySelect: (word: string) => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({ 
  onSearch, 
  isLoading, 
  searchHistory, 
  onHistorySelect 
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showHistory, setShowHistory] = useState(false);

  useEffect(() => {
    const debounceTimer = setTimeout(() => {
      if (searchTerm.trim().length > 2) {
        onSearch(searchTerm.trim().toLowerCase());
      }
    }, 300);

    return () => clearTimeout(debounceTimer);
  }, [searchTerm, onSearch]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      onSearch(searchTerm.trim().toLowerCase());
      setShowHistory(false);
    }
  };

  const handleHistoryClick = (word: string) => {
    setSearchTerm(word);
    onHistorySelect(word);
    setShowHistory(false);
  };

  return (
    <div className="relative w-full max-w-2xl mx-auto">
      <form onSubmit={handleSubmit} className="relative">
        <div className="relative">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onFocus={() => setShowHistory(searchHistory.length > 0)}
            onBlur={() => setTimeout(() => setShowHistory(false), 200)}
            placeholder="Search for any English word..."
            className="w-full px-6 py-4 pl-14 pr-16 text-lg bg-white/90 backdrop-blur-sm border-2 border-white/30 rounded-2xl shadow-lg focus:outline-none focus:border-white/60 focus:shadow-xl transition-all duration-300 placeholder-gray-500"
          />
          <Search className="absolute left-5 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          {isLoading && (
            <Loader2 className="absolute right-5 top-1/2 transform -translate-y-1/2 text-blue-500 w-5 h-5 animate-spin" />
          )}
        </div>
      </form>

      {showHistory && searchHistory.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white/95 backdrop-blur-sm rounded-xl shadow-xl border border-gray-200 overflow-hidden z-10">
          <div className="p-3 border-b border-gray-100">
            <h3 className="text-sm font-medium text-gray-600">Recent Searches</h3>
          </div>
          <div className="max-h-48 overflow-y-auto">
            {searchHistory.slice(0, 8).map((word, index) => (
              <button
                key={index}
                onClick={() => handleHistoryClick(word)}
                className="w-full px-4 py-2 text-left hover:bg-blue-50 transition-colors duration-200 text-gray-700 capitalize"
              >
                {word}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};