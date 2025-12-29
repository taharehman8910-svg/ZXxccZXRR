
import React, { useState, useEffect, useCallback } from 'react';
import { Choice, GameState, RoundRecord, GameResult } from './types';
import { geminiService } from './services/geminiService';
import { ChoiceIcon } from './components/ChoiceIcon';

const App: React.FC = () => {
  const [state, setState] = useState<GameState>({
    userScore: 0,
    aiScore: 0,
    history: [],
    isPending: false,
    currentResult: null,
  });

  const calculateResult = (user: Choice, ai: Choice): GameResult => {
    if (user === ai) return 'Draw';
    if (
      (user === 'Rock' && ai === 'Scissors') ||
      (user === 'Paper' && ai === 'Rock') ||
      (user === 'Scissors' && ai === 'Paper')
    ) {
      return 'Win';
    }
    return 'Loss';
  };

  const handleChoice = async (userChoice: Choice) => {
    if (state.isPending) return;

    setState(prev => ({ ...prev, isPending: true, currentResult: null }));

    const response = await geminiService.playRound(userChoice);
    const result = calculateResult(userChoice, response.aiChoice);

    const newRecord: RoundRecord = {
      id: crypto.randomUUID(),
      userChoice,
      aiChoice: response.aiChoice,
      result,
      timestamp: Date.now(),
    };

    setState(prev => ({
      ...prev,
      isPending: false,
      currentResult: newRecord,
      userScore: result === 'Win' ? prev.userScore + 1 : prev.userScore,
      aiScore: result === 'Loss' ? prev.aiScore + 1 : prev.aiScore,
      history: [newRecord, ...prev.history].slice(0, 50),
    }));
  };

  const resetGame = () => {
    setState({
      userScore: 0,
      aiScore: 0,
      history: [],
      isPending: false,
      currentResult: null,
    });
  };

  return (
    <div className="min-h-screen bg-grid flex flex-col items-center p-4 md:p-8">
      {/* Header & Scoreboard */}
      <header className="w-full max-w-4xl flex flex-col items-center mb-8">
        <h1 className="text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-indigo-500 mb-6 glow-effect tracking-tighter uppercase">
          Zenith Arena
        </h1>
        
        <div className="flex gap-8 w-full justify-center">
          <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700 p-6 rounded-2xl w-40 text-center shadow-xl">
            <p className="text-slate-400 uppercase text-xs font-bold tracking-widest mb-1">Human</p>
            <p className="text-5xl font-black mono text-sky-400">{state.userScore}</p>
          </div>
          <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700 p-6 rounded-2xl w-40 text-center shadow-xl border-indigo-500/30">
            <p className="text-slate-400 uppercase text-xs font-bold tracking-widest mb-1">Zenith AI</p>
            <p className="text-5xl font-black mono text-indigo-400">{state.aiScore}</p>
          </div>
        </div>
      </header>

      {/* Main Arena */}
      <main className="w-full max-w-4xl flex-1 flex flex-col items-center">
        <div className="w-full bg-slate-900/80 border border-slate-800 rounded-3xl p-8 mb-8 relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-sky-500 to-transparent opacity-50"></div>
          
          <div className="flex flex-col md:flex-row justify-around items-center gap-8 mb-12">
            {/* User choice slot */}
            <div className="flex flex-col items-center">
              <span className="text-slate-500 text-xs font-bold mb-4 uppercase tracking-widest">Your Move</span>
              <div className={`w-32 h-32 rounded-full flex items-center justify-center border-4 transition-all duration-300 ${state.currentResult ? 'border-sky-500 bg-sky-500/10' : 'border-slate-800 bg-slate-800/30'}`}>
                {state.currentResult ? (
                  <ChoiceIcon choice={state.currentResult.userChoice} className="w-16 h-16 text-sky-400" />
                ) : (
                  <span className="text-slate-700 text-4xl">?</span>
                )}
              </div>
            </div>

            <div className="text-slate-700 text-3xl font-black italic">VS</div>

            {/* AI choice slot */}
            <div className="flex flex-col items-center">
              <span className="text-slate-500 text-xs font-bold mb-4 uppercase tracking-widest">Zenith's Move</span>
              <div className={`w-32 h-32 rounded-full flex items-center justify-center border-4 transition-all duration-300 ${state.currentResult ? 'border-indigo-500 bg-indigo-500/10' : 'border-slate-800 bg-slate-800/30'} ${state.isPending ? 'animate-pulse' : ''}`}>
                {state.isPending ? (
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce delay-75"></div>
                    <div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce delay-150"></div>
                  </div>
                ) : state.currentResult ? (
                  <ChoiceIcon choice={state.currentResult.aiChoice} className="w-16 h-16 text-indigo-400" />
                ) : (
                  <span className="text-slate-700 text-4xl">?</span>
                )}
              </div>
            </div>
          </div>

          {/* Result Banner */}
          <div className="h-24 flex flex-col items-center justify-center text-center">
            {state.currentResult && (
              <>
                <h2 className={`text-4xl font-black uppercase tracking-tighter mb-2 animate-bounce ${
                  state.currentResult.result === 'Win' ? 'text-green-400' : 
                  state.currentResult.result === 'Loss' ? 'text-red-400' : 'text-slate-400'
                }`}>
                  {state.currentResult.result === 'Win' ? 'Victory!' : 
                   state.currentResult.result === 'Loss' ? 'Defeat' : 'Draw'}
                </h2>
                <p className="text-slate-300 italic max-w-lg px-4 font-medium">
                  "{state.history[0]?.aiChoice && "Zenith says: ..."}" - check history for context.
                </p>
              </>
            )}
            {!state.currentResult && !state.isPending && (
              <p className="text-slate-500 uppercase font-bold tracking-widest text-sm">Make your move, mortal.</p>
            )}
            {state.isPending && (
              <p className="text-indigo-400 uppercase font-bold tracking-widest text-sm animate-pulse">Zenith is contemplating...</p>
            )}
          </div>
        </div>

        {/* Controls */}
        <div className="grid grid-cols-3 gap-4 md:gap-8 w-full max-w-2xl mb-12">
          {(['Rock', 'Paper', 'Scissors'] as Choice[]).map((choice) => (
            <button
              key={choice}
              onClick={() => handleChoice(choice)}
              disabled={state.isPending}
              className={`group flex flex-col items-center p-6 rounded-2xl border-2 transition-all duration-200 transform hover:-translate-y-1 active:scale-95 ${
                state.isPending 
                  ? 'opacity-50 cursor-not-allowed border-slate-800' 
                  : 'border-slate-800 bg-slate-800/40 hover:border-sky-400 hover:bg-sky-400/5 hover:shadow-[0_0_20px_rgba(56,189,248,0.2)]'
              }`}
            >
              <ChoiceIcon choice={choice} className="w-12 h-12 md:w-16 md:h-16 mb-4 text-slate-400 group-hover:text-sky-400 transition-colors" />
              <span className="font-bold text-sm md:text-base text-slate-400 group-hover:text-slate-100 uppercase tracking-widest">{choice}</span>
            </button>
          ))}
        </div>

        {/* Replay/Reset */}
        <button 
          onClick={resetGame}
          className="text-slate-500 hover:text-red-400 text-xs font-bold uppercase tracking-[0.2em] transition-colors flex items-center gap-2 mb-12"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          Reboot System
        </button>

        {/* History Log */}
        <div className="w-full max-w-3xl">
          <h3 className="text-slate-500 text-xs font-black uppercase tracking-[0.3em] mb-4 text-center border-b border-slate-800 pb-4">Transmission Logs</h3>
          <div className="space-y-3 overflow-y-auto max-h-60 px-4 custom-scrollbar">
            {state.history.length === 0 && (
              <p className="text-center text-slate-700 font-mono text-sm italic py-8">No rounds logged yet.</p>
            )}
            {state.history.map((round) => (
              <div key={round.id} className="flex items-center justify-between bg-slate-800/30 border border-slate-800/50 p-4 rounded-xl group hover:border-slate-700 transition-colors">
                <div className="flex items-center gap-4">
                  <div className={`text-xs font-black uppercase px-2 py-1 rounded ${
                    round.result === 'Win' ? 'bg-green-500/10 text-green-500' :
                    round.result === 'Loss' ? 'bg-red-500/10 text-red-500' : 'bg-slate-700 text-slate-300'
                  }`}>
                    {round.result}
                  </div>
                  <div className="flex items-center gap-2 text-slate-300 font-medium">
                    <span className="text-xs text-slate-500">YOU:</span>
                    <span className="text-sky-400">{round.userChoice}</span>
                    <span className="text-slate-600 text-xs mx-1">vs</span>
                    <span className="text-xs text-slate-500">AI:</span>
                    <span className="text-indigo-400">{round.aiChoice}</span>
                  </div>
                </div>
                <div className="text-[10px] text-slate-600 font-mono">
                  {new Date(round.timestamp).toLocaleTimeString()}
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <footer className="mt-12 text-slate-600 text-[10px] uppercase tracking-[0.4em] text-center w-full max-w-4xl border-t border-slate-800/50 pt-8 pb-4">
        Powered by Gemini Intelligence • Sub-System Zenith v3.14
      </footer>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(30, 41, 59, 0.3);
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(71, 85, 105, 0.5);
          border-radius: 20px;
        }
      `}</style>
    </div>
  );
};

export default App;
