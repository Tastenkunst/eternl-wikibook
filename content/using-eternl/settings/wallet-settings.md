# Wallet Settings

## Overview {open}

These settings apply specifically to your **currently active wallet** and affect all accounts within it.

![App Settings](/assets/pictures/settings_wallet_settings_overview.jpg)

## Name and Group

Use this section to customize how your wallet appears inside Eternl:

* Rename the wallet for easier identification.
* Create a group or assign the wallet to an existing group to organize multiple wallets more clearly.
* These labels are local to the app and have no impact on the blockchain.

## Wallet Spending Password

The wallet spending password is used to authorize sensitive actions in Eternl:

* It is required when sending funds or interacting with supported dApps.
* You can update it at any time from this section.

:::info
If you forget your spending password, you can reset it using your seed phrase. In this section, click **Verify with recovery phrase** and enter your seed phrase to set a new password.
:::

## Wallet Icon

Choose a visual identifier for the wallet to make it easier to recognize at a glance:

* Assign a custom icon or generate a random one.
* Helpful when you manage several wallets in the same app.
* This has no functional or blockchain impact.

## Export Wallet

Export your wallet as a JSON file for use in another Eternl instance:

* Software wallet exports contain encrypted private keys. You can also protect the entire file with a password.
* It can be imported into other Eternl browsers or devices.

For instructions, see [Wallet Backups and Restoration](/using-eternl/wallet-backups.md#back-up-a-single-wallet).

:::warning
This file is sensitive and should be stored securely. It does **not** replace a proper recovery phrase backup. 
:::

## Re-Sync Wallet

Re-syncing forces the wallet to rebuild its state from blockchain data:

* Useful if transactions are missing or balances appear incorrect.
* Helps resolve sync inconsistencies without changing your funds.

:::info
This process may take some time, depending on the wallet history. 
:::

## Recovery Phrase Verification

Use this check to confirm that your recovery phrase was stored correctly:

* It helps prevent loss of access caused by an incomplete or incorrect backup.
* It is a good safety step after creating or importing a wallet.

:::warning
Your recovery phrase gives full control over your funds. Never share it with anyone. 
:::

## Delete Wallet

This removes the wallet from the current device and app installation only.

:::warning
Funds are **not** deleted from the blockchain. You need the recovery phrase to restore access later. Without the recovery phrase, access to the funds is lost permanently. 
:::
