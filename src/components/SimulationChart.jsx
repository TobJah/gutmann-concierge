import React from 'react';
// WICHTIG: Wir importieren Highstock. Das enthält bereits alle "Extras" wie Flags.
import Highcharts from 'highcharts/highstock';
import HighchartsReact from 'highcharts-react-official';

const SimulationChart = ({ dataSeries, title, xAxisCategories }) => {
  const options = {
    chart: {
      height: 500,
      backgroundColor: 'transparent',
      style: { fontFamily: 'Arial, sans-serif' }
    },
    title: { 
      text: title, 
      style: { fontSize: '16px', color: '#666' } 
    },
    // Dynamische X-Achse: Entweder Jahre (2004...) oder einfache Zahlen (1, 2...)
    xAxis: {
      categories: xAxisCategories || undefined,
      type: xAxisCategories ? 'category' : 'linear',
      title: { text: null },
      gridLineWidth: 0,
      lineColor: '#e5e7eb',
      labels: { style: { color: '#9ca3af' } }
    },
    yAxis: {
      title: { text: 'Vermögen' },
      gridLineColor: '#f3f4f6',
      labels: { format: '{value} €', style: { color: '#9ca3af' } }
    },
    tooltip: {
      shared: true,
      valueSuffix: ' €',
      borderRadius: 8,
      shadow: true,
      borderColor: '#e5e7eb',
      headerFormat: xAxisCategories 
            ? '<span style="font-size: 10px">{point.key}</span><br/>' 
            : '<span style="font-size: 10px">Nach {point.key} Jahren</span><br/>'
    },
    legend: { enabled: true, verticalAlign: 'top' },
    credits: { enabled: false },
    plotOptions: {
      series: {
        lineWidth: 3,
        marker: { enabled: false }, // Normale Linie ohne Punkte
        animation: { duration: 1000 }
      },
      // Hier konfigurieren wir die "Bubbles" (Flags)
      flags: {
        accessibility: { exposeAsGroupOnly: true },
        style: { fontSize: '12px', fontWeight: 'bold', color: 'white' },
        color: '#ca8a04', // Gutmann Gold
        fillColor: '#ca8a04',
        states: { hover: { fillColor: '#1e3a8a' } } // Wird blau beim Drüberfahren
      }
    },
    series: dataSeries 
  };

  return (
    <div className="p-6 bg-white rounded-xl shadow-xl border border-gray-100 relative">
      <HighchartsReact highcharts={Highcharts} options={options} />
    </div>
  );
};

export default SimulationChart;