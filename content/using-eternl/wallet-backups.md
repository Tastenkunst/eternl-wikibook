# Wallet Backups and Restoration

Eternl can export a backup file so that you can restore your wallets and selected local data if you move to another Eternl installation or lose your browser data. You can back up a single wallet or export a broader selection of data from the app.

:::info
In the web version, Eternl stores your wallets and settings in your browser. Browser data may be removed by cleanup tools or when storage space is low. An up-to-date backup can help you restore your wallets and local settings if this happens.
:::

:::warning
Wallet backups contain sensitive data. Backups of software wallets contain encrypted private keys. Store your backups securely and do not share them. Keep any password used to protect a backup safe.

A backup does not replace a secure copy of your seed phrase.
:::

A backup of a hardware wallet does not contain its private keys, which remain on the hardware device. A read-only wallet backup does not contain private signing keys either. For an explanation of these terms, see [Security Best Practices](/crypto-and-cardano-basics/security-and-privacy/Security-Best-Practices.md#hot-wallets-vs-cold-wallets).

## Back Up Your Wallets and App Data

Use **Export Data** to create a backup containing the data categories you select. These can include your wallets and their settings, wallet and account names, application settings, address book entries, transaction notes, notifications, entities, and local license activation information.

1. Open **Settings > App Settings > Export Data**.
2. Select the data you want to include. Make sure **Wallets** is selected if you want to back up your wallets.
3. Choose and confirm a password for the backup. You will need this password when importing the file. It does not have to be the same as your wallet's spending password.
4. Click **Download Backup**. If a security warning appears, review it and click **I understand the risks** to continue. Save the file in a secure location.

The backup password does not change your wallets' spending passwords. You will still need the spending password to authorize transactions from a restored software wallet.

The backup contains the data selected when it was created. Create a new backup after making changes you want to preserve.

## Back Up a Single Wallet

The export includes the selected wallet, its wallet and account settings, names, and transaction notes.

1. Make sure the wallet you want to back up is selected in the wallet list.
2. Open **Settings > Wallet Settings > Export Wallet**.
3. Enable **Password Protection** and set a password to encrypt the exported file.
4. Click **Export Wallet** to save the file.

Password protection is optional, but recommended. If it is disabled, the file is not encrypted with an additional backup password, and its other contents can be read by anyone with access to the file. The private key of a software wallet remains encrypted with its spending password in either case. The backup password protects the file and does not replace the wallet's spending password.

## Restore a Backup

1. Open **Settings > App Settings > Import Data**, or click **Add wallet** at the bottom of the wallet list and select **More > Import Backup**.
2. Click the file selection area and choose your backup file.
3. If the file is password protected, enter the backup password.
4. If you are importing a backup created with **Export Data**, review the available data and select what you want to import. If Eternl asks how to handle existing data, review the options before continuing.
5. Follow the remaining instructions in Eternl and check the result.

For more ways to add a wallet, see [Add an Existing Wallet](/using-eternl/getting-started-with-eternl/add-an-existing-wallet.md).
