"""
XAUUSD M15 — Backtest Engine v1
Reproduit fidèlement la logique de v1_trend_pullback.pine en Python.

Données attendues : CSV Dukascopy format
  Date,Open,High,Low,Close,Volume
  ex: 2024-01-02 00:00:00,2062.45,2064.10,2061.80,2063.20,1250

Usage :
  python engine.py                         # backtest complet sur data/
  python engine.py --walk-forward          # in-sample 2020-2023 / out-of-sample 2024
  python engine.py --report                # + sauvegarde rapport dans reports/
  python engine.py --year 2024             # backtest sur une seule année
"""

import argparse
import sys
from pathlib import Path
import pandas as pd
import numpy as np
import warnings

warnings.filterwarnings("ignore")

# ── Répertoires ──────────────────────────────────────────────────────────────
BASE_DIR    = Path(__file__).parent
DATA_DIR    = BASE_DIR / "data"
REPORTS_DIR = BASE_DIR / "reports"
REPORTS_DIR.mkdir(exist_ok=True)

# ── Paramètres par défaut (miroir des inputs Pine Script) ───────────────────
PARAMS = {
    "ema_fast":      21,
    "ema_slow":      50,
    "ema_trend":     200,
    "rsi_len":       14,
    "rsi_ob":        70,
    "rsi_os":        30,
    "adx_len":       14,
    "adx_min":       20.0,
    "atr_len":       14,
    "sl_mult":       1.5,
    "tp1_mult":      1.5,
    "tp2_mult":      3.0,
    "max_trades_day":3,
    # Commissions : 0.07$ aller-retour par contrat (cohérent avec Pine)
    "commission":    0.07,
    # Slippage : 0.03$/oz (3 ticks à 0.01$)
    "slippage":      0.03,
    # Sessions UTC décimal (identiques au Pine Script)
    "london_start":  7.0,
    "london_end":    16.0,
    "ny_start":      12.0,
    "ny_end":        22.0,
}


# ════════════════════════════════════════════════════════════════════════════
#  CHARGEMENT DES DONNÉES
# ════════════════════════════════════════════════════════════════════════════

def load_data(data_dir: Path) -> pd.DataFrame:
    """
    Charge tous les CSV de data_dir et les concatène.
    Format attendu (Dukascopy) :
      - Colonne Date (ou Timestamp) en première position
      - Colonnes OHLCV
    """
    files = sorted(data_dir.glob("*.csv"))
    if not files:
        print(f"[ERREUR] Aucun CSV trouvé dans {data_dir}")
        print("  → Télécharge les données sur : https://www.dukascopy.com/trading-tools/")
        print("    Instrument : XAU/USD | Timeframe : 15 min | Format : CSV")
        sys.exit(1)

    dfs = []
    for f in files:
        try:
            df = pd.read_csv(f, parse_dates=[0], index_col=0)
            dfs.append(df)
        except Exception as e:
            print(f"  [WARN] Impossible de lire {f.name} : {e}")

    data = pd.concat(dfs).sort_index()
    data.columns = [c.strip().capitalize() for c in data.columns]

    # Standardiser les noms de colonnes
    col_map = {}
    for c in data.columns:
        c_lower = c.lower()
        if "open"  in c_lower: col_map[c] = "Open"
        elif "high"  in c_lower: col_map[c] = "High"
        elif "low"   in c_lower: col_map[c] = "Low"
        elif "close" in c_lower: col_map[c] = "Close"
        elif "vol"   in c_lower: col_map[c] = "Volume"
    data.rename(columns=col_map, inplace=True)

    required = {"Open", "High", "Low", "Close"}
    missing  = required - set(data.columns)
    if missing:
        print(f"[ERREUR] Colonnes manquantes : {missing}")
        sys.exit(1)

    data.index = pd.to_datetime(data.index, utc=True)
    data = data[~data.index.duplicated(keep="first")]
    print(f"  Données chargées : {len(data):,} barres | "
          f"{data.index[0].date()} → {data.index[-1].date()}")
    return data


# ════════════════════════════════════════════════════════════════════════════
#  CALCUL DES INDICATEURS
# ════════════════════════════════════════════════════════════════════════════

