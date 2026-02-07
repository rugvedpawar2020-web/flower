
import React, { useState, useEffect, useCallback } from 'react';
import { AppState } from './types';
import FloatingHearts from './components/FloatingHearts';
import RoseCanvas from './components/RoseCanvas';
import RoseRain from './components/RoseRain';
import { generateRosePoem, generateLoveLetter } from './services/geminiService';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.LOCKED);
  const [name, setName] = useState('');
  const [roseColor, setRoseColor] = useState('#ff4d6d');
  const [roseLabel, setRoseLabel] = useState('');
  const [poem, setPoem] = useState('');
  const [letter, setLetter] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showLetter, setShowLetter] = useState(false);
  const [isRainActive, setIsRainActive] = useState(false);

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      setAppState(AppState.GARDEN);
    }
  };

  const handleRosePick = async (color: string, label: string) => {
    setRoseColor(color);
    setRoseLabel(label);
    setIsLoading(true);
    setAppState(AppState.BLOOM);
    setIsRainActive(true);
    
    // Stop rain after some time to keep it special
    setTimeout(() => setIsRainActive(false), 8000);
    
    try {
      const generatedPoem = await generateRosePoem(name, label);
      setPoem(generatedPoem);
      const generatedLetter = await generateLoveLetter(name, label);
      setLetter(generatedLetter);
    } catch (error) {
      console.error("Content generation failed", error);
      setPoem("Though miles apart, our hearts beat as one, like roses in the morning sun. Forever I am yours.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative flex flex-col items-center justify-center bg-zinc-950 text-white p-6 overflow-hidden">
      <FloatingHearts />
      <RoseRain active={isRainActive} color={roseColor} />
      
      {/* Background Glow */}
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-rose-900/10 rounded-full blur-[150px] pointer-events-none z-0"></div>

      {appState === AppState.LOCKED && (
        <div className="z-10 text-center space-y-8 max-w-md w-full animate-in fade-in zoom-in duration-700">
          <h1 className="text-6xl font-romantic text-rose-500 mb-4 drop-shadow-[0_0_15px_rgba(244,63,94,0.3)]">Eternal Bloom</h1>
          <p className="text-zinc-400 font-light tracking-[0.4em] uppercase text-[10px]">A Rose Day Special For Someone Special</p>
          
          <form onSubmit={handleUnlock} className="space-y-4">
            <div className="relative group">
              <input 
                type="text" 
                placeholder="Who is my beautiful girl?"
                className="w-full bg-zinc-900/50 border border-zinc-800 focus:border-rose-500/50 outline-none p-4 rounded-2xl text-center text-lg transition-all focus:ring-4 focus:ring-rose-500/10 placeholder:text-zinc-700"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <button 
              type="submit"
              className="w-full py-4 px-8 bg-gradient-to-r from-rose-700 to-rose-500 hover:from-rose-600 hover:to-rose-400 rounded-2xl font-semibold text-lg transition-all transform hover:scale-[1.02] active:scale-95 shadow-[0_10px_30px_-10px_rgba(244,63,94,0.5)]"
            >
              Open My Heart
            </button>
          </form>
        </div>
      )}

      {appState === AppState.GARDEN && (
        <div className="z-10 text-center space-y-12 animate-in slide-in-from-bottom duration-1000 max-w-2xl">
          <div className="space-y-2">
            <h2 className="text-5xl font-romantic text-rose-400">Happy Rose Day, {name}</h2>
            <p className="text-zinc-500 font-light leading-relaxed max-w-lg mx-auto italic">
              "In the garden of my thoughts, you are the only flower that never fades. Since I cannot hold your hand today, let these blooms hold my promises."
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { color: '#e11d48', label: 'Red Rose', meaning: 'Eternal Passion' },
              { color: '#fb7185', label: 'Pink Rose', meaning: 'Gentle Affection' },
              { color: '#f8fafc', label: 'White Rose', meaning: 'Ethereal Devotion' },
              { color: '#fbbf24', label: 'Yellow Rose', meaning: 'Radiant Joy' }
            ].map((rose) => (
              <button
                key={rose.label}
                onClick={() => handleRosePick(rose.color, rose.label)}
                className="group relative flex flex-col items-center p-6 bg-zinc-900/30 border border-zinc-800/50 rounded-3xl transition-all hover:bg-rose-500/5 hover:border-rose-500/40 hover:-translate-y-2 backdrop-blur-sm"
              >
                <div 
                  className="w-16 h-16 rounded-full mb-4 blur-md group-hover:blur-lg transition-all opacity-50"
                  style={{ backgroundColor: rose.color }}
                ></div>
                <div className="absolute top-10 w-8 h-8 rounded-full shadow-inner" style={{ backgroundColor: rose.color }}></div>
                <span className="font-serif text-lg mb-1">{rose.label}</span>
                <span className="text-[10px] text-zinc-600 uppercase tracking-widest font-bold">{rose.meaning}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {appState === AppState.BLOOM && (
        <div className="z-10 w-full max-w-5xl flex flex-col items-center animate-in fade-in zoom-in duration-1000">
          <div className="mb-8 text-center animate-pulse">
             <h2 className="text-2xl font-romantic text-rose-500/80 tracking-widest">Forever I am yours</h2>
          </div>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-16 w-full px-4">
            <div className="flex flex-col items-center">
               <RoseCanvas color={roseColor} isBlooming={!isLoading} />
               {!isLoading && (
                 <div className="mt-6 text-center space-y-1">
                   <p className="font-romantic text-rose-400 text-4xl animate-bounce">For You</p>
                   <p className="text-[10px] text-zinc-600 uppercase tracking-[0.5em]">A {roseLabel} for my soulmate</p>
                 </div>
               )}
            </div>

            <div className="max-w-md w-full text-center md:text-left space-y-8 bg-zinc-900/40 p-10 rounded-[2.5rem] backdrop-blur-xl border border-white/10 shadow-2xl relative overflow-hidden">
              {/* Subtle texture overlay */}
              <div className="absolute inset-0 opacity-5 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/paper.png')]"></div>
              
              {isLoading ? (
                <div className="space-y-6 py-10">
                  <div className="flex gap-2 justify-center md:justify-start">
                    <div className="h-2.5 w-2.5 bg-rose-500 rounded-full animate-bounce"></div>
                    <div className="h-2.5 w-2.5 bg-rose-500 rounded-full animate-bounce delay-150"></div>
                    <div className="h-2.5 w-2.5 bg-rose-500 rounded-full animate-bounce delay-300"></div>
                  </div>
                  <p className="text-rose-300/60 italic font-serif text-lg">Gathering the stars to write your poem...</p>
                </div>
              ) : (
                <div className="animate-in slide-in-from-right duration-1000 space-y-8 relative z-10">
                  <div className="space-y-6">
                    <h3 className="text-rose-500/80 uppercase tracking-[0.4em] text-[10px] mb-2 font-black italic">The Poetry of the {roseLabel}</h3>
                    <div className="relative">
                      <p className="text-2xl font-serif leading-relaxed text-zinc-100 italic first-letter:text-4xl first-letter:font-romantic first-letter:text-rose-400">
                        {poem}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row gap-4 pt-4">
                    <button 
                      onClick={() => setShowLetter(true)}
                      className="flex-1 py-4 px-6 rounded-2xl bg-rose-600/10 hover:bg-rose-600/20 border border-rose-500/30 transition-all text-xs uppercase tracking-widest font-bold text-rose-300 shadow-lg shadow-rose-900/20"
                    >
                      Read My Letter
                    </button>
                    <button 
                      onClick={() => setAppState(AppState.GARDEN)}
                      className="flex-1 py-4 px-6 rounded-2xl border border-white/5 text-zinc-500 hover:text-white hover:border-white/20 transition-all text-xs uppercase tracking-widest bg-white/5"
                    >
                      Return to Garden
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {showLetter && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-xl animate-in fade-in duration-500">
          <div className="bg-zinc-900/90 border border-white/10 p-8 md:p-16 rounded-[2.5rem] max-w-2xl w-full max-h-[85vh] overflow-y-auto relative shadow-[0_0_100px_rgba(244,63,94,0.15)]">
            <button 
              onClick={() => setShowLetter(false)}
              className="absolute top-8 right-8 text-zinc-600 hover:text-rose-500 transition-colors p-2 hover:bg-white/5 rounded-full"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>
            
            <div className="font-serif prose prose-invert max-w-none text-zinc-200 leading-relaxed">
               <h2 className="text-5xl font-romantic text-rose-500 mb-10">My Dearest {name},</h2>
               <div className="whitespace-pre-wrap italic text-xl opacity-95 first-letter:text-6xl first-letter:font-romantic first-letter:text-rose-400 first-letter:float-left first-letter:mr-4 first-letter:leading-none">
                 {letter}
               </div>
               <div className="mt-16 pt-10 border-t border-white/10">
                 <p className="text-zinc-500 text-[10px] uppercase tracking-[0.4em] mb-3 font-bold">My eternal vow to you:</p>
                 <p className="text-rose-500 font-romantic text-5xl drop-shadow-sm">Forever I am yours.</p>
               </div>
            </div>
          </div>
        </div>
      )}

      <footer className="fixed bottom-8 z-10 text-[9px] text-zinc-700 tracking-[0.6em] uppercase font-bold text-center w-full opacity-60">
        &copy; {new Date().getFullYear()} &bull; A Sanctuary for Our Love
      </footer>
    </div>
  );
};

export default App;
