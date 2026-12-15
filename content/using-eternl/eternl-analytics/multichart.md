---
description: Multichart in Eternl shows the price charts of up to six Cardano tokens side by side, with candle intervals, indicators, and custom colors.
---

# Multichart

The Multichart tab shows the price charts of several Cardano tokens side by side: two columns on large screens, one column on small screens.

To open it, click **Eternl Analytics** in the Sidebar and select the **Multichart** tab. It is available on Cardano mainnet.

![Eternl Analytics - Multichart Tab](/assets/pictures/eternl_analytics_multichart.jpg)

## Add and Arrange Charts {open}

* **Adding Charts:** Type a ticker into **Search a token to add** and select the token from the list. The search covers the top tokens by market cap, volume, and liquidity. Up to 6 charts can be shown at once.

* **Saved Automatically:** Your charts and their settings are saved in this browser on this device and are still there the next time you open the tab.

* **Chart Color Defaults:** Click the cog icon next to the search bar to set the defaults for all charts: the candle colors (**Up** and **Down**), the line colors for **MA / EMA overlays**, and the **RSI thresholds**. **Reset** restores the original values. A chart uses these defaults until you change its own settings.

## Tile Controls & Customization {open}

Each chart has its own toolbar.

![Eternl Multichart Tile Interface](/assets/pictures/eternl_analytics_multichart_tile.jpg)

* **Candle Interval:** The period each candlestick represents: **1h**, **4h**, **1d**, or **7d**.
* **Technical Indicators:** Choose **None**, **RSI**, **MACD**, **BB** (Bollinger Bands), or **All**. The selected indicators are shown as panels below the price chart.
* **Reset Zoom:** Returns the chart to its default view after you have zoomed or moved it.
* **Tile Settings:** Opens the settings of this chart:
    * **Candle colors:** Set the colors for rising (**Up**) and falling (**Down**) candles.
    * **MA / EMA overlays:** Click **Add overlay** to draw a Moving Average (MA) or Exponential Moving Average (EMA) line on the price chart. You can add up to 3 overlays, each with its own color and a length between 2 and 200. The length counts candles, so it follows the candle interval: 20 means 20 hours at **1h** and 20 days at **1d**.
    * **RSI thresholds:** Adjust the **Oversold** (default: 30) and **Overbought** (default: 70) limits.
* **Remove Chart:** Removes the chart from the grid.
* **Timeframe:** The visible time range: **1D**, **1W**, **1M** (the default), **3M**, **6M**, or **1Y**. Selecting a timeframe also sets a matching candle interval.

Charts show candlesticks with a separate **Volume** panel. Zoom with the mouse wheel or by pinching, and drag to move the chart. Hover over a candle to see its open, high, low, and close prices.
