
import React, { useEffect, useRef } from 'react';

interface ConsoleProps {
  logs: string[];
}

const Console: React.FC<ConsoleProps> = ({ logs }) => {
  const consoleEndRef = useRef<HTMLDivElement | null>(null);

  const scrollToBottom = () => {
    consoleEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [logs]);

  return (
    <div className="bg-black/60 h-64 rounded-lg p-4 font-mono text-sm text-green-400 overflow-y-auto border border-slate-700">
      {logs.map((log, index) => (
        <div key={index} className="flex">
            <span className="text-slate-500 mr-2 select-none">{'>'}</span>
            <p>{log}</p>
        </div>
      ))}
      <div ref={consoleEndRef} />
    </div>
  );
};

export default Console;
