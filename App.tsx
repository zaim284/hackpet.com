
import React, { useState, useCallback } from 'react';
import ActionButton from './components/ActionButton';
import Console from './components/Console';
import PawIcon from './components/icons/PawIcon';

const App: React.FC = () => {
  const [logs, setLogs] = useState<string[]>(['Welcome to Pet Sim GUI!']);
  const [activeButton, setActiveButton] = useState<number | null>(null);

  const handleActionClick = useCallback((buttonNumber: number) => {
    const timestamp = new Date().toLocaleTimeString();
    setLogs(prevLogs => [...prevLogs, `[${timestamp}] Executing Action #${buttonNumber}...`]);
    
    setActiveButton(buttonNumber);
    setTimeout(() => {
        setLogs(prevLogs => [...prevLogs, `[${timestamp}] Action #${buttonNumber} completed.`]);
        setActiveButton(null);
    }, 1500);

  }, []);

  const actionButtons = Array.from({ length: 12 }, (_, i) => i + 1);

  return (
    <main className="bg-slate-900 min-h-screen w-full flex items-center justify-center p-4 font-sans bg-[url('https://picsum.photos/1920/1080?blur=5')] bg-cover bg-center">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm"></div>
      <div className="relative w-full max-w-4xl bg-slate-800/80 backdrop-blur-lg border border-purple-500/50 rounded-2xl shadow-2xl shadow-purple-900/50 text-white overflow-hidden">
        {/* Header */}
        <header className="flex items-center justify-between p-4 bg-slate-900/50 border-b border-purple-500/50">
          <div className="flex items-center gap-3">
            <PawIcon className="w-8 h-8 text-yellow-400" />
            <h1 className="text-2xl font-bold tracking-wider text-yellow-300 drop-shadow-[0_1px_1px_rgba(0,0,0,0.5)]">
              Pet Simulator <span className="text-cyan-400">GUI</span>
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 bg-red-500 rounded-full border-2 border-slate-900"></span>
            <span className="w-3 h-3 bg-yellow-500 rounded-full border-2 border-slate-900"></span>
            <span className="w-3 h-3 bg-green-500 rounded-full border-2 border-slate-900"></span>
          </div>
        </header>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-6">
          <div className="lg:col-span-2">
            <h2 className="text-lg font-semibold mb-4 text-cyan-300">Script Actions</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {actionButtons.map((num) => (
                <ActionButton
                  key={num}
                  number={num}
                  onClick={() => handleActionClick(num)}
                  isLoading={activeButton === num}
                />
              ))}
            </div>
          </div>

          <div className="lg:col-span-1">
             <h2 className="text-lg font-semibold mb-4 text-cyan-300">Output Console</h2>
             <Console logs={logs} />
          </div>
        </div>

        {/* Footer */}
        <footer className="p-3 bg-slate-900/50 border-t border-purple-500/50 text-center">
            <p className="text-xs text-slate-400">v1.0.0 - For demonstration purposes only.</p>
        </footer>
      </div>
    </main>
  );
};

export default App;
