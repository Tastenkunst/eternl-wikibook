# Why My Wallets Disappeared?

It can be alarming to open Eternl and find your wallet list empty. Eternl is a **non-custodial** wallet. In the web version, your wallets and settings are stored locally in your browser's database (IndexedDB), rather than on a central server. If this local data is deleted, your wallets disappear from the interface.

:::info
**Your assets remain on the Cardano blockchain.** To access them again, you can restore your wallet using its recovery phrase, reconnect your hardware wallet, or import a suitable Eternl backup.
:::

## Common Causes

### Low Storage Space

When a device is low on storage space, the browser may remove locally stored data, including data stored in **IndexedDB**. Storage management or cleanup tools on the device may also remove browser data.

### Cleared Browser Data

Clearing browser data can remove Eternl's locally stored wallets and settings. This can happen when data is cleared manually or when a browser profile is removed or reset.

### Third-party Cleanup Tools

Cleanup tools such as **CCleaner** or system optimization apps on mobile devices may remove browser or extension data, including your Eternl configuration. This can also happen if such a tool runs automatically.

---

## The Best Protection: JSON Backups

To help protect against the loss of local data, regularly export an **Eternl Wallet Backup**.

* **Encryption:** Backups of software wallets contain private keys encrypted with the wallet's spending password. The backup file can also be protected with a separate backup password.
* **Convenience:** Importing a `.json` file can restore your wallet name, account structure, and custom settings if they were included in the backup — details that a seed phrase alone cannot recover.

For instructions, see [Wallet Backups and Restoration](/using-eternl/wallet-backups.md).

:::info
Note: A backup file is a convenience tool; it does not replace your 12-, 15-, or 24-word recovery phrase. Always keep your physical seed phrase written down in a secure, offline location.
:::

## How to Restore Your Wallets

If your wallets have disappeared and you have your backup file ready, follow these steps to restore them:

1. Open Eternl. If the setup process starts, [complete the initial setup](/using-eternl/getting-started-with-eternl/set-up-eternl-and-create-a-wallet.md#set-up-eternl). Eternl then opens the wallet selection screen.
2. If the wallet selection screen is not already open, click **Add wallet** at the bottom of the wallet list.
3. Select **More**.
4. Click on **Import Backup**.
5. Select your previously exported `.json` file. If it is protected with a backup password, enter that password when prompted.

If you do not have a suitable backup, you can [restore a wallet using its seed phrase or reconnect a hardware wallet](/using-eternl/getting-started-with-eternl/add-an-existing-wallet.md).

---

## Troubleshooting

### I restored my wallet, but it shows a 0 balance.

This usually happens if you restored a different account index or used the wrong recovery phrase. If you are restoring manually (without a backup file), make sure you select the seed phrase option that matches your recovery phrase.

### Can I import my backup into a different browser?

Yes. You can import the `.json` file into another Eternl instance to restore the included wallets and settings.

### What if I don't have a backup or a seed phrase?

If your local data has been cleared and you no longer have your recovery phrase, a suitable backup, or access to a hardware wallet containing the keys, there is no way to recover the wallet. **Neither the Eternl team nor anyone else can recover your keys for you.**
