from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
# Wir importieren unsere neue Simulation
from MonteCarlo import run_monte_carlo

app = FastAPI()

# Frontend erlauben
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class SimulationRequest(BaseModel):
    invest: float
    monthly: float
    horizon: int
    quota: int

class HistoryRequest(BaseModel):
    invest: float
    monthly: float
    quota: int

# --- ENDPOINT 1: Zukunft (Jetzt mit echter Monte Carlo Power!) ---
@app.post("/api/simulate/future")
def simulate_future(req: SimulationRequest):
    # Hier rufen wir die Monte Carlo Simulation auf
    # Wir rechnen 1000 Szenarien durch
    result = run_monte_carlo(
        invest=req.invest,
        monthly=req.monthly,
        horizon=req.horizon,
        quota=req.quota,
        iterations=1000
    )

    # Rückgabe an das Frontend im passenden Format
    return [
        {
            "name": "Optimistisch (Top 10%)", 
            "data": result["optimistic"], 
            "color": "#10b981", 
            "dashStyle": "ShortDot", 
            "opacity": 0.7
        },
        {
            "name": "Erwartet (Median)", 
            "data": result["expected"], 
            "color": "#1e3a8a", 
            "lineWidth": 4, 
            "zIndex": 10
        },
        {
            "name": "Pessimistisch (Bottom 10%)", 
            "data": result["pessimistic"], 
            "color": "#ef4444", 
            "dashStyle": "ShortDot", 
            "opacity": 0.7
        }
    ]

# --- ENDPOINT 2: Historie (Bleibt gleich wie vorher) ---
@app.post("/api/simulate/history")
def simulate_history(req: HistoryRequest):
    returns = [0.14, 0.09, 0.20, 0.09, -0.40, 0.30, 0.11, -0.05, 0.15, 0.26, 
               0.04, -0.01, 0.07, 0.22, -0.08, 0.27, 0.15, 0.21, -0.18, 0.23, 0.10]
    
    start_year = 2004
    years = [start_year + i for i in range(len(returns) + 1)]
    
    ratio = req.quota / 100.0
    cash_return = 0.015

    current_capital = req.invest
    data_points = [round(current_capital)]

    for r in returns:
        portfolio_return = (r * ratio) + (cash_return * (1 - ratio))
        current_capital = current_capital * (1 + portfolio_return) + (req.monthly * 12)
        data_points.append(round(current_capital))

    return {
        "categories": years,
        "series": [
            {
                "name": "Ihr Portfolio (Historisch)",
                "data": data_points,
                "color": "#1e3a8a",
                "lineWidth": 3,
                "id": "historySeries"
            },
            {
                "type": "flags",
                "data": [
                    {"x": 4, "title": "2008", "text": "Finanzkrise: -40% im Markt.", "title": "📉"},
                    {"x": 16, "title": "2020", "text": "COVID-19 Crash.", "title": "🦠"}
                ],
                "onSeries": "historySeries",
                "shape": "circlepin",
                "color": "#ca8a04",
                "fillColor": "#ca8a04",
                "style": {"color": "white"}
            }
        ]
    }