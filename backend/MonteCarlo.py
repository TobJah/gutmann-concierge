import random
import statistics
import math

def run_monte_carlo(invest, monthly, horizon, quota, iterations=1000):
    """
    Führt eine Monte Carlo Simulation durch.
    
    Parameter:
    - invest: Startkapital
    - monthly: Monatliche Sparrate
    - horizon: Jahre
    - quota: Aktienquote (0-100)
    - iterations: Anzahl der durchgeführten Simulationen (Standard: 1000)
    
    Rückgabe:
    - Dictionary mit 3 Listen (Optimistisch, Erwartet, Pessimistisch)
    """

    # --- 1. Markt-Annahmen (Konfigurierbar) ---
    # Aktien (Global Stocks): ~7% Rendite, ~15% Volatilität
    mu_stock = 0.07  
    sigma_stock = 0.15 
    
    # Sicher (Cash/Bonds): ~2% Rendite, ~1% Volatilität
    mu_cash = 0.02
    sigma_cash = 0.01

    # --- 2. Portfolio Parameter berechnen ---
    share_stock = quota / 100.0
    share_cash = 1.0 - share_stock

    # Misch-Rendite (Erwartungswert)
    mu_portfolio = (share_stock * mu_stock) + (share_cash * mu_cash)
    
    # Misch-Volatilität (Vereinfacht: Korrelation=1 angenommen für Worst Case)
    # In einer komplexeren Version würde man Kovarianzmatrizen nutzen.
    # Für einen Prototypen reicht die gewichtete Volatilität als Näherung.
    sigma_portfolio = (share_stock * sigma_stock) + (share_cash * sigma_cash)

    # --- 3. Die Simulation (Der "Motor") ---
    # Wir speichern für jedes Jahr alle simulierten Kontostände
    # Struktur: jahres_ergebnisse[jahr] = [wert_sim1, wert_sim2, ...]
    jahres_ergebnisse = [[] for _ in range(horizon + 1)]
    
    # Startwert für alle ist gleich
    for _ in range(iterations):
        jahres_ergebnisse[0].append(invest)

    # Wir simulieren jeden Pfad einzeln
    for i in range(iterations):
        kapital = invest
        for jahr in range(1, horizon + 1):
            # Zufalls-Rendite für dieses Jahr ziehen (Normalverteilung)
            # Gauss(mu, sigma) liefert z.B. 0.08 oder -0.05
            jahres_rendite = random.gauss(mu_portfolio, sigma_portfolio)
            
            # Kapital verzinsen + Sparrate (12x Monatlich) am Ende des Jahres
            kapital = kapital * (1 + jahres_rendite) + (monthly * 12)
            
            # Ergebnis speichern
            jahres_ergebnisse[jahr].append(kapital)

    # --- 4. Auswertung (Quantile berechnen) ---
    # Wir wollen 3 Linien:
    # Optimistisch = 90. Perzentil (Besser laufen nur 10% der Fälle)
    # Erwartet     = 50. Perzentil (Der Median / Die Mitte)
    # Pessimistisch = 10. Perzentil (Schlechter laufen nur 10% der Fälle)
    
    data_optimistic = []
    data_expected = []
    data_pessimistic = []

    for jahr in range(horizon + 1):
        werte = sorted(jahres_ergebnisse[jahr]) # Sortieren für Quantile
        
        # Indizes berechnen
        idx_pess = int(iterations * 0.10)
        idx_exp  = int(iterations * 0.50)
        idx_opt  = int(iterations * 0.90)
        
        data_pessimistic.append(round(werte[idx_pess]))
        data_expected.append(round(werte[idx_exp]))
        data_optimistic.append(round(werte[idx_opt]))

    return {
        "optimistic": data_optimistic,
        "expected": data_expected,
        "pessimistic": data_pessimistic
    }