# XAUUSD Algo Trading — Projet Lundaia

## Rôle de ce projet

Développement d'une stratégie de day trading algorithmique sur l'or (XAUUSD) en M15 :
- Pine Script v6 → TradingView (copier-coller uniquement, pas exécuté ici)
- Backtest Python offline sur données longues Dukascopy
- Walk-forward & validation out-of-sample
- Risk management intégré et codé en dur

**Robin** — day trader débutant en algo, intermédiaire en analyse technique. Capital test < 500 €.

---

## Structure

```
strategies/           ← fichiers Pine Script versionnés (v1, v2…)
  CHANGELOG.md        ← journal des changements
backtest_py/
  data/               ← CSV Dukascopy M15 (non commités si > 50 Mo)
  engine.py           ← moteur backtest pandas/vectorbt
  reports/            ← métriques + CSV résultats
docs/
  research.md         ← synthèse edge, sessions, ATR
  journal.md          ← journal décisions trading
```

---

## Règles de versioning

- **Ne jamais écraser** une version qui a passé un backtest.
- Créer `v2_xxx.pine`, `v3_xxx.pine`, etc.
- Documenter chaque changement dans `strategies/CHANGELOG.md`.
- Commiter après chaque jalon validé (« v1 passe walk-forward »).

---

## Seuils d'acceptation

| Métrique          | Acceptable   | Trop beau (overfitting) |
|-------------------|--------------|-------------------------|
| Profit Factor     | 1.2 – 1.6    | > 2.5 sur < 200 trades  |
| Win Rate          | 40–55 %      | > 65 % avec R:R > 1:1   |
| Max Drawdown      | 10–25 %      | < 5 % avec bcp de trades|
| Nb trades         | ≥ 150        | < 30                    |
| Sharpe annualisé  | 0.7 – 1.3    | > 2.0 petit échantillon |

**Walk-forward** : PF out-of-sample ≥ 0.7 × PF in-sample. Sinon → overfitting.
**Robustesse** : edge survit à ±20 % de variation de chaque paramètre.

---

## Sessions (heure Paris)

- **Londres 9h–17h30** : breakouts propres → trader
- **NY 14h30–23h** : haute volatilité → trader
- **Asiatique 1h–9h** : faux breakouts → éviter
- **Kill zones** : 9h–11h et 14h30–16h → plus haute probabilité
- **Vendredi soir** : clôture obligatoire avant fermeture du marché

## Risk (non négociable)

- SL obligatoire sur chaque trade
- 0.5–1 % risque/trade → avec 500 € = 2.5–5 € de risque
- Max 3 trades/jour
- Max perte journalière : -3 % → stop pour la journée
- R:R minimum 1.5:1

---

## Données Dukascopy M15

1. Aller sur [Dukascopy Historical Data](https://www.dukascopy.com/trading-tools/widgets/tools/historical_data_feed/)
2. Instrument : XAU/USD, Timeframe : 15 min, Format : CSV
3. Télécharger 2020–2025 (5 ans recommandé)
4. Placer dans `backtest_py/data/XAUUSD_M15_YYYY.csv`
5. Format attendu : `Date,Open,High,Low,Close,Volume`

---

## Commandes backtest

```bash
# Installer les dépendances
pip install pandas numpy matplotlib vectorbt ta

# Lancer le backtest complet
python backtest_py/engine.py --data backtest_py/data/ --report

# Walk-forward (in-sample 2020-2023, out-of-sample 2024)
python backtest_py/engine.py --data backtest_py/data/ --walk-forward --is-end 2023-12-31
```
