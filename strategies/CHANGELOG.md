# Changelog — Stratégies XAUUSD M15

## v1 — Trend Pullback EMA (2025-05-28)

**Fichier** : `v1_trend_pullback.pine`

**Concept** : Trend-following pur. L'or est en tendance → on attend un pullback sur l'EMA21, dans le sens de l'EMA50 et de l'EMA200, puis on entre quand le prix rebondit.

**Filtres retenus** :
- Alignement EMA21 > EMA50 > EMA200 (trend up) ou inverse (trend down)
- Pullback : la bougie touche l'EMA21 puis clôture de l'autre côté
- RSI(14) < 70 en long, > 30 en short (évite les extrêmes)
- ADX(14) > 20 (marché en tendance, pas en range)
- Session : Londres (9h–17h30 Paris) + NY (14h30–23h Paris)
- Vendredi 20h UTC → clôture forcée

**Risk** :
- SL = 1.5 × ATR(14)
- TP1 = 1.5 × ATR (clôture 50 % de la position, SL au breakeven)
- TP2 = 3.0 × ATR (reste 50 %)
- Max 3 trades/jour

**Paramètres à ne pas optimiser** : périodes EMA (21/50/200), RSI(14), ATR(14) — ce sont des standards du marché. Seuls sl_atr_mult et tp2_atr_mult sont ajustables.

**Statut** : À backtester sur TradingView + Python Dukascopy 2020–2025.

---

> Convention de nommage : `vN_concept.pine`
> Ne jamais écraser une version qui a passé un backtest.
