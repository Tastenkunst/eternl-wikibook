# Eternl Hub [[ProButton]](welcome-to-eternl-v2/eternl-pro.md)

**Eternl Hub** connects Eternl instances on different devices. It lets you share selected wallets and accounts with another Eternl instance, request remote transaction signing, and connect dApps through a Remote Connect code.

:::info
Creating or joining a wallet-to-wallet pairing through the **Pair Wallet** and **Join** tabs requires **[Eternl Pro](../welcome-to-eternl-v2/eternl-pro.md)** on both instances.
:::

## General {open}

Eternl Hub allows selected wallets and accounts to be shared between paired Eternl instances. It also supports remote transaction signing. Pairing does not require you to enter a recovery phrase on the other device or share private keys with it.

Depending on the selected sharing mode, shared wallets are available temporarily or remain on the other instance with **Full Sync Mode**.

### Key Advantages & Use Cases

The main advantages of Eternl Hub are flexible control over wallet sharing, access to selected wallets across devices, remote transaction signing, and the ability to connect multiple wallets and accounts to a dApp.

Examples include:

* **Collaborative transaction workflows:** A team member can prepare a transaction without access to the wallet keys. Another authorized person can review and sign it from a paired Eternl instance, potentially using a connected hardware wallet.
* **Setting up a new device:** Make selected wallets available on a new device with **Full Sync Mode**, without entering a recovery phrase or importing an Eternl backup file.
* **Temporary access:** Share selected wallets or accounts for a specific task and revoke access when the task is complete.
* **Multi-wallet dApp workflows:** A compatible dApp can be connected to multiple selected wallets and accounts, while the user controls which ones are made available.

## Access and Status

### Open Eternl Hub

You can open Eternl Hub using either of the following methods.

#### From the Lightning Menu

1. Click the lightning icon in the top navigation bar.
2. Select **Paired Devices**, **Connected DApps**, or **Manage Connections**.

[[carousel title="Open Eternl Hub via Lightning Button" steps=true start=1]]
### Click the Lightning Button
![Open Eternl Hub via Lightning Button - Step 1](/assets/pictures/hub_open_lightning_0.jpg)

### Click one of the Buttons
![Open Eternl Hub via Lightning Button - Step 2](/assets/pictures/hub_open_lightning_1.jpg)

[[/carousel]]

#### From Settings

1. Open **three-dot menu**.
2. Open **Settings**.
3. Select **App Settings**.
4. Select **Eternl Hub**.

[[carousel title="Open Eternl Hub via Settings" steps=true start=1]]
### Open the three-dot
![Open Eternl Hub via Settings - Step 1](/assets/pictures/hub_open_settings_0.jpg)

### Open "Settings"
![Open Eternl Hub via Settings - Step 2](/assets/pictures/hub_open_settings_1.jpg)

### Select "App Settings"
![Open Eternl Hub via Settings - Step 3](/assets/pictures/hub_open_settings_2.jpg)

### Select "Eternl Hub"
![Open Eternl Hub via Settings - Step 4](/assets/pictures/hub_open_settings_3.jpg)

[[/carousel]]

### Hub Status

When no Hub connection is active, the lightning icon is greyed out and does not display a connection-count badge. When at least one Hub connection is active, the icon turns green and displays a badge with the number of active connections.

[[carousel title="Eternl Hub Status" steps=false]]
### without active connection
![Eternl Hub - inactive](/assets/pictures/hub_status_0.jpg)

### with active connection
![Eternl Hub - active](/assets/pictures/hub_status_1.jpg)

[[/carousel]]

### Disable Eternl Hub

To disable Eternl Hub, open **Settings > App Settings** and turn off the Eternl Hub switch.

When Eternl Hub is disabled, the lightning icon is completely hidden from the top navigation bar. You can show it again by enabling the setting.

## Pair Two Eternl Instances

Pairing connects two Eternl instances. One instance initiates the pairing by generating a pairing code, and the other joins by entering or scanning it. Before sharing the pairing code, the initiating instance can select which wallets and accounts to share. After the connection has been established, either instance can use **Connections > Edit Wallet Shares** to select or change which of its wallets and accounts it shares.