def compute_indicators(df: pd.DataFrame, p: dict) -> pd.DataFrame:
    """Ajoute les colonnes EMA, RSI, ATR, ADX au DataFrame."""
    c = df["Close"]
    h = df["High"]
    l = df["Low"]

    # EMAs
    df["ema_fast"]  = c.ewm(span=p["ema_fast"],  adjust=False).mean()
    df["ema_slow"]  = c.ewm(span=p["ema_slow"],  adjust=False).mean()
    df["ema_trend"] = c.ewm(span=p["ema_trend"], adjust=False).mean()

    # RSI
    delta     = c.diff()
    gain      = delta.clip(lower=0)
    loss      = (-delta).clip(lower=0)
    avg_gain  = gain.ewm(com=p["rsi_len"] - 1, adjust=False).mean()
    avg_loss  = loss.ewm(com=p["rsi_len"] - 1, adjust=False).mean()
    rs        = avg_gain / avg_loss.replace(0, np.nan)
    df["rsi"] = 100 - (100 / (1 + rs))

    # ATR (True Range moyen exponentiel — cohérent avec ta.atr de Pine)
    tr = pd.concat([
        h - l,
        (h - c.shift(1)).abs(),
        (l - c.shift(1)).abs()
    ], axis=1).max(axis=1)
    df["atr"] = tr.ewm(com=p["atr_len"] - 1, adjust=False).mean()

    # ADX — calcul +DI / -DI / ADX (méthode Wilder, identique à Pine ta.dmi)
    up_move   = h.diff()
    down_move = (-l.diff())

    plus_dm  = np.where((up_move > down_move) & (up_move > 0), up_move, 0.0)
    minus_dm = np.where((down_move > up_move) & (down_move > 0), down_move, 0.0)

    plus_dm_s  = pd.Series(plus_dm,  index=df.index).ewm(com=p["adx_len"] - 1, adjust=False).mean()
    minus_dm_s = pd.Series(minus_dm, index=df.index).ewm(com=p["adx_len"] - 1, adjust=False).mean()

    atr_adx = tr.ewm(com=p["adx_len"] - 1, adjust=False).mean()

    df["di_plus"]  = 100 * plus_dm_s  / atr_adx.replace(0, np.nan)
    df["di_minus"] = 100 * minus_dm_s / atr_adx.replace(0, np.nan)

    dx = (100 * (df["di_plus"] - df["di_minus"]).abs()
          / (df["di_plus"] + df["di_minus"]).replace(0, np.nan))
    df["adx"] = dx.ewm(com=p["adx_len"] - 1, adjust=False).mean()

    return df


# ════════════════════════════════════════════════════════════════════════════
#  FILTRES DE SESSION
# ════════════════════════════════════════════════════════════════════════════

def session_filter(df: pd.DataFrame, p: dict) -> pd.Series:
    """
    Retourne une Series booléenne True = barre dans une session tradable.
    Reproduit exactement la logique UTC du Pine Script.
    """
    t_utc = df.index.hour + df.index.minute / 60.0  # heure décimale UTC

    in_london = (t_utc >= p["london_start"]) & (t_utc < p["london_end"])
    in_ny     = (t_utc >= p["ny_start"])     & (t_utc < p["ny_end"])

    # Vendredi >= 20h UTC : interdiction de nouvelles entrées
    is_fri_close = (df.index.dayofweek == 4) & (t_utc >= 20.0)

    return (in_london | in_ny) & ~is_fri_close


# ════════════════════════════════════════════════════════════════════════════
#  MOTEUR DE BACKTEST (simulation barre par barre)
# ════════════════════════════════════════════════════════════════════════════

