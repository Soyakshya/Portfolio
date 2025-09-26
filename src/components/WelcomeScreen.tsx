import React from 'react';
import { Search, Volume2, BookOpen, Zap } from 'lucide-react';

interface WelcomeScreenProps {
  onSuggestionClick: (word: string) => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onSuggestionClick }) => {
  const suggestions = ['hello', 'serendipity', 'ephemeral', 'resilience', 'wanderlust'];
  
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl p-8 md:p-12 border border-white/30">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-blue-500 to-teal-500 rounded-full mb-6">
            <BookOpen className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Dictionary App
          </h1>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed max-w-2xl mx-auto">
            Discover the meaning, pronunciation, and usage of any English word. 
            Start typing in the search bar above to begin your linguistic journey.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="text-center p-6 rounded-2xl bg-gradient-to-br from-blue-50 to-blue-100/50">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-500 rounded-full mb-4">
              <Search className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-semibold text-blue-800 mb-2">Smart Search</h3>
            <p className="text-blue-600 text-sm">
              Real-time search with intelligent suggestions
            </p>
          </div>
          
          <div className="text-center p-6 rounded-2xl bg-gradient-to-br from-teal-50 to-teal-100/50">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-teal-500 rounded-full mb-4">
              <Volume2 className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-semibold text-teal-800 mb-2">Audio Pronunciation</h3>
            <p className="text-teal-600 text-sm">
              Listen to correct pronunciations
            </p>
          </div>
          
          <div className="text-center p-6 rounded-2xl bg-gradient-to-br from-purple-50 to-purple-100/50">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-purple-500 rounded-full mb-4">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-semibold text-purple-800 mb-2">Comprehensive Data</h3>
            <p className="text-purple-600 text-sm">
              Definitions, examples, and synonyms
            </p>
          </div>
        </div>

        <div className="text-center">
          <h3 className="text-lg font-semibold text-gray-700 mb-4">Try searching for:</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {suggestions.map((word, index) => (
              <button
                key={index}
                onClick={() => onSuggestionClick(word)}
                className="px-4 py-2 bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 rounded-full hover:from-blue-100 hover:to-teal-100 hover:text-blue-700 transition-all duration-300 shadow-sm hover:shadow-md transform hover:scale-105"
              >
                {word}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};