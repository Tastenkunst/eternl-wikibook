# Account Settings

## Overview {open}

These settings apply specifically to your **currently active account**. Any changes made here affect only the selected account and will not impact other accounts or wallets.

![Account Settings](/assets/pictures/settings_account_settings_overview_v2-3-0-3.jpg)


## Account Name / Handle

Set or update the name of your currently active account or pick/unpick an ADA Handle.


## Export Account Key

Export the public key of your currently active account. 

:::info
Importing a public key lets you see the account history in read-only mode, without being able to sign.
:::

[//]: # (### Cardano Public Account Key Formats)

[//]: # ()
[//]: # (Cardano supports several public account key formats, each used to view wallet information but **not to sign transactions**. When imported, these keys create **read-only wallets**:)

[//]: # ()
[//]: # (* **`acct_xvk`**: A Cardano-specific extended account public key &#40;Bech32&#41;, including both the public key and chain code. Used for deriving address keys in hierarchical deterministic &#40;HD&#41; wallets.)

[//]: # (* **`xpub`**: A general extended public key &#40;Base58 or hex&#41; from standards like BIP32, also containing a chain code. Used for address derivation across various wallet systems.)

[//]: # (* **`acct_vk`**: A non-extended account public key &#40;Bech32&#41; that includes only the public key. Used for viewing wallet details or verifying signatures.)

[//]: # ()
[//]: # (These key formats enable wallet **monitoring and address generation**, but **cannot be used to access funds or sign transactions**.)

## Global Search

When enabled (the default), the selected account’s name, tokens, transactions, and UTxOs are included in global search results. When disabled, they are excluded from global search.

## Single Address Mode (SAM) 

Only use a single address for all transactions.

When enabled, all funds will be held on the first receive address by default.

Alternatively a custom receive address can be set here.

Setting a custom receive address will make all change outputs and receive address switch to this address, even if not owned by this account. Please be sure to verify that the correct address is set.


## Collateral 

### Collateral (Cardano)

### What Is Collateral?

In the Cardano blockchain, **collateral** is a special UTxO (Unspent Transaction Output) set aside to cover transaction fees if a smart contract (Plutus script) **fails** during execution.

* If the script **succeeds**, the collateral is untouched.
* If the script **fails**, the collateral is used to pay the **transaction fee only**, not the full amount.

This system ensures users are responsible for failed executions, helping to protect the network from spam or abuse.

> The **collateral is never locked.** It can still be spent in any transaction that does **not** require collateral.

***

### Using Collateral in Eternl

The **Eternl wallet** provides a feature called **Collateral**.

> When the Collateral Switch is **ON**, Eternl will automatically select a suitable UTxO to be used as collateral, if available in your wallet.

This means:

* You do not need to manually choose a collateral UTxO.
* Interactions with smart contracts and dApps are handled smoothly.
* The selected collateral is only used **if a contract execution fails**, and only to cover **fees**.

> This helps ensure secure and seamless usage of smart contracts on Cardano through the Eternl wallet.

***

### Collateral Summary

* Collateral is **required** for transactions involving Plutus smart contracts.
* Collateral is **never locked** and can be spent in regular (non-contract) transactions.
* Eternl automates collateral management when the **Collateral Switch** is enabled.
* Collateral UTxOs are only consumed **if a transaction fails**, and only to cover **fees**.


## Manual Sync 

### What Is Manual Sync?

In Eternl, **Manual Sync** is an optional setting that allows you to control **when** your wallet fetches the latest data (such as balances, UTxOs, and transaction history) from the blockchain.

By default, this setting is **OFF**, meaning the wallet performs **automatic syncing** in the background.

***

### Automatic Sync (Default)

* The wallet refreshes data **automatically** at regular intervals.
* Keeps balances and UTxOs **up to date** without user input.
* Convenient for most users.

***

### Manual Sync (When Turned On)

When enabled, syncing will **only occur when you manually trigger it** by pressing the **sync button** in the interface.

***

### Advantages of Manual Sync

* **Faster UI response**: Reduces background activity, especially useful on low-power devices or slow networks.
* **More control**: Ideal for advanced users who want to control when blockchain state updates.
* **Useful in testing/debugging scenarios** where state consistency is critical.

***

### Disadvantages of Manual Sync

* **Outdated balances**: You may see stale wallet data until you manually sync.
* **Extra effort**: Requires remembering to sync before sending transactions or interacting with dApps.
* **May cause confusion**: New users might not realize data is not current.

***

### Sync Summary

| Mode                    | Sync Method         | Best For                                   |
| ----------------------- | ------------------- | ------------------------------------------ |
| **Automatic** (default) | Background sync     | Most users (easy & up to date)             |
| **Manual**              | User-triggered sync | Power users, low-resource devices, testing |

> **Tip:** If you're unsure, it's best to leave Manual Sync **off** for a smoother experience.


[//]: # (## History Sync )

[//]: # ()
[//]: # (The **History Sync** option controls whether your Eternl wallet **syncs your full transaction history** with the blockchain.)

[//]: # ()
[//]: # (> When **enabled**, Eternl will fetch your complete historical activity &#40;incoming/outgoing transactions, metadata, etc.&#41;.)

[//]: # ()
[//]: # (***)

[//]: # ()
[//]: # (### What Is History Sync?)

[//]: # ()
[//]: # (Cardano wallets can operate with **minimal sync** &#40;just balances and UTxOs&#41; or with **full history sync**. This setting determines which mode Eternl uses.)

[//]: # ()
[//]: # (* **ON**: Full transaction history is retrieved and displayed.)

[//]: # (* **OFF**: Only your current balance and available UTxOs are shown, not past transactions.)

[//]: # ()
[//]: # (***)

[//]: # ()
[//]: # (### Advantages of History Sync &#40;On&#41;)

[//]: # ()
[//]: # (* See your full transaction history in-app.)

[//]: # (* Useful for auditing, record keeping, or tax purposes.)

[//]: # (* Easier to track smart contract interactions or NFT transfers.)

[//]: # ()
[//]: # (***)

[//]: # ()
[//]: # (### Disadvantages)

[//]: # ()
[//]: # (* **Slower sync time**, especially for older or busy wallets.)

[//]: # (* Higher memory and data usage.)

[//]: # (* Not needed for simple transfers or light use.)

[//]: # ()
[//]: # (***)

[//]: # ()
[//]: # (### Summary Table)

[//]: # ()
[//]: # (| Setting           | Sync Behavior                      | Best For                           |)

[//]: # (| ----------------- | ---------------------------------- | ---------------------------------- |)

[//]: # (| **ON**            | Full transaction history is synced | Power users, bookkeeping, audits   |)

[//]: # (| **OFF** &#40;default&#41; | Faster sync, no history loaded     | Everyday users, faster performance |)

[//]: # ()
[//]: # (> **Tip:** If you just need to send/receive ADA or NFTs, you can leave this **OFF** for quicker syncs.)

[//]: # ()
[//]: # (***)

[//]: # ()
[//]: # (### Recommendation)

[//]: # ()
[//]: # (Enable **History Sync** if:)

[//]: # ()
[//]: # (* You need to track past transactions or use the wallet for business or DeFi.)

[//]: # (* You are troubleshooting contract calls or asset transfers.)

[//]: # ()
[//]: # (Keep it **disabled** if:)

[//]: # ()
[//]: # (* You want the wallet to load quickly and do not need old records.)

## Batch load transactions

Use Batch load transactions to load older transaction details so they can be searched and included in transaction history exports. Eternl shows the loading progress. Loading continues when you switch to another app or window, but pauses when you navigate to another page in Eternl, close the dialog, or switch accounts. You can resume the process later.


## Token Fragmentation (TF)

### Reduce Transaction Fees by Fragmenting Tokens

**Token Fragmentation** is an advanced sending option that controls how tokens are grouped when a transaction is made.

> When enabled, the wallet will **split tokens into bundles** if the number of tokens in the **change output** exceeds a defined threshold. **Default value:** `20` tokens per UTxO

### Purpose

This helps **reduce UTxO bloat** and improves **token management** by avoiding overly large token bundles in change.

### How It Works

* During a transaction, if the wallet detects that the change output would include **more tokens than the set limit**, it will **automatically split** them into smaller, more manageable outputs.
* This behavior depends on your wallet's current **UTxO and token distribution**.

### Tweaking for Best Results

To get optimal results:

* You may need to **adjust the threshold value** based on your wallet's token composition.
* Different distributions may require different configurations to achieve the desired outcome.

***

> **Tip:** Token Fragmentation can help avoid failed transactions caused by oversized outputs or complex UTxO sets.

### Token Bundle Size

The **Token Bundle Size** setting defines the **maximum number of tokens** each UTxO output should contain when tokens are fragmented.

> **Default value:** `20` tokens per UTxO\
> This value is adjustable based on your specific needs.

### What Does It Affect?

Changing this value affects how tokens are distributed across outputs when sending transactions:

* **Lowering the value (<20)** splits tokens into **smaller bundles**.
* **Lowering the value (<20)** can lead to **lower transaction fees**.
* **Lowering the value (<20)** means **more ADA locked** in multiple UTxOs.
* **Increasing the value (>20)** groups more tokens per UTxO.
* **Increasing the value (>20)** can lead to **higher transaction fees**.
* **Increasing the value (>20)** means **less ADA locked**, which can be more efficient for frequent use.

> **Tip:** Lower values are better for minimizing fees in simple wallets. Higher values can be more efficient for wallets handling many tokens or dApp interactions.

## Advanced UTxO Management

When this feature is **enabled**, Eternl applies advanced logic to optimize how your wallet handles UTxOs during transactions.

* It attempts to maintain at least **10 available UTxOs** to support **parallel transaction execution**, improving performance and responsiveness.
* Additionally, it tries to reserve a dedicated **5 ADA collateral UTxO** for use with **smart contract interactions**.

> This setting is especially useful for users interacting with dApps, submitting multiple transactions, or participating in DeFi.


## Auto Withdrawal

When possible, automatically includes available staking rewards in another transaction from the account. This setting is **enabled by default**.

---

**When to use it:**
* Keep it enabled to seamlessly collect pending staking rewards alongside regular transactions, saving time and extra network fees.
* Disable it if you prefer to accumulate rewards in your reward account.

---

**Governance Delegation and Reward Withdrawals**

To withdraw rewards in Eternl, the account needs a governance delegation to an active DRep or one of the built-in options, **Always Abstain** or **Always No Confidence**.

:::warning
If rewards are available but the account has no governance delegation or its DRep is inactive, Eternl may prepare an additional prerequisite transaction with **Always Abstain** selected. You can choose a different governance delegation before signing. Review the prepared transactions, including their fees.
:::

:::info
To withdraw rewards, delegate to an active DRep or select **Always Abstain** or **Always No Confidence**. To keep rewards in your reward account, you can turn off Auto Withdrawal. For more information, see [Governance Requirement for Reward Withdrawals](/using-eternl/staking/staking-in-eternl.md#important-governance-requirement-for-reward-withdrawals).
:::

## Delete Account

:::info
The **Delete Account** entry is available only when an account other than the wallet’s first account (index 0) is selected. The first account cannot be removed.
:::

Select the Delete Account entry to remove the selected account from this Eternl instance:

1. Enable the **confirmation switch** to acknowledge that the account's local settings will be lost.
2. Enter the account name exactly as shown in the panel. You can use the copy icon next to the name to copy it.
3. Click **Delete**.

[[carousel title="Delete Account Panel" steps=true start=1]]

### Enable the confirmation switch
![Delete Account - Step 1](/assets/pictures/manage_accounts_remove-1_v2-3-0-3.jpg)

### Enter the account name
![Delete Account - Step 2](/assets/pictures/manage_accounts_remove-2_v2-3-0-3.jpg)

### Click "Delete"
![Delete Account - Step 3](/assets/pictures/manage_accounts_remove-3_v2-3-0-3.jpg)

[[/carousel]]

:::info
Removing an account only removes it from this Eternl instance. It does not affect the account’s addresses or any funds associated with it. You can add the account again later by creating a new account with the same index. The account’s name and other local settings will be lost.
:::
