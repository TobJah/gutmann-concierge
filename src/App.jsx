import React, { useState, useEffect } from 'react';
import Slider from './components/Slider';
import SimulationChart from './components/SimulationChart';
import ConciergeTrigger from './components/ConciergeTrigger';
import Header from './components/Header';
import ContactView from './components/ContactView';

function App() {
  // --- STATE ---
  const [invest, setInvest] = useState(50000);
  const [monthly, setMonthly] = useState(500);
  const [horizon, setHorizon] = useState(20);
  const [quota, setQuota] = useState(50);
  
  const [view, setView] = useState('future'); // 'future' | 'history' | 'contact'

  const [chartData, setChartData] = useState([]);
  const [xAxisLabels, setXAxisLabels] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // Concierge
  const [isConciergeActive, setIsConciergeActive] = useState(false);
  const [conciergeMessage, setConciergeMessage] = useState("Willkommen! Ich begleite Sie durch Ihre Simulation.");

  // --- API LOGIK ---
  useEffect(() => {
    if (view === 'contact') return;

    const fetchData = async () => {
      setIsLoading(true);
      try {
        let url = view === 'future' 
          ? 'http://127.0.0.1:8000/api/simulate/future' 
          : 'http://127.0.0.1:8000/api/simulate/history';
        
        let body = view === 'future'
          ? { invest, monthly, horizon, quota }
          : { invest, monthly, quota };

        const response = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body)
        });
        
        const data = await response.json();

        if (view === 'future') {
          setChartData(data);
          setXAxisLabels(null);
        } else {
          setChartData(data.series);
          setXAxisLabels(data.categories);
        }
      } catch (error) {
        console.error("Fehler beim Backend:", error);
        setConciergeMessage("Ich kann den Server nicht erreichen. Läuft das Backend?");
      }
      setIsLoading(false);
    };

    const timer = setTimeout(() => fetchData(), 200);
    return () => clearTimeout(timer);

  }, [invest, monthly, horizon, quota, view]);

  // --- RENDER ---
  
  // 1. Kontakt View (ausgelagert)
  if (view === 'contact') {
    return <ContactView setView={setView} quota={quota} />;
  }

  // 2. Main Simulation View
  return (
    <div className={`min-h-screen p-8 font-sans transition-colors duration-500 ${isConciergeActive ? 'bg-gray-200' : 'bg-gutmann-cream'}`}>
      
      {/* Header (ausgelagert) */}
      <Header view={view} setView={setView} />

      {/* Concierge Overlay */}
      {isConciergeActive && (
        <div className="fixed top-32 right-8 z-40 max-w-sm bg-white p-8 rounded-tl-3xl rounded-bl-3xl rounded-br-3xl shadow-2xl border-l-8 border-gutmann-lime animate-fade-in">
           <h3 className="font-serif text-xl font-bold text-gutmann-green mb-3">Ihr Concierge</h3>
           <p className="text-gray-700 leading-relaxed font-serif italic">{conciergeMessage}</p>
        </div>
      )}

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-10">
        
        {/* LINKS: Slider Panel */}
        <div className="lg:col-span-4 bg-white p-8 rounded-3xl shadow-sm h-fit border border-gray-100">
          <h2 className="text-2xl font-serif mb-8 text-gutmann-green">Ihre Parameter</h2>
          <Slider label="Anfangsinvestment" value={invest} min={0} max={500000} step={1000} unit="€" onChange={setInvest} isHighlighting={isConciergeActive} />
          <Slider label="Monatlicher Sparbetrag" value={monthly} min={0} max={5000} step={50} unit="€" onChange={setMonthly} isHighlighting={isConciergeActive} />
          <div className={view === 'history' ? 'opacity-40 pointer-events-none grayscale' : ''}>
             <Slider label="Anlagehorizont" value={horizon} min={5} max={40} step={1} unit="Jahre" onChange={setHorizon} isHighlighting={isConciergeActive} />
          </div>
          <Slider label="Aktienquote" value={quota} min={0} max={100} step={10} unit="%" onChange={setQuota} isHighlighting={isConciergeActive} />
        </div>

        {/* RECHTS: Chart Area */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          <div className="relative">
             {isLoading && (
               <div className="absolute inset-0 bg-white/80 z-20 flex items-center justify-center rounded-3xl">
                 <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gutmann-green"></div>
               </div>
             )}
             
             <SimulationChart 
                title={view === 'future' ? `Prognose` : `Historie`} 
                dataSeries={chartData} 
                xAxisCategories={xAxisLabels}
             />
          </div>

          {/* CTA Area (Könnte man auch noch auslagern, aber ist klein genug für hier) */}
          {view === 'future' ? (
            <div className="bg-[#eef3f1] border border-[#dce6e1] p-8 rounded-3xl flex justify-between items-center shadow-sm">
              <div>
                <h3 className="font-serif text-xl text-gutmann-green font-bold mb-1">Realitätscheck?</h3>
                <p className="text-sm text-gutmann-green-dark/70">Sehen Sie, wie dieses Portfolio in der Finanzkrise 2008 reagiert hätte.</p>
              </div>
              <button onClick={() => setView('history')} className="text-gutmann-green font-bold border-b-2 border-gutmann-green hover:border-transparent transition-all">
                Historie simulieren →
              </button>
            </div>
          ) : (
            <div className="bg-[#fcfcd0] border border-[#f0f0a8] p-8 rounded-3xl flex justify-between items-center shadow-sm">
              <div>
                 <h3 className="font-serif text-gutmann-dark font-bold mb-1">Überzeugt?</h3>
                 <p className="text-sm text-gutmann-dark/70">Lassen Sie uns über Ihre Strategie sprechen.</p>
              </div>
              <button 
                onClick={() => setView('contact')}
                className="bg-gutmann-dark text-gutmann-lime px-8 py-3 rounded-full font-bold shadow-lg hover:bg-black transition-colors"
              >
                Jetzt Termin vereinbaren
              </button>
            </div>
          )}
        </div>
      </div>

      <ConciergeTrigger isActive={isConciergeActive} onClick={() => setIsConciergeActive(!isConciergeActive)} />
    </div>
  );
}

export default App;