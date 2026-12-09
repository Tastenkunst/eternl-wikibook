---
disableH2Collapse: true
---

# Transaction Errors
If you encounter an error while building, signing or submitting a transaction, please check the following common causes:


## Error Creating a Transaction

### Governance & DRep Issues
* **Problem:** A reward withdrawal fails, or rewards are not withdrawn automatically.
* **Solution:** In Eternl, withdrawing rewards requires a governance delegation to an active DRep or one of the built-in options, **Always Abstain** or **Always No Confidence**. With Auto Withdrawal enabled, Eternl may prepare an additional prerequisite transaction with **Always Abstain** selected. You can choose another governance delegation before signing. Review the prepared transactions and their fees. See [Governance Requirement for Reward Withdrawals](/using-eternl/staking/staking-in-eternl.md#important-governance-requirement-for-reward-withdrawals).

### Insufficient Funds / Min-ADA
* **Problem:** "Insufficient funds" or "Output too small" errors.
* **Solution:** When sending native assets, a minimum amount of ADA (Min-ADA) must be sent with them. Make sure you have enough **available ADA** to cover this amount and the transaction fee.

### Smart Contract & Collateral
* **Problem:** Interactions with DApps fail.
* **Solution:** If the transaction requires collateral and no suitable UTxO is available, check **Collateral** in Account Settings. Eternl can select a suitable UTxO automatically; if needed, **Set Collateral** creates a 5 ADA UTxO for this account.


## Error Signing a Transaction

### Hardware Wallet Issues
* **Transaction hash mismatch:** Check whether your hardware wallet's firmware needs an update. If your device uses a separate Cardano app, check whether that app needs an update as well. If you use a Trezor passphrase wallet, also check that the correct passphrase wallet is open in Trezor Suite. See [Trezor Passphrase Wallets](/using-eternl/trezor-passphrase-wallets.md) for more information.
* **Wrong Device:** If you use multiple hardware wallets, ensure you have connected and unlocked the specific device that belongs to the account you are currently using in Eternl.


## Error Submitting a Transaction

### Custom Submit Endpoint
* **Problem:** The transaction cannot be sent, or you receive a network-related error message immediately after signing.
* **Cause:** You have enabled a "Custom Submit Endpoint" in your settings, and this server is currently offline, unreachable, or not functioning correctly.
* **Solution:**
    * Go to **Settings > App Settings > Custom Submit Endpoint** and check if a custom submit endpoint is active.
    * Try disabling the custom endpoint to use Eternl's default submission service.
    * If you must use a custom endpoint, verify that the URL is correct and the service is online.

### Internet Connection & Firewall
* **Problem:** General timeout or "failed to fetch" errors.
* **Solution:**
    * Ensure your internet connection is stable.
    * If you are using a VPN or a restrictive corporate firewall, it might block the connection to the Cardano nodes. Try switching your connection to see if the issue persists.

### Network Congestion
* **Problem:** The transaction is rejected with a "Mempool full" or similar message.
* **Cause:** Occasionally, the Cardano network experiences extremely high traffic (e.g., during major NFT drops or DEX launches).
* **Solution:** This is a temporary network state. Usually, waiting a few minutes and trying again solves the issue.
