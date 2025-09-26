import React from 'react';
import { SearchBar } from './components/SearchBar';
import { WordCard } from './components/WordCard';
import { ErrorMessage } from './components/ErrorMessage';
import { LoadingSpinner } from './components/LoadingSpinner';
import { WelcomeScreen } from './components/WelcomeScreen';
import { useDictionary } from './hooks/useDictionary';
import { BookOpen, Github, Heart } from 'lucide-react';

function App() {
  const { 
    wordData, 
    isLoading, 
    error, 
    searchHistory, 
    searchWord, 
    clearError 
  } = useDictionary();

  const handleSearch = (word: string) => {
    if (error) clearError();
    searchWord(word);
  };

  const handleSuggestionClick = (word: string) => {
    searchWord(word);
  };

  const handleRetry = () => {
    if (wordData?.word) {
      searchWord(wordData.word);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-teal-600">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-white bg-opacity-5" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>
      
      <div className="relative z-10 min-h-screen">
        {/* Header */}
        <header className="p-6 md:p-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white/20 rounded-xl backdrop-blur-sm">
                  <BookOpen className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl md:text-3xl font-bold text-white">Dictionary</h1>
            
                </div>
              </div>
              
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white/10 text-white rounded-xl hover:bg-white/20 transition-all duration-300 backdrop-blur-sm"
                title="View on GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
            </div>

            <SearchBar 
              onSearch={handleSearch}
              isLoading={isLoading}
              searchHistory={searchHistory}
              onHistorySelect={handleSearch}
            />
          </div>
        </header>

        {/* Main Content */}
        <main className="px-6 md:px-8 pb-12">
          <div className="max-w-7xl mx-auto">
            {isLoading && <LoadingSpinner />}
            
            {error && (
              <ErrorMessage 
                message={error}
                onRetry={handleRetry}
                suggestion="Try checking your spelling or searching for a different word."
              />
            )}
            
            {wordData && !isLoading && !error && (
              <WordCard wordData={wordData} />
            )}
            
            {!wordData && !isLoading && !error && (
              <WelcomeScreen onSuggestionClick={handleSuggestionClick} />
            )}
          </div>
        </main>

        {/* Footer */}
        <footer className="p-6 mt-auto">
          <div className="max-w-7xl mx-auto text-center">
            <div className="flex items-center justify-center gap-2 text-blue-100">
              
              <Heart className="w-4 h-4 text-red-400 fill-current" />
              
            </div>
            <p className="mt-2 text-blue-200/80 text-sm">
              
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;