def run_backtest(df: pd.DataFrame, p: dict) -> tuple[pd.DataFrame, list]:
    """
    Simule la stratégie barre par barre.
    Retourne (df avec signaux, liste des trades).

    Chaque trade dict :
      entry_time, exit_time, direction, entry_price, sl, tp1, tp2,
      exit_price, exit_reason, pnl_raw, pnl_net
    """
    df = compute_indicators(df.copy(), p)
    df["in_session"] = session_filter(df, p)

    trades   = []
    position = None   # dict {dir, entry, sl, tp1, tp2, entry_time, qty}
    trades_today = 0
    last_day     = -1

    # Calcul des signaux sur barres fermées (shift(1) = barre précédente)
    # Pine : barstate.isconfirmed → on utilise les valeurs de la barre fermée,
    # et on fill à l'ouverture de la barre SUIVANTE (process_orders_on_close=false)

    n = len(df)

    for i in range(max(p["ema_trend"], 50), n - 1):
        bar = df.iloc[i]

        # Remise à zéro du compteur journalier
        bar_day = df.index[i].day
        if bar_day != last_day:
            trades_today = 0
            last_day     = bar_day

        # ── Gestion position ouverte ──────────────────────────────────────
        if position is not None:
            next_bar = df.iloc[i + 1]   # barre sur laquelle le fill se produit
            nH, nL   = next_bar["High"], next_bar["Low"]
            nO       = next_bar["Open"]

            # Fermeture vendredi soir (clôture au close de la barre suivante)
            is_fri = (df.index[i].dayofweek == 4)
            t_utc  = df.index[i].hour + df.index[i].minute / 60.0
            if is_fri and t_utc >= 20.0:
                exit_p = nO  # fill à l'open (marché order)
                _close_position(position, df.index[i + 1], exit_p, "Weekend", trades, p)
                position = None
                continue

            if position["dir"] == "long":
                # SL touché ?
                if nL <= position["sl"]:
                    exit_p = min(nO, position["sl"])  # worst case fill
                    _close_position(position, df.index[i + 1], exit_p, "SL", trades, p)
                    position = None
                # TP1 touché (première moitié) — simplifié : on traite TP1 puis TP2
                elif nH >= position["tp2"]:
                    exit_p = position["tp2"]
                    _close_position(position, df.index[i + 1], exit_p, "TP2", trades, p)
                    position = None
                elif nH >= position["tp1"] and not position.get("tp1_hit"):
                    position["tp1_hit"] = True  # marque TP1 comme atteint

            else:  # short
                if nH >= position["sl"]:
                    exit_p = max(nO, position["sl"])
                    _close_position(position, df.index[i + 1], exit_p, "SL", trades, p)
                    position = None
                elif nL <= position["tp2"]:
                    exit_p = position["tp2"]
                    _close_position(position, df.index[i + 1], exit_p, "TP2", trades, p)
                    position = None
                elif nL <= position["tp1"] and not position.get("tp1_hit"):
                    position["tp1_hit"] = True

        # ── Recherche de nouveaux signaux ─────────────────────────────────
        if position is not None:
            continue
        if not bar["in_session"]:
            continue
        if trades_today >= p["max_trades_day"]:
            continue

        # Conditions de tendance
        trend_up   = bar["ema_fast"] > bar["ema_slow"] > bar["ema_trend"]
        trend_down = bar["ema_fast"] < bar["ema_slow"] < bar["ema_trend"]

        # Pullback sur EMA21 (barre confirmée = barre i)
        pullback_long  = trend_up   and bar["Low"]  <= bar["ema_fast"] and bar["Close"] > bar["ema_fast"]
        pullback_short = trend_down and bar["High"] >= bar["ema_fast"] and bar["Close"] < bar["ema_fast"]

        rsi_ok_long  = bar["rsi"] < p["rsi_ob"]
        rsi_ok_short = bar["rsi"] > p["rsi_os"]
        adx_ok       = bar["adx"] > p["adx_min"]

        long_sig  = pullback_long  and rsi_ok_long  and adx_ok
        short_sig = pullback_short and rsi_ok_short and adx_ok

        if long_sig or short_sig:
            # Fill à l'open de la barre suivante + slippage
            fill_price = df.iloc[i + 1]["Open"]
            atr_val    = bar["atr"]

            if long_sig:
                fill_price += p["slippage"]
                position = {
                    "dir":        "long",
                    "entry":      fill_price,
                    "sl":         fill_price - p["sl_mult"]  * atr_val,
                    "tp1":        fill_price + p["tp1_mult"] * atr_val,
                    "tp2":        fill_price + p["tp2_mult"] * atr_val,
                    "entry_time": df.index[i + 1],
                    "tp1_hit":    False,
                }
            else:
                fill_price -= p["slippage"]
                position = {
                    "dir":        "short",
                    "entry":      fill_price,
                    "sl":         fill_price + p["sl_mult"]  * atr_val,
                    "tp1":        fill_price - p["tp1_mult"] * atr_val,
                    "tp2":        fill_price - p["tp2_mult"] * atr_val,
                    "entry_time": df.index[i + 1],
                    "tp1_hit":    False,
                }
            trades_today += 1

    # Fermer position en cours si reste ouverte à la fin des données
    if position is not None:
        last_close = df.iloc[-1]["Close"]
        _close_position(position, df.index[-1], last_close, "EndOfData", trades, p)

    return df, trades


