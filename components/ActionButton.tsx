
import React from 'react';
import SpinnerIcon from './icons/SpinnerIcon';

interface ActionButtonProps {
  number: number;
  onClick: () => void;
  isLoading: boolean;
}

const ActionButton: React.FC<ActionButtonProps> = ({ number, onClick, isLoading }) => {
  return (
    <button
      onClick={onClick}
      disabled={isLoading}
      className="relative flex items-center justify-center h-20 bg-gradient-to-br from-cyan-500 to-purple-600 rounded-lg shadow-md hover:shadow-lg hover:shadow-cyan-500/50 transform hover:-translate-y-1 transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-cyan-400 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
    >
      <span className={`text-xl font-bold text-white transition-opacity duration-300 ${isLoading ? 'opacity-0' : 'opacity-100'}`}>
        Action {number}
      </span>
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center">
            <SpinnerIcon className="w-6 h-6 text-white"/>
        </div>
      )}
    </button>
  );
};

export default ActionButton;
