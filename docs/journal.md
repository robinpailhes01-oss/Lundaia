# Journal de Trading — XAUUSD M15

## Template d'entrée (à copier pour chaque session)

```
### [DATE] — Session [London/NY/Overlap]

**Contexte marché** : [Tendance générale, niveaux importants, news du jour]

**Trade 1**
- Sens : Long / Short
- Entrée : [heure] @ [prix]
- SL : [prix] | TP1 : [prix] | TP2 : [prix]
- ATR au moment de l'entrée : [valeur]
- Raison de l'entrée : [pullback EMA21 en tendance haussière, ADX=X, RSI=X]
- Sortie : [heure] @ [prix] — Raison : [TP1/TP2/SL/vendredi]
- P&L : [+/- X $] = [X R]

**Observations** :
- Le signal coïncidait-il avec le comportement visuel du graphique ?
- Slippage réel vs hypothèse backtest ?
- Écart comportement vs backtest ?
```

---

## Log des sessions

*(À remplir dès le démarrage du paper trading)*

---

## Métriques cumulées (paper trading)

| Métrique          | Valeur courante | Seuil cible |
|-------------------|-----------------|-------------|
| Total trades      | 0               | ≥ 50 (paper)|
| Win Rate          | —               | 40–55 %     |
| Profit Factor     | —               | ≥ 1.2       |
| Max DD            | —               | < 25 %      |
| Écart backtest    | —               | < 20 %      |

---

## Décisions importantes

### 2025-05-28 — Lancement du projet

- Stratégie v1 créée : Trend Pullback EMA21/50/200 + ADX + RSI + Sessions
- Prochaine étape : Télécharger données Dukascopy XAUUSD M15 2020–2025
- Puis : lancer `python backtest_py/engine.py --walk-forward`
- Attente seuil : PF ≥ 1.2, ≥ 150 trades, WFR ≥ 0.7

---

## Règles de discipline (rappel)

1. Ne jamais ouvrir un trade sans que le signal soit confirmé par la stratégie
2. Jamais de position le weekend — clôturer le vendredi soir
3. Après 2 pertes consécutives : pause 1 heure minimum
4. Max 3 trades/jour — si la journée est mauvaise, s'arrêter à -3 %
5. Ne pas modifier les SL/TP après l'entrée (sauf montée au breakeven sur TP1)
6. Pas de revenge trading
