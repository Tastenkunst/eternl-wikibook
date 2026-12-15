---
description: The Portfolio tab in Eternl shows the value of your selected account over time, its allocation, and price changes for every asset you hold.
---

# Portfolio

The Portfolio tab shows the value of the **selected account** over time, alongside a breakdown of the assets it holds. It always covers one account; switch accounts in the Wallet List to see another one.

To open it, click **Portfolio** in the Sidebar, or open [Eternl Analytics](README.md) and select the **Portfolio** tab. It is available on Cardano mainnet.

![Eternl Analytics - Portfolio Tab](/assets/pictures/eternl_analytics_portfolio.jpg)

## Value and Allocation {open}

* **Portfolio Value:** The account's total value in ADA, with the value in your fiat currency next to it. Below it, the change over the selected period is shown in ADA and percent.

* **Portfolio Chart:** The account's value over time in ADA, with one data point per day. Switch between **7d** and **30d** in the top-right corner. On a newly added wallet, the chart stays empty until the history has loaded.

* **Allocation:** The ring chart next to the value chart shows your largest holdings and groups the rest as **Other**. The center shows the number of assets and your largest holding.

## Asset Table {open}

The table has one row per asset with **Price**, the price change over **24h**, **7d**, **30d**, and **90d**, a **Trend** line, the amount you own (**Owned**), its value in ADA and in your fiat currency, and its share of the account (**% of Portfolio**).

On narrow screens, **90d** and **Trend** are hidden. The **Asset** column stays in place when you scroll sideways. The table updates automatically; there is no refresh button.

* **Sorting:** Click a column header to sort the table. All columns can be sorted except **Trend** and **Swap Token**. By default, the asset with the highest ADA value is listed first.

* **Swap Token:** Use **Swap** in a token's row to open a swap for that token, or **Buy ADA** in the ADA row.

* **Token Details:** Click a token's row to open its [Token Analytics](token-analytics.md) view.

* **Liquidity Positions:** A liquidity pool token you hold is marked with an **LP** badge. Hover over it to see the trading pair and the DEX.

:::info
A token is left out of the Portfolio if its value is below ₳0.5, if you hold exactly 1 of it, or if no price is known for it. These tokens are also not counted in the total value and the percentages. This cannot be changed.
:::
