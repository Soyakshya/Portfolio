import React from 'react';
import { Volume2, BookOpen, Quote } from 'lucide-react';
import { WordData } from '../types/dictionary';

interface WordCardProps {
  wordData: WordData;
}

export const WordCard: React.FC<WordCardProps> = ({ wordData }) => {
  const playAudio = (audioUrl: string) => {
    const audio = new Audio(audioUrl);
    audio.play().catch(() => {
      console.log('Audio playback failed');
    });
  };

  const getMainAudio = () => {
    return wordData.phonetics.find(p => p.audio)?.audio;
  };

  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl p-8 border border-white/30">
      {/* Word Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 capitalize">
            {wordData.word}
          </h1>
          {getMainAudio() && (
            <button
              onClick={() => playAudio(getMainAudio()!)}
              className="p-3 bg-gradient-to-r from-blue-500 to-teal-500 text-white rounded-full hover:from-blue-600 hover:to-teal-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
              title="Play pronunciation"
            >
              <Volume2 className="w-6 h-6" />
            </button>
          )}
        </div>
        
        {wordData.phonetic && (
          <p className="text-xl text-gray-600 mb-2">/{wordData.phonetic}/</p>
        )}

        {wordData.origin && (
          <div className="flex items-start gap-2 p-4 bg-blue-50/80 rounded-xl">
            <BookOpen className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-blue-700 mb-1">Etymology</h3>
              <p className="text-blue-600 text-sm leading-relaxed">{wordData.origin}</p>
            </div>
          </div>
        )}
      </div>

      {/* Meanings */}
      <div className="space-y-8">
        {wordData.meanings.map((meaning, index) => (
          <div key={index} className="border-l-4 border-gradient-to-b from-blue-400 to-teal-400 pl-6">
            <div className="mb-4">
              <span className="inline-block px-3 py-1 bg-gradient-to-r from-blue-100 to-teal-100 text-blue-800 rounded-full text-sm font-semibold">
                {meaning.partOfSpeech}
              </span>
            </div>

            <div className="space-y-4">
              {meaning.definitions.map((definition, defIndex) => (
                <div key={defIndex} className="space-y-3">
                  <p className="text-gray-800 text-lg leading-relaxed">
                    <span className="font-medium">Definition:</span> {definition.definition}
                  </p>
                  
                  {definition.example && (
                    <div className="flex items-start gap-2 p-3 bg-gray-50/80 rounded-xl">
                      <Quote className="w-4 h-4 text-gray-400 mt-1 flex-shrink-0" />
                      <div>
                        <p className="text-gray-600 italic text-sm">
                          "{definition.example}"
                        </p>
                      </div>
                    </div>
                  )}

                  {(definition.synonyms?.length || definition.antonyms?.length) && (
                    <div className="flex flex-wrap gap-4 text-sm">
                      {definition.synonyms && definition.synonyms.length > 0 && (
                        <div>
                          <span className="font-medium text-green-700">Synonyms: </span>
                          <span className="text-green-600">
                            {definition.synonyms.slice(0, 5).join(', ')}
                          </span>
                        </div>
                      )}
                      {definition.antonyms && definition.antonyms.length > 0 && (
                        <div>
                          <span className="font-medium text-red-700">Antonyms: </span>
                          <span className="text-red-600">
                            {definition.antonyms.slice(0, 5).join(', ')}
                          </span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Part of speech synonyms/antonyms */}
            {(meaning.synonyms?.length || meaning.antonyms?.length) && (
              <div className="mt-4 p-4 bg-gray-50/50 rounded-xl">
                <h4 className="font-semibold text-gray-700 mb-2">Related Words</h4>
                <div className="flex flex-wrap gap-4 text-sm">
                  {meaning.synonyms && meaning.synonyms.length > 0 && (
                    <div>
                      <span className="font-medium text-green-700">Synonyms: </span>
                      <span className="text-green-600">
                        {meaning.synonyms.slice(0, 8).join(', ')}
                      </span>
                    </div>
                  )}
                  {meaning.antonyms && meaning.antonyms.length > 0 && (
                    <div>
                      <span className="font-medium text-red-700">Antonyms: </span>
                      <span className="text-red-600">
                        {meaning.antonyms.slice(0, 8).join(', ')}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Additional Phonetics */}
      {wordData.phonetics.length > 1 && (
        <div className="mt-8 p-4 bg-blue-50/50 rounded-xl">
          <h3 className="font-semibold text-blue-700 mb-3">Pronunciation Variations</h3>
          <div className="flex flex-wrap gap-3">
            {wordData.phonetics.map((phonetic, index) => (
              <div key={index} className="flex items-center gap-2">
                {phonetic.text && (
                  <span className="text-blue-600">/{phonetic.text}/</span>
                )}
                {phonetic.audio && (
                  <button
                    onClick={() => playAudio(phonetic.audio!)}
                    className="p-1 text-blue-500 hover:text-blue-600 transition-colors"
                    title="Play pronunciation"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};