### On the Instance That Initiates the Pairing

1. Open Eternl Hub and select **Pair Wallet**. <br /> Eternl displays a six-digit pairing code and a QR code. The code expires after a short time (30 sec) and is replaced automatically.
2. Select the wallets and accounts that should be available on the other instance. You can select complete wallets or individual accounts.
3. Choose the sharing mode:

   * **Temporary Mode** is the default. The shared accounts are available as temporary wallets on the paired instance, but they cannot be exported. If you revoke sharing, the temporary wallets are removed from the paired instance.
   * **Full Sync Mode** keeps the wallets on the paired instance even if you later revoke sharing. This change cannot be undone remotely.

4. Share the pairing code or QR code with the other Eternl instance.

[[carousel title="Eternl Hub - Pair Wallet" steps=true start=1]]
### Open the "Pair Wallet" tab of Eternl Hub
![Eternl Hub - Pair Wallet - Step 1](/assets/pictures/hub_pair_wallet_0.jpg)

### Select wallets or accounts to share
![Eternl Hub - Pair Wallet - Step 2](/assets/pictures/hub_pair_wallet_1.jpg)

### Select a sharing mode ("Temporary Mode" or "Full Sync Mode")
![Eternl Hub - Pair Wallet - Step 3](/assets/pictures/hub_pair_wallet_2.jpg)

### Share the pairing code or QR code with the other Eternl instance
![Eternl Hub - Pair Wallet - Step 4](/assets/pictures/hub_pair_wallet_3.jpg)

[[/carousel]]

### On the Instance That Joins

1. Open Eternl Hub and select **Join**.
2. Enter the six-digit pairing code from the other Eternl instance, or select **Scan QR Code**.
3. Click **Connect Instance**.

[[carousel title="Eternl Hub - Join" steps=true start=1]]
### Open the "Join" tab of Eternl Hub
![Eternl Hub - Join - Step 1](/assets/pictures/hub_join_0.jpg)

### Enter the six-digit pairing code from the other Eternl instance
![Eternl Hub - Join - Step 2](/assets/pictures/hub_join_1.jpg)

### Click "Connect Instance"
![Eternl Hub - Join - Step 3](/assets/pictures/hub_join_2.jpg)

[[/carousel]]

After pairing, the shared wallets or accounts become available on the receiving instance. The pairing can be reviewed and managed in the **Connections** tab.

## Sign on Another Device

Eternl Hub lets you prepare a transaction on one instance and request a signature from a paired instance.

