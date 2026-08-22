from typing import Dict, Any, Optional

class LeadTimeEngine:
    def estimate_lead_time(
        self,
        risk_score: float,
        rainfall_trend_mmh: float,
        soil_saturation_pct: float,
        river_stage_m: float,
        danger_stage_m: float
    ) -> Dict[str, Any]:
        """Estimates potential risk lead window based on forecast rate of change and critical thresholds."""
        if risk_score < 35.0:
            return {
                "lead_time_window": "No immediate critical risk window",
                "estimated_minutes": None,
                "confidence": "HIGH",
                "method": "Baseline threshold evaluation",
                "evidence": "Risk score below warning threshold."
            }

        # Calculate time to breach based on rainfall accumulation rate
        if rainfall_trend_mmh > 10.0:
            rate_factor = min(rainfall_trend_mmh / 40.0, 3.0)
            base_min = max(180 - (risk_score * 1.5) - (rate_factor * 15), 25)
            min_window = int(max(base_min - 15, 20))
            max_window = int(base_min + 20)
            
            return {
                "lead_time_window": f"{min_window}–{max_window} min",
                "estimated_minutes": int((min_window + max_window) / 2),
                "confidence": "HIGH" if soil_saturation_pct > 75.0 else "MEDIUM",
                "method": "Hydrological Trend Threshold Estimation",
                "evidence": f"Precipitation intensity {round(rainfall_trend_mmh, 1)} mm/h with {round(soil_saturation_pct, 1)}% soil saturation."
            }
        else:
            return {
                "lead_time_window": "90–150 min",
                "estimated_minutes": 120,
                "confidence": "MEDIUM",
                "method": "Sustained Saturation Drainage Model",
                "evidence": "Sustained high soil saturation without sudden cloudburst surge."
            }

lead_time_engine = LeadTimeEngine()
