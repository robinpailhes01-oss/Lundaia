# Research — XAUUSD M15 Algo

## Edge sélectionné : Trend Pullback sur EMA21/50/200

### Pourquoi ce setup sur l'or ?

L'or en M15 présente deux comportements dominants :
1. **Tendance forte** (60–70 % du temps sur les sessions Londres + NY) : une fois que l'or commence à monter ou descendre en intraday, il tend à continuer. Les pullbacks sur l'EMA21 offrent un point d'entrée à meilleur prix dans la tendance.
2. **Range** (30–40 % du temps, session asiatique et périodes post-news) : le même signal devient un biais d'échec → d'où le filtre ADX.

### Pourquoi les EMAs 21 / 50 / 200 ?

Ces trois périodes sont suivies par la majorité des participants institutionnels. L'or réagit bien sur ces niveaux car ils créent des concentrations d'ordres (support/résistance dynamique). Ce ne sont pas des paramètres optimisés, ce sont des standards du marché.

### Pourquoi l'ATR pour les SL/TP ?

Un SL en dollars fixes (ex : 20 $) ignorait la volatilité du moment. En période calme (ATR = 1.5 $), un SL de 20 $ est trop large. En période de news (ATR = 10 $), il est trop serré. L'ATR s'adapte automatiquement aux conditions de marché.

---

## Sessions — Analyse comportementale XAUUSD

| Session          | Comportement                          | Décision          |
|------------------|---------------------------------------|-------------------|
| Asiatique 1–9h   | Range 60–70 % du temps, faux breakouts, spread large | DÉSACTIVÉ          |
| London 9–17h30   | Breakouts propres, trend de la journée initié ici | ACTIVÉ            |
| London/NY 14h30–17h30 | Maximum de liquidité et mouvement | ACTIVÉ (sweet spot) |
| NY 14h30–23h     | Haute volatilité, réaction aux news US | ACTIVÉ            |

**Kill zones** (probabilité de signal valide max) :
- 9h–11h Paris (London open)
- 14h30–16h Paris (NY open)

---

## Corrélation DXY / XAUUSD

La corrélation inverse DXY-Gold est **variable** (de -0.4 à -0.95 selon les périodes). Ne pas utiliser comme filtre dans la v1 — trop instable pour être fiable dans une règle codée. À surveiller comme contexte fondamental.

---

## ATR(14) M15 — Valeurs typiques

| Contexte                    | ATR typique     |
|-----------------------------|-----------------|
| Session calme (asiatique)   | 0.8–1.5 $ /bar  |
| Session Londres normale     | 1.5–3.0 $ /bar  |
| Session NY normale          | 2.0–4.5 $ /bar  |
| News majeures (NFP, FOMC)   | 6–15 $ /bar     |

→ **Implication pour le SL** : SL de 1.5 × ATR = 2.25–6.75 $ en conditions normales. Avec un lot micro (0.01 oz), ça représente 0.02–0.07 € de risque — cohérent pour Robin avec < 500 €.

---

## Catalyseurs fondamentaux à blackouter

| Événement           | Impact         | Blackout           |
|---------------------|----------------|---------------------|
| FOMC / décision Fed | Massif         | ±15 min minimum     |
| NFP (1er vendredi)  | Très fort      | ±15 min             |
| CPI/PCE             | Fort           | ±10 min             |
| ISM, PMI            | Modéré         | ±5 min              |
| Discours Fed (Powell) | Variable     | Surveiller          |

Source calendrier économique : Investing.com ou Forex Factory.

---

## Résultats préliminaires (à remplir après backtest)

| Métrique          | TradingView (période) | Python Dukascopy (2020–2025) | Walk-Forward OOS |
|-------------------|-----------------------|-------------------------------|------------------|
| Profit Factor     | ?                     | ?                             | ?                |
| Win Rate          | ?                     | ?                             | ?                |
| Max Drawdown      | ?                     | ?                             | ?                |
| Nb trades         | ?                     | ?                             | ?                |
| Sharpe            | ?                     | ?                             | ?                |
| Verdict           | À compléter           | À compléter                   | À compléter      |

---

## Prochaines itérations possibles (NE PAS TOUCHER v1 avant validation)

- **v2** : Ajouter filtre VWAP de session (entrée seulement dans le sens du VWAP)
- **v3** : Filtre HTF H1 (tendance H1 confirmée avant d'entrer en M15)
- **v4** : Intégrer blackout automatique des news (complexe, hors scope v1)

Chaque itération doit re-passer le walk-forward complet.
