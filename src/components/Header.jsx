import React from 'react';

const Header = ({ view, setView }) => {
  return (
    <header className="max-w-7xl mx-auto mb-10 bg-gutmann-green p-8 rounded-3xl shadow-xl flex flex-col md:flex-row justify-between items-end relative overflow-hidden">
      {/* Dekorative Elemente */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -mr-16 -mt-16 pointer-events-none"></div>

      <div className="relative z-10">
        <h1 className="text-4xl font-serif text-white mb-2">Bank Gutmann Concierge</h1>
        <p className="text-gutmann-lime font-medium tracking-wide">
          {view === 'future' ? 'Szenario: Zukunftssimulation' : 'Szenario: Historischer Realitätscheck'}
        </p>
      </div>
      
      {/* Navigation Buttons oben */}
      <div className="flex gap-4 mt-6 md:mt-0 relative z-10">
         {view === 'history' && (
          <button onClick={() => setView('future')} className="text-sm font-bold text-white/80 hover:text-white transition-colors border-b border-transparent hover:border-white pb-1">
            ← Zurück zur Prognose
          </button>
         )}
         <button 
           onClick={() => setView('contact')}
           className="bg-gutmann-lime text-gutmann-dark px-8 py-3 rounded-full font-bold text-sm hover:bg-gutmann-lime-hover transition-colors shadow-lg"
         >
           Termin vereinbaren
         </button>
      </div>
    </header>
  );
};

export default Header;