def _close_position(pos: dict, exit_time, exit_price: float,
                    reason: str, trades: list, p: dict) -> None:
    """Calcule le P&L et ajoute le trade à la liste."""
    if pos["dir"] == "long":
        pnl_raw = exit_price - pos["entry"]
    else:
        pnl_raw = pos["entry"] - exit_price

    pnl_net = pnl_raw - p["commission"] - p["slippage"]

    # R multiple = combien de fois le risque initial
    risk    = abs(pos["entry"] - pos["sl"])
    r_mult  = (pnl_net / risk) if risk > 0 else 0.0

    trades.append({
        "entry_time":  pos["entry_time"],
        "exit_time":   exit_time,
        "direction":   pos["dir"],
        "entry_price": pos["entry"],
        "sl":          pos["sl"],
        "tp1":         pos["tp1"],
        "tp2":         pos["tp2"],
        "exit_price":  exit_price,
        "exit_reason": reason,
        "pnl_raw":     round(pnl_raw, 4),
        "pnl_net":     round(pnl_net, 4),
        "r_mult":      round(r_mult,  3),
        "win":         pnl_net > 0,
    })


# ════════════════════════════════════════════════════════════════════════════
#  CALCUL DES MÉTRIQUES
# ════════════════════════════════════════════════════════════════════════════

def compute_metrics(trades: list, initial_capital: float = 500.0) -> dict:
    """Calcule les métriques de performance selon les seuils du projet."""
    if not trades:
        return {"error": "Aucun trade"}

    df_t = pd.DataFrame(trades)

    n_trades   = len(df_t)
    n_wins     = df_t["win"].sum()
    n_losses   = n_trades - n_wins
    win_rate   = n_wins / n_trades if n_trades > 0 else 0

    gross_profit = df_t.loc[df_t["win"],  "pnl_net"].sum()
    gross_loss   = df_t.loc[~df_t["win"], "pnl_net"].abs().sum()
    profit_factor = gross_profit / gross_loss if gross_loss > 0 else np.inf

    net_pnl      = df_t["pnl_net"].sum()
    avg_win      = df_t.loc[df_t["win"],  "pnl_net"].mean() if n_wins > 0 else 0
    avg_loss     = df_t.loc[~df_t["win"], "pnl_net"].mean() if n_losses > 0 else 0
    rr_ratio     = abs(avg_win / avg_loss) if avg_loss != 0 else np.inf
    expectancy   = df_t["r_mult"].mean()

    # Courbe d'équité (cumulative sur le capital)
    equity = initial_capital + df_t["pnl_net"].cumsum()
    max_equity = equity.expanding().max()
    drawdown   = equity - max_equity
    max_dd     = drawdown.min()
    max_dd_pct = (max_dd / max_equity.loc[drawdown.idxmin()]) * 100

    # Sharpe annualisé (approx M15 : 96 barres/jour × 252 jours)
    # On utilise les P&L par trade (pas idéal, mais cohérent avec les données)
    pnl_std = df_t["pnl_net"].std()
    periods_per_year = 252 * 96  # barres M15 par an
    if pnl_std > 0:
        # Sharpe simplifié sur les trades (annualisé)
        sharpe = (df_t["pnl_net"].mean() / pnl_std) * np.sqrt(n_trades)
    else:
        sharpe = 0.0

    # Durée de la période testée
    period_days = (df_t["exit_time"].max() - df_t["entry_time"].min()).days

    return {
        "n_trades":       n_trades,
        "n_wins":         int(n_wins),
        "n_losses":       int(n_losses),
        "win_rate":       round(win_rate * 100, 1),
        "profit_factor":  round(profit_factor, 3),
        "net_pnl":        round(net_pnl, 2),
        "gross_profit":   round(gross_profit, 2),
        "gross_loss":     round(gross_loss, 2),
        "avg_win":        round(avg_win, 4),
        "avg_loss":       round(avg_loss, 4),
        "rr_ratio":       round(rr_ratio, 2),
        "expectancy_r":   round(expectancy, 3),
        "max_drawdown":   round(max_dd, 2),
        "max_drawdown_pct": round(max_dd_pct, 1),
        "sharpe":         round(sharpe, 2),
        "period_days":    period_days,
        "final_capital":  round(initial_capital + net_pnl, 2),
    }


