import React from 'react';

const Slider = ({ label, value, min, max, step, unit, onChange, isHighlighting, onExplain }) => {
  return (
    <div 
      // Wenn Highlighting aktiv ist, machen wir den Rahmen grün und den Cursor zum Fragezeichen
      className={`
        mb-6 p-4 rounded-lg transition-all duration-300 relative
        ${isHighlighting 
          ? 'border-2 border-green-500 bg-green-50 cursor-help shadow-md transform scale-105' 
          : 'border border-transparent'
        }
      `}
      onClick={() => isHighlighting && onExplain && onExplain()}
    >
      {/* Kleines Info-Badge wenn aktiv */}
      {isHighlighting && (
        <div className="absolute -top-3 -right-3 bg-green-600 text-white text-xs px-2 py-1 rounded-full shadow-sm animate-bounce">
          Erklären?
        </div>
      )}

      <div className="flex justify-between mb-2 align-bottom">
        <label className="font-serif text-gray-700 font-medium text-lg">{label}</label>
        <div className="text-gutmann-blue font-bold text-xl">
          {value.toLocaleString()} {unit}
        </div>
      </div>
      
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        disabled={isHighlighting} // Slider sperren, wenn man im Erklärmodus ist? (Optional)
        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-gutmann-blue"
      />
    </div>
  );
};

export default Slider;