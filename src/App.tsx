import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { questionsData } from './data';

export default function App() {
  const [started, setStarted] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const currentQuestion = questionsData[currentQuestionIndex];
  const questionsAnswered = currentQuestionIndex + (selectedOption ? 1 : 0);
  const completionPercentage = (questionsAnswered / questionsData.length) * 100;

  const handleStart = () => {
    setStarted(true);
    setCurrentQuestionIndex(0);
    setScore(0);
    setSelectedOption(null);
    setIsFinished(false);
  };

  const handleOptionSelect = (label: string) => {
    if (selectedOption !== null) return;
    setSelectedOption(label);
    if (label === currentQuestion.correctAnswer) {
      setScore(s => s + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestionIndex < questionsData.length - 1) {
      setCurrentQuestionIndex(i => i + 1);
      setSelectedOption(null);
    } else {
      setIsFinished(true);
    }
  };

  const handleEndEarly = () => {
    setIsFinished(true);
  };

  return (
    <div className="h-[100dvh] w-full bg-[#FDFCFB] text-[#1A1A1A] font-sans flex flex-col overflow-hidden selection:bg-[#1A1A1A]/10">
      {/* Top Navigation / Header */}
      <header className="border-b border-[#1A1A1A]/10 px-6 md:px-12 py-6 md:py-8 flex justify-between items-end shrink-0 bg-[#FDFCFB] z-20">
        <div className="max-w-md">
          <p className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#8C8885] mb-2">Biochemistry Module — 04</p>
          <h1 className="text-3xl md:text-4xl font-serif italic font-light">Proteins & Vitamins</h1>
        </div>
        <div className="text-right flex flex-col items-end">
          <span className="text-[10px] uppercase tracking-[0.2em] font-semibold block mb-1">Completion</span>
          <div className="flex items-center gap-4">
            <div className="w-32 md:w-48 h-[2px] bg-[#E8E4E1] hidden sm:block overflow-hidden hidden sm:block">
              <div 
                className="h-full bg-[#1A1A1A] transition-all duration-500 ease-out"
                style={{ width: `${completionPercentage}%` }}
              ></div>
            </div>
            <span className="font-serif italic text-lg md:text-xl min-w-[3ch] text-right">
              {questionsAnswered}/{questionsData.length}
            </span>
          </div>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden relative">
        <AnimatePresence mode="wait">
          {!started && !isFinished && (
            <motion.div
              key="start"
              initial={{ opacity: 0, filter: 'blur(10px)' }}
              animate={{ opacity: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, filter: 'blur(10px)', transition: { duration: 0.3 } }}
              className="flex-1 flex flex-col items-center justify-center p-8 md:p-12 text-center absolute inset-0 bg-[#FDFCFB] z-10"
            >
              <span className="inline-block bg-[#1A1A1A] text-white px-3 py-1 text-[10px] uppercase tracking-widest mb-12">Assessment</span>
              <h1 className="text-6xl md:text-8xl font-serif italic font-light mb-16 leading-[1.1]">
                Proteins & <br/>Vitamins
              </h1>
              
              <button
                onClick={handleStart}
                className="bg-[#1A1A1A] text-white h-16 px-10 flex items-center gap-4 group hover:bg-black transition-colors"
              >
                <span className="text-[11px] uppercase tracking-widest font-bold">Commence</span>
                <span className="text-xl font-serif italic transform group-hover:translate-x-1 transition-transform">→</span>
              </button>
            </motion.div>
          )}

          {started && !isFinished && currentQuestion && (
            <motion.main
              key="quiz"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20, transition: { duration: 0.3 } }}
              className="flex-1 flex flex-col w-full h-full absolute inset-0 bg-[#FDFCFB]"
            >
              <div className="flex-1 flex overflow-hidden w-full">
                {/* Sidebar Navigation */}
                <aside className="w-72 border-r border-[#1A1A1A]/10 p-8 flex-col hidden lg:flex shrink-0">
                  <div className="mb-10">
                    <h2 className="text-[11px] uppercase tracking-widest font-bold mb-6 text-[#1A1A1A]">Topic Index</h2>
                    <div className="space-y-4">
                      <div className={`flex items-center gap-3 transition-opacity ${currentQuestionIndex < 80 ? 'group opacity-100' : 'opacity-40'}`}>
                        <div className={`w-1.5 h-1.5 rounded-full ${currentQuestionIndex < 80 ? 'bg-[#1A1A1A]' : 'border border-[#1A1A1A]'}`}></div>
                        <span className="text-sm font-medium">01 — Proteins (1-80)</span>
                      </div>
                      <div className={`flex items-center gap-3 transition-opacity ${currentQuestionIndex >= 80 ? 'group opacity-100' : 'opacity-40'}`}>
                        <div className={`w-1.5 h-1.5 rounded-full ${currentQuestionIndex >= 80 ? 'bg-[#1A1A1A]' : 'border border-[#1A1A1A]'}`}></div>
                        <span className="text-sm font-medium">02 — Vitamins (81-100)</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-auto">
                    <div className="bg-[#F5F2EF] p-6 rounded-sm border border-[#E8E4E1]">
                      <p className="text-xs leading-relaxed text-[#5A5754]">
                        <span className="font-bold text-[#1A1A1A]">Reference:</span> Performance is tracked accurately throughout the session. Total correct answers: {score}.
                      </p>
                    </div>
                  </div>
                </aside>

                {/* Main Content Area */}
                <section className="flex-1 p-8 md:p-16 flex flex-col justify-center relative overflow-y-auto">
                  {/* Background decorative element */}
                  <div className="absolute top-0 right-0 p-8 md:p-12 opacity-[0.03] select-none pointer-events-none hidden md:block">
                    <span className="text-[160px] md:text-[240px] font-serif italic leading-none">{currentQuestion.id}</span>
                  </div>

                  <div className="max-w-2xl relative z-10 w-full mx-auto md:mx-0 py-8 md:py-0">
                    <span className="inline-block bg-[#1A1A1A] text-white px-3 py-1 text-[10px] uppercase tracking-widest mb-6 md:mb-8">Question {currentQuestion.id}</span>
                    
                    <h2 className="text-2xl md:text-4xl font-serif leading-tight mb-10 text-[#1A1A1A]">
                      {currentQuestion.text}
                    </h2>

                    <div className="grid gap-3 md:gap-4">
                      {currentQuestion.options.map((opt) => {
                        const isSelected = selectedOption === opt.label;
                        const isCorrect = opt.label === currentQuestion.correctAnswer;
                        
                        let btnClasses = "flex items-center w-full p-4 md:p-6 border transition-all duration-200 group text-left ";
                        
                        if (selectedOption !== null) {
                            if (isCorrect) {
                                btnClasses += "border-[#1A1A1A] bg-[#1A1A1A] text-white";
                            } else if (isSelected) {
                                btnClasses += "border-[#8B2E2E] bg-[#FDF2F2] text-[#8B2E2E]";
                            } else {
                                btnClasses += "border-[#1A1A1A]/10 bg-white opacity-50";
                            }
                        } else {
                            btnClasses += "border-[#1A1A1A]/10 hover:border-[#1A1A1A] bg-white";
                        }

                        return (
                          <button
                            key={opt.label}
                            onClick={() => handleOptionSelect(opt.label)}
                            disabled={selectedOption !== null}
                            className={btnClasses}
                          >
                            <span className={`w-8 font-serif italic text-lg transition-opacity ${
                              selectedOption !== null 
                                  ? (isCorrect || isSelected ? 'opacity-80' : 'opacity-40') 
                                  : 'opacity-40 group-hover:opacity-100'
                            }`}>
                              {opt.label}.
                            </span>
                            <span className={`text-base md:text-lg tracking-tight ${selectedOption === null || isCorrect || isSelected ? 'font-medium' : ''}`}>
                              {opt.text}
                            </span>
                            
                            {selectedOption !== null && isCorrect && isSelected && (
                              <div className="ml-auto w-5 h-5 rounded-full border-2 border-white flex items-center justify-center shrink-0">
                                <div className="w-2.5 h-2.5 bg-white rounded-full"></div>
                              </div>
                            )}
                            {selectedOption !== null && isCorrect && !isSelected && (
                              <div className="ml-auto w-5 h-5 flex items-center justify-center shrink-0">
                                <span className="text-white text-sm">✓</span>
                              </div>
                            )}
                            {selectedOption !== null && isSelected && !isCorrect && (
                              <div className="ml-auto w-5 h-5 rounded-full border-2 border-[#8B2E2E] flex items-center justify-center shrink-0">
                                <div className="w-2.5 h-2.5 bg-[#8B2E2E] rounded-full"></div>
                              </div>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </section>
              </div>

              {/* Sticky Footer Controls */}
              <footer className="h-20 md:h-24 border-t border-[#1A1A1A]/10 px-6 md:px-12 flex items-center justify-between bg-white/50 backdrop-blur-sm shrink-0">
                <div className="flex gap-4 md:gap-8 items-center h-full">
                  <button 
                    onClick={handleEndEarly}
                    className="text-[10px] md:text-[11px] uppercase tracking-widest font-bold flex items-center gap-2 group hover:opacity-70 transition-opacity whitespace-nowrap"
                  >
                    <span className="transform group-hover:-translate-x-1 transition-transform">←</span> 
                    <span className="hidden sm:inline">End Early</span>
                    <span className="sm:hidden">Exit</span>
                  </button>
                  <div className="w-[1px] h-4 bg-[#1A1A1A]/10 self-center hidden sm:block"></div>
                  <span className="text-[10px] md:text-[11px] uppercase tracking-widest font-bold opacity-30 whitespace-nowrap">
                    Score: {score}
                  </span>
                </div>
                
                <button 
                  onClick={handleNext}
                  disabled={selectedOption === null}
                  className={`h-full px-6 md:px-12 flex items-center gap-3 md:gap-4 group transition-colors ${
                    selectedOption === null 
                      ? 'opacity-0 pointer-events-none' 
                      : 'bg-[#1A1A1A] text-white hover:bg-black opacity-100'
                  }`}
                >
                  <span className="text-[10px] md:text-[11px] uppercase tracking-widest font-bold whitespace-nowrap">
                    {currentQuestionIndex < questionsData.length - 1 ? 'Next Question' : 'Finish Quiz'}
                  </span>
                  <span className="text-xl md:text-2xl font-serif italic transform group-hover:translate-x-1 transition-transform">→</span>
                </button>
              </footer>
            </motion.main>
          )}

          {isFinished && (
            <motion.div
              key="end"
              initial={{ opacity: 0, filter: 'blur(10px)' }}
              animate={{ opacity: 1, filter: 'blur(0px)' }}
              className="flex-1 flex flex-col items-center justify-center p-8 md:p-12 text-center absolute inset-0 bg-[#FDFCFB] z-10 overflow-y-auto"
            >
              <span className="inline-block bg-[#1A1A1A] text-white px-3 py-1 text-[10px] uppercase tracking-widest mb-10">Assessment Complete</span>
              
              <h1 className="text-5xl md:text-7xl font-serif italic font-light mb-12">Final <br/>Result</h1>
              
              <div className="flex items-end justify-center mb-16 gap-4 border-b border-[#1A1A1A]/10 pb-8 px-6 md:px-12">
                <span className="text-[80px] md:text-[120px] font-serif italic leading-none">{score}</span>
                <div className="w-[1px] h-20 md:h-24 bg-[#1A1A1A]/10 hidden sm:block"></div>
                <span className="text-3xl md:text-5xl text-[#8C8885] font-serif italic leading-none mb-2 md:mb-4">
                  / {questionsAnswered}
                </span>
              </div>

              <button 
                onClick={handleStart}
                className="border border-[#1A1A1A] text-[#1A1A1A] h-16 px-10 flex items-center gap-4 hover:bg-[#1A1A1A] hover:text-white transition-colors group"
              >
                <span className="text-xl font-serif italic transform group-hover:-translate-x-1 transition-transform rotate-180">→</span>
                <span className="text-[11px] uppercase tracking-widest font-bold">Restart Assessment</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
