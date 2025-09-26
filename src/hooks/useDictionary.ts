import { useState, useCallback } from 'react';
import { DictionaryResponse, WordData } from '../types/dictionary';

export const useDictionary = () => {
  const [wordData, setWordData] = useState<WordData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchHistory, setSearchHistory] = useState<string[]>(() => {
    const saved = localStorage.getItem('dictionary-history');
    return saved ? JSON.parse(saved) : [];
  });

  const searchWord = useCallback(async (word: string) => {
    if (!word.trim()) return;
    
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`
      );

      if (!response.ok) {
        if (response.status === 404) {
          throw new Error(`No definitions found for "${word}". Please check the spelling and try again.`);
        }
        throw new Error('Network error occurred. Please try again.');
      }

      const data: DictionaryResponse = await response.json();
      
      if (data && data.length > 0) {
        setWordData(data[0]);
        
        // Update search history
        const updatedHistory = [word, ...searchHistory.filter(h => h !== word)].slice(0, 10);
        setSearchHistory(updatedHistory);
        localStorage.setItem('dictionary-history', JSON.stringify(updatedHistory));
      } else {
        throw new Error(`No definitions found for "${word}"`);
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unexpected error occurred';
      setError(errorMessage);
      setWordData(null);
    } finally {
      setIsLoading(false);
    }
  }, [searchHistory]);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const clearHistory = useCallback(() => {
    setSearchHistory([]);
    localStorage.removeItem('dictionary-history');
  }, []);

  return {
    wordData,
    isLoading,
    error,
    searchHistory,
    searchWord,
    clearError,
    clearHistory,
  };
};