# ════════════════════════════════════════════════════════════════════════════
#  RAPPORT D'ÉVALUATION
# ════════════════════════════════════════════════════════════════════════════

# Seuils tirés du CLAUDE.md
THRESHOLDS = {
    "profit_factor":   (1.2, 1.6,  2.5),   # (min acceptable, bon, trop beau)
    "win_rate":        (40,  55,   65),
    "max_drawdown_pct":(-25, -10,  -5),     # négatif = drawdown
    "n_trades":        (150, 250,  30),
    "sharpe":          (0.7, 1.3,  2.0),
    "expectancy_r":    (0.05,0.25, 0.5),
}


def print_report(metrics: dict, label: str = "Backtest complet") -> None:
    """Affiche un rapport lisible avec évaluation contre les seuils."""
    print(f"\n{'═' * 60}")
    print(f"  {label}")
    print(f"{'═' * 60}")

    if "error" in metrics:
        print(f"  [ERREUR] {metrics['error']}")
        return

    def flag(key, value):
        """Retourne un emoji selon si la valeur est acceptable."""
        if key not in THRESHOLDS:
            return ""
        lo, ok, warn = THRESHOLDS[key]
        if key == "max_drawdown_pct":
            if value < warn:   return " ✅"
            if value < lo:     return " ⚠️"
            return " 🚨"
        elif key == "n_trades":
            if value >= ok:    return " ✅"
            if value >= lo:    return " ⚠️  (limite stat)"
            return " 🚨 NON SIGNIFICATIF"
        else:
            if lo <= value <= ok: return " ✅"
            if value > warn:      return " 🚨 trop beau (overfitting?)"
            if value < lo:        return " ❌ sous le seuil"
            return " ⚠️"

    print(f"\n  Période           : {metrics['period_days']} jours")
    print(f"  Capital initial   : 500.00 $")
    print(f"  Capital final     : {metrics['final_capital']} $")
    print(f"  P&L net           : {metrics['net_pnl']:+.2f} $")
    print()
    print(f"  Nombre de trades  : {metrics['n_trades']}"
          + flag("n_trades", metrics["n_trades"]))
    print(f"  Win Rate          : {metrics['win_rate']} %"
          + flag("win_rate", metrics["win_rate"]))
    print(f"  Profit Factor     : {metrics['profit_factor']}"
          + flag("profit_factor", metrics["profit_factor"]))
    print(f"  R:R moyen         : {metrics['rr_ratio']}")
    print(f"  Expectancy / trade: {metrics['expectancy_r']} R"
          + flag("expectancy_r", metrics["expectancy_r"]))
    print(f"  Max Drawdown      : {metrics['max_drawdown_pct']} %"
          + flag("max_drawdown_pct", metrics["max_drawdown_pct"]))
    print(f"  Sharpe            : {metrics['sharpe']}"
          + flag("sharpe", metrics["sharpe"]))
    print()
    print(f"  Gains bruts       : {metrics['gross_profit']:.2f} $")
    print(f"  Pertes brutes     : {metrics['gross_loss']:.2f} $")
    print(f"  Gain moyen/trade  : {metrics['avg_win']:.4f} $")
    print(f"  Perte moy/trade   : {metrics['avg_loss']:.4f} $")
    print(f"{'─' * 60}")

    # Verdict
    pf  = metrics["profit_factor"]
    wr  = metrics["win_rate"]
    n   = metrics["n_trades"]
    dd  = metrics["max_drawdown_pct"]

    if n < 30:
        print("  VERDICT : 🚨 Echantillon trop petit — non significatif")
    elif pf >= 2.5 and n < 200:
        print("  VERDICT : ⚠️  PF trop élevé sur petit échantillon → overfitting probable")
    elif pf >= 1.2 and wr >= 40 and dd > -25:
        print("  VERDICT : ✅ Métriques dans les seuils — à valider en walk-forward")
    elif pf < 1.0:
        print("  VERDICT : ❌ Stratégie perdante — ne pas trader")
    else:
        print("  VERDICT : ⚠️  Métriques limites — analyse complémentaire nécessaire")
    print()


