---
description: The Wallet Profiler in Eternl shows the holdings, liquidity positions, and recent trades of any Cardano wallet from its public on-chain data.
---

# Wallet Profiler

The Wallet Profiler makes the public on-chain data of any Cardano wallet readable. Balances and trades are permanently visible on the blockchain; this tool presents them in a structured way, so you can look at large holders, market makers, or trading patterns without a block explorer.

To open it, click **Eternl Analytics** in the Sidebar and select the **Wallet Profiler** tab. It is available on Cardano mainnet.

![Eternl Analytics - Wallet Profiler Tab](/assets/pictures/eternl_analytics_wallet_profiler.jpg)

## Look Up a Wallet {open}

1. Open the **Wallet Profiler** tab.
2. Enter an address, a stake address, an ADA Handle, a contact name, or an account name in the field **Address, handle, name...**. Alternatively, use **Open Contacts**, **QR Scan**, or **Select Account**.
3. The wallet's overview and holdings are loaded.

Click **My Wallet** to load your currently selected account. Click **Clear** to start a new lookup.

* **Group by stake key:** Switched on by default for addresses that have a stake key. When on, the profile covers the whole wallet behind the address. Switch it off to look at the single address only.

* **Share or Bookmark:** The looked-up address is part of the page's web address, so you can bookmark a profile or share the link.

The Wallet Profiler also opens when you click a trader or a holder in [Token Analytics](token-analytics.md).

## Hotlinks

Hotlinks are shortcuts to wallets you look up often. They are shown as a row of buttons at the top of the Wallet Profiler tab and are saved in this browser on this device.

1. Look up the wallet.
2. Click **Add to hotlinks**.
3. Optionally enter a label, then confirm with **Add to hotlinks**.

To rename a hotlink, click the pencil icon. To remove it, click the **x** on its button or **Remove from hotlinks**.

## Wallet Details

* **Overview:** **Total Value**, **Liquid Value**, and the number of **Tokens** and **NFTs**.

* **ADA Handles:** The wallet's ADA Handles are listed in their own card.

* **Holdings:** The wallet's tokens with **Balance**, **Price**, the price change over **24h**, **7d**, and **30d**, and **Value**. Click a column header to sort; by default, the highest value is listed first. Click a token to open its [Token Analytics](token-analytics.md) view.

* **Liquidity Pools:** The wallet's liquidity positions with DEX, trading pair, and value in ADA.

* **Trade History:** The wallet's recent trades, each marked as Buy or Sell with the amounts and the time, 30 per page. Use the two buttons above the list to switch between a horizontal and a vertical layout.

![Eternl Analytics - Wallet Profiler: Trade History](/assets/pictures/eternl_analytics_wallet_profiler_trades.jpg)
