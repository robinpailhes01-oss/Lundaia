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

## v1.1 — Trend Pullback EMA — Bug fix (2026-05-29)

**Fichier** : `v1_1_trend_pullback.pine`

**Bug identifié dans v1 (0 trades exécutés)** :
Trois problèmes combinés :
1. `barstate.isconfirmed` inclus dans les variables `long_signal`/`short_signal` utilisées à la
   la fois pour `plotshape` et `strategy.entry`. Sur certaines versions de TradingView/Pine v6,
   cette combinaison cause un comportement où les flèches s'affichent (rendu visuel) mais
   `strategy.entry` n'est jamais déclenché (exécution bloquée). Fix : conditions de signal
   pures sans `barstate.isconfirmed`, `canTrade` séparé.
2. Session calculée manuellement via `hour(time, "UTC")` — peut être décalée selon le feed
   OANDA. Fix : `time(timeframe.period, "...", "Europe/Paris")` gère le DST automatiquement.
3. Filtre ADX > 20 combiné au pullback strict sur 1 barre → intersection quasi vide sur M15 or.

**Ce qui change dans v1.1** :
- `barstate.isconfirmed` retiré des conditions d'entrée
- Filtre ADX supprimé (trop restrictif sur M15 gold)
- Pullback élargi à fenêtre de 3 barres (au lieu d'exactement 1)
- Session via `time(..., "Europe/Paris")` — DST géré automatiquement
- RSI > 50 (long) / < 50 (short) au lieu de RSI < 70 / > 30
- Tendance allégée : `close > ema200 and ema21 > ema50` (sans exiger ema50 > ema200)
- Fermeture vendredi à 22h Paris (via `hour(time, "Europe/Paris")`)
- Position sizing dynamique : 0.5% du capital / distance SL
- Tableau de debug 11 lignes : toutes les conditions visibles en temps réel
- Plotshapes identiques aux conditions `strategy.entry` (garantie cohérence)

**Ce qui ne change pas** :
- SL = 1.5 × ATR | TP1 = 1.5 × ATR (50%) | TP2 = 3.0 × ATR (50%)
- Max 3 trades/jour
- Overnight semaine autorisé (SL + TP toujours en place)
- Clôture obligatoire vendredi soir

**Statut** : À backtester sur TradingView (doit produire des trades). Attente seuils v1.1 :
PF ≥ 1.2, ≥ 150 trades sur 2+ ans, WFR ≥ 0.7.

---

## v1.2 — Trend Pullback — Plus de trades (2026-05-29)

**Fichier** : `v1_2_trend_pullback.pine`

**Problème v1.1** : 14 trades en 6 mois (0.1/jour). Cause : RSI > 50 bloque les vrais
pullbacks (pendant un pullback, le RSI baisse naturellement sous 50) + fenêtre 3 barres
trop courte pour les pullbacks en 2 temps.

**Changements v1.2** :
- RSI supprimé des conditions d'entrée (gardé dans la table de debug en lecture seule)
- Fenêtre de pullback : 3 → 5 barres (input ajustable)
- Max trades/jour : 3 → 5 (input ajustable)
- Risque/trade : 0.5 % → 1 % du capital (Robin accepte plus de risque)
- Fenêtre de pullback en input (`i_pb_window`) pour faciliter les tests futurs

**Ce qui ne change pas** : tendance (EMA21/50/200), SL/TP ATR, session Paris,
fermeture vendredi 22h, overnight autorisé.

**Statut** : À backtester. Attend ≥ 50 trades sur la période disponible
pour évaluation préliminaire, ≥ 150 pour validation complète.

---

## v1.3 — Trend Pullback — Bugfix boucle for (2026-05-29)

**Fichier** : `v1_3_trend_pullback.pine`

**Bug v1.2** : 2 trades, 0 wins, PF=0. Cause : la boucle `for` avec `:=` sur
variable non-`var` dans un bloc `if` imbriqué ne met pas à jour la variable
externe en Pine Script v6. `_pb_long` / `_pb_short` restaient toujours `false`
→ presque 0 signal.

**Correction v1.3** : boucle supprimée, remplacée par OU explicites sur 5 barres
(même approche que v1.1 qui fonctionnait, étendue de 3 à 5 barres).

**Changements actifs vs v1.1** :
- RSI supprimé (idem v1.2)
- Fenêtre pullback : 3 → 5 barres (OU explicite, pas de boucle)
- Max trades/jour : 3 → 5
- Risque/trade : 0.5 % → 1 %

**Statut** : À backtester. Attend ≥ 30 trades sur la période disponible.

---

## v2 — EMA Cross (2026-06-02)

**Fichier** : `v2_ema_cross.pine`

**Concept** : Croisement EMA21/EMA50 dans le sens de l'EMA200.
- LONG  : EMA21 croise au-dessus EMA50 ET close > EMA200
- SHORT : EMA21 croise en dessous EMA50 ET close < EMA200

**Avantage vs v1.x** : `ta.crossover`/`ta.crossunder` = événement 1 barre → pas de boucle, pas de bug Pine v6.

**Risk** : SL=1.5×ATR | TP1=2.0×ATR (50%) | TP2=4.0×ATR (50%) | 3 trades/j | 1% risque

**Statut** : À backtester.

---

> Convention de nommage : `vN_concept.pine`
> Ne jamais écraser une version qui a passé un backtest.