# ════════════════════════════════════════════════════════════════════════════
#  WALK-FORWARD
# ════════════════════════════════════════════════════════════════════════════

def walk_forward(df: pd.DataFrame, is_end: str = "2023-12-31") -> None:
    """
    Divise les données en in-sample (IS) et out-of-sample (OOS).
    IS  → optimisation (non faite ici, on fixe les paramètres)
    OOS → validation sur données intactes
    Règle : PF_OOS >= 0.7 × PF_IS sinon overfitting.
    """
    split_date = pd.Timestamp(is_end, tz="UTC")

    df_is  = df[df.index <= split_date]
    df_oos = df[df.index >  split_date]

    if len(df_is) < 1000 or len(df_oos) < 500:
        print("[WARN] Données insuffisantes pour walk-forward fiable.")

    print(f"\n  Split  : IS ≤ {is_end} | OOS > {is_end}")
    print(f"  IS     : {len(df_is):,} barres | "
          f"OOS : {len(df_oos):,} barres")

    _, trades_is  = run_backtest(df_is.copy(),  PARAMS)
    _, trades_oos = run_backtest(df_oos.copy(), PARAMS)

    m_is  = compute_metrics(trades_is)
    m_oos = compute_metrics(trades_oos)

    print_report(m_is,  "In-Sample (IS)")
    print_report(m_oos, "Out-of-Sample (OOS)")

    if "error" not in m_is and "error" not in m_oos:
        pf_is  = m_is["profit_factor"]
        pf_oos = m_oos["profit_factor"]
        ratio  = pf_oos / pf_is if pf_is > 0 else 0
        print(f"  Walk-Forward Ratio : PF_OOS / PF_IS = {pf_oos:.2f} / {pf_is:.2f} = {ratio:.2f}")
        if ratio >= 0.7:
            print("  → ✅ WFR >= 0.7 : robuste")
        else:
            print("  → 🚨 WFR < 0.7 : OVERFITTING probable — ne pas trader")


# ════════════════════════════════════════════════════════════════════════════
#  POINT D'ENTRÉE
# ════════════════════════════════════════════════════════════════════════════

def main():
    parser = argparse.ArgumentParser(
        description="Backtest XAUUSD M15 — Trend Pullback v1"
    )
    parser.add_argument("--data",         default=str(DATA_DIR),
                        help="Dossier contenant les CSV Dukascopy")
    parser.add_argument("--walk-forward", action="store_true",
                        help="Activer le walk-forward IS/OOS")
    parser.add_argument("--is-end",       default="2023-12-31",
                        help="Date de fin in-sample (YYYY-MM-DD)")
    parser.add_argument("--year",         type=int, default=None,
                        help="Backtest sur une seule année")
    parser.add_argument("--report",       action="store_true",
                        help="Sauvegarder le rapport CSV dans reports/")
    args = parser.parse_args()

    print("\n" + "═" * 60)
    print("  XAUUSD M15 — Backtest Engine v1")
    print("  Stratégie : Trend Pullback EMA21/50/200")
    print("═" * 60)

    data_path = Path(args.data)
    print(f"\nChargement des données depuis : {data_path}")
    df = load_data(data_path)

    if args.year:
        df = df[df.index.year == args.year]
        print(f"  Filtré sur l'année {args.year} : {len(df):,} barres")

    if args.walk_forward:
        walk_forward(df, is_end=args.is_end)
    else:
        print("\nLancement du backtest complet...")
        _, trades = run_backtest(df, PARAMS)
        metrics   = compute_metrics(trades)
        print_report(metrics, "Backtest complet")

        if args.report and trades:
            df_trades = pd.DataFrame(trades)
            out_path  = REPORTS_DIR / "v1_backtest_trades.csv"
            df_trades.to_csv(out_path, index=False)
            print(f"  Rapport sauvegardé : {out_path}")

    print("\n" + "═" * 60 + "\n")


if __name__ == "__main__":
    main()
