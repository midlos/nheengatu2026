import React, { useState } from 'react';

interface HeaderProps {
  completedCount: number;
  totalSections: number;
  currentLesson: number;
  onLessonChange: (lesson: number) => void;
}

const Header: React.FC<HeaderProps> = ({ completedCount, totalSections, currentLesson, onLessonChange }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const progressPercentage = Math.round((completedCount / totalSections) * 100);
  const totalLessons = 13;

  const handleLessonSelect = (lesson: number) => {
    onLessonChange(lesson);
    setIsDropdownOpen(false);
  };

  return (
    <header className="gradient-bg text-white py-6 shadow-xl sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-0">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-2">
              <span>🌿</span> Nheengatu
            </h1>
            <p className="text-green-200 text-sm">Língua Geral Amazônica</p>
          </div>
          
          <div className="flex items-center gap-4">
            {/* Lesson Selector */}
            <div className="relative">
              <button 
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="bg-white/20 hover:bg-white/30 transition rounded-full px-4 py-2 flex items-center gap-2 cursor-pointer"
              >
                <span className="text-sm font-bold">Lição {currentLesson} de {totalLessons}</span>
                <span className="text-xs">▼</span>
              </button>

              {isDropdownOpen && (
                <div className="absolute top-full mt-2 left-0 w-48 bg-white text-gray-800 rounded-xl shadow-2xl py-2 z-50 border border-gray-100 max-h-64 overflow-y-auto">
                  {Array.from({ length: totalLessons }, (_, i) => i + 1).map((num) => (
                    <button
                      key={num}
                      onClick={() => handleLessonSelect(num)}
                      className={`
                        w-full text-left px-4 py-2 hover:bg-green-50 transition text-sm flex justify-between items-center
                        ${currentLesson === num ? 'bg-green-100 font-bold text-green-800' : ''}
                      `}
                    >
                      <span>Lição {num}</span>
                      {currentLesson === num && <span>✓</span>}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Progress Bar */}
            <div className="flex items-center gap-2">
              <span className="text-sm hidden sm:inline">Progresso:</span>
              <div className="w-24 sm:w-32 bg-white/30 rounded-full h-3">
                <div 
                  className="bg-green-400 h-3 rounded-full transition-all duration-500 ease-out" 
                  style={{ width: `${progressPercentage}%` }}
                ></div>
              </div>
              <span className="text-sm font-bold">{progressPercentage}%</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Mobile Overlay for Dropdown */}
      {isDropdownOpen && (
        <div 
          className="fixed inset-0 z-40 bg-transparent"
          onClick={() => setIsDropdownOpen(false)}
        />
      )}
    </header>
  );
};

export default Header;