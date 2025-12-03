import React from 'react';

const ConciergeTrigger = ({ isActive, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`fixed bottom-8 right-8 z-50 flex items-center justify-center 
        transition-all duration-300 shadow-2xl
        ${isActive ? 'w-16 h-16 bg-gutmann-gold scale-110' : 'w-14 h-14 bg-gutmann-blue hover:scale-105'}
        rounded-full text-white border-2 border-white
      `}
    >
      {isActive ? (
        // X Icon (Schließen)
        <span className="text-2xl font-bold">✕</span>
      ) : (
        // Klingel Icon (Emoji reicht für Prototyp)
        <span className="text-2xl">🔔</span>
      )}
    </button>
  );
};

export default ConciergeTrigger;