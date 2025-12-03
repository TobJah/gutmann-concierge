import React from 'react';

const ContactView = ({ setView, quota }) => {
  return (
    <div className="min-h-screen bg-gutmann-cream p-8 font-sans flex flex-col items-center justify-center">
      <div className="max-w-2xl w-full bg-white p-12 rounded-3xl shadow-xl">
        <button 
          onClick={() => setView('future')} 
          className="text-gray-400 mb-8 hover:text-gutmann-green font-bold text-sm uppercase tracking-wider"
        >
          ← Zurück zur Simulation
        </button>
        
        <h2 className="text-4xl font-serif text-gutmann-green mb-6">Ihr Weg zur persönlichen Beratung</h2>
        <p className="text-gray-600 mb-8 leading-relaxed">
          Basierend auf Ihrer Simulation ({quota}% Aktienquote) haben wir folgende Analyse vorbereitet. 
          Bitte verraten Sie uns noch ein Detail, damit wir den richtigen Experten für Sie finden.
        </p>

        <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 mb-8">
          <label className="block font-bold text-gutmann-dark mb-4 text-sm uppercase tracking-wide">
            Welches Ziel verfolgen Sie primär?
          </label>
          <div className="space-y-3">
            <label className="flex items-center space-x-3 p-4 bg-white rounded-xl border border-gray-200 cursor-pointer hover:border-gutmann-green transition-colors">
              <input type="radio" name="goal" className="accent-gutmann-green w-5 h-5" />
              <span className="text-gray-800">Langfristiger Vermögensaufbau</span>
            </label>
            <label className="flex items-center space-x-3 p-4 bg-white rounded-xl border border-gray-200 cursor-pointer hover:border-gutmann-green transition-colors">
              <input type="radio" name="goal" className="accent-gutmann-green w-5 h-5" />
              <span className="text-gray-800">Kapitalerhalt & Sicherheit</span>
            </label>
          </div>
        </div>

        <button className="w-full bg-gutmann-lime text-gutmann-dark py-4 rounded-full font-bold hover:bg-gutmann-lime-hover transition-colors shadow-lg">
          Weiter zum Kontaktformular
        </button>
      </div>
    </div>
  );
};

export default ContactView;