Before you begin, make sure the wallet is available on both instances, Eternl Hub is enabled, and the instances are [paired](#pair-two-eternl-instances) and online. The signing instance must be able to sign with the wallet. For a hardware wallet, the device must be available to the signing instance.

1. On the instance where you want to prepare the transaction, select the account, open **Send**, and prepare the transaction.
2. Click **Sign Now** to open the signing window.
3. Click **Sign with HUB**.
4. In the Sign on Another Device window, select the paired instance that can sign for the wallet.
5. The signing window opens automatically on the selected instance. Review the transaction and **Sign** it using the wallet's spending password or hardware wallet.

The signing request does not transfer your private keys to the requesting instance. You can cancel a pending request with **Cancel request**.

[[carousel title="" steps=false]]
### "Sign with HUB" option
![Eternl Hub - Sign with HUB](/assets/pictures/hub_sign_0.jpg)

### Select a paired instance to request a signature
![Eternl Hub - Sign with HUB](/assets/pictures/hub_sign_1.jpg)

### Option to cancel the signing request
![Eternl Hub - Sign with HUB](/assets/pictures/hub_sign_2.jpg)

[[/carousel]]

## Connect a DApp

Eternl Hub can connect a dApp running in another browser or on another device. The exact workflow depends on the dApp. Eternl provides the **Connect DApp** and **Join** areas for code-based connections, so follow the instructions shown by the dApp.

During the connection process, Eternl lets you choose which wallets and accounts the dApp may use. Multiple wallets and accounts can be selected. Only the selected wallets and accounts are made available to the dApp.

You can review and disconnect dApp connections in the **Connections** tab.

## Manage Connections

The **Connections** tab provides an overview of your paired Eternl instances and connected dApps. It lets you review shared wallets and accounts and remove connections.

[[carousel title="Eternl Hub - Connections" steps=false]]
### with one paired instance
![Eternl Hub - Connections](/assets/pictures/hub_connections_1.jpg)

### without a connection
![Eternl Hub - Connections](/assets/pictures/hub_connections_0.jpg)

[[/carousel]]

### Paired Instances

The **Paired Instances** section lists your existing connections to other Eternl instances. Each entry shows the instance name, platform, connection status, pairing date, and last-seen time.

For each paired instance, Eternl shows separate counts for the wallets you share and the wallets shared with you. Click the arrow next to either count to expand the corresponding list and view the wallet names and account counts.

[[carousel title="Eternl Hub - Connections" steps=true]]
### click the arrow to expand the list
![Eternl Hub - Connections](/assets/pictures/hub_connections_2.jpg)

### expanded list
![Eternl Hub - Connections](/assets/pictures/hub_connections_3.jpg)

[[/carousel]]

#### Edit Wallet Shares

Click **Edit Wallet Shares** to review and change which of your wallets and accounts are shared with the paired instance. Either side can use this option to select the wallets and accounts it shares with the other instance.

[[carousel title="Eternl Hub - Edit Wallet Shares" steps=true]]
###
![Eternl Hub - Connections](/assets/pictures/hub_connections_4.jpg)

###
![Eternl Hub - Connections](/assets/pictures/hub_connections_5.jpg)

[[/carousel]]

When **Edit Wallet Shares** is opened, the mode selector defaults to **Temporary Mode**. It applies only to wallets being shared for the first time in the current pairing and does not change the mode of wallets already shared in that pairing. Additional accounts are shared using the wallet's existing mode.

:::warning
If a wallet was initially shared using **Full Sync Mode**, any additional accounts selected from that wallet are added to the persistent wallet on the paired instance. They remain persistent even when the mode selector in **Edit Wallet Shares** shows **Temporary Mode**.
:::

#### Ping

Click **Ping** to check whether the paired instance is currently reachable. If it responds, Eternl displays the response time in milliseconds. If no response is received, the button shows **timeout**. A timeout does not remove the pairing; it only means that the instance could not be reached at that moment.

[[carousel title="Eternl Hub - Edit Wallet Shares" steps=false]]
### ping button
![Eternl Hub - Connections](/assets/pictures/hub_connections_ping_0.jpg)

### ping successfull
![Eternl Hub - Connections](/assets/pictures/hub_connections_ping_1.jpg)

### ping failed
![Eternl Hub - Connections](/assets/pictures/hub_connections_ping_2.jpg)

[[/carousel]]

#### Remove Paired Instances

Click **Remove** to remove an individual paired instance. The devices must be paired again to sync wallets or request signatures.

Click **Remove All Instances** to remove all paired instances.

[[carousel title="Remove paired instances" steps=false]]
### 
![Remove paired instances](/assets/pictures/hub_connections_remove.jpg)

[[/carousel]]

### Connected DApps

The **Connected DApps** section lists dApps connected through Remote Connect. Each entry shows the dApp name, network, connection status, connection time, last activity, and the accounts shared with it.

Click the arrow next to the shared-account count to expand the list of shared accounts.

Click **Remove** to delete an individual dApp connection. 

Click **Remove All DApps** to delete all dApp connections. 

## Security Considerations

* Pair only devices that you control or explicitly trust.
* Treat the pairing code, QR code, and Remote Connect code as private. Do not post or send them to anyone who should not receive access.
* Share only the wallets and accounts that are needed for the task.
* Use **Temporary Mode** when the receiving instance should have access only for a limited purpose. Revoke sharing when you are finished.
* Use **Full Sync Mode** only when the wallets should remain on the other instance. It cannot be undone remotely.
* Eternl Hub is not a backup method. Keep your recovery phrase and other wallet backups stored securely and do not enter them into an untrusted application or website.
