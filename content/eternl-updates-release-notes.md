<!-- markdownlint-disable MD024 -->

# Releases

:::info
**14 December 2026:** All Eternl Pro features are free for everyone, on v2.3.4.3 or later. See [Eternl Pro](/welcome-to-eternl-v2/eternl-pro.md).
:::

## v2.4.3.4 {open}

Released – 23.12.2026
(Changes since v2.3.5.0)

### Summary

- QuantumDingo testnet support, improved mobile experience, enhanced governance signing, and improvements to portfolio, token charts, and MonsterSwap order tracking.

### Fixes and improvements

- Added support for QuantumDingo testnet, adding to DijkstraNet and Musashi (latest respin).
- See which **dApp** is asking you to sign on your phone.
- Review **governance proposals** and vote delegation before signing.
- On Android and iOS, explorer links and other external websites open in the device browser. Switching back keeps your place in Eternl. Sites opened from the dApp Browser stay there.
- Jump straight to a page in **transaction history** on your phone.
- **Token charts** keep your zoom when prices refresh.
- **Portfolio** clears the previous account’s balances when you switch accounts.
- Track **MonsterSwap orders** separately when you place several at once.
- Try **QuantumDingo** in the web beta’s Cardano testnet list.
- Added more smart contract badges.
- This update requires **iOS 16 or iPadOS 16** or later.

### Deployment status

> - ✓ available - eternl.io
> - ✓ available - beta.eternl.io
> - ✓ available - Eternl Extension
> - ✓ available - Eternl Beta
> - ✓ available - Android app
> - ⏳ submitted - iOS app

## v2.3.5.0

Released — 07.12.2026  
(Changes since v2.3.4.6)

### Summary

- Support for the restarted Musashi testnet and more reliable Keystone signing.

### Fixes and improvements

- Update Musashi testnet support for the December network restart. After updating, use Re-sync Wallet on existing Musashi wallets; funds from the previous testnet do not carry over.
- Improve Keystone QR scanning so a damaged frame does not interrupt an otherwise valid scan, and make signing requests more compact.

### Deployment status

> - ✓ available - eternl.io
> - ✓ available - beta.eternl.io
> - ✓ available - Eternl Extension
> - ✓ available - Eternl Beta
> - ✓ available - Android app
> - ✓ available - iOS app

## v2.3.4.6

Released — 04.12.2026  
(Changes since v2.3.3.1)

### Summary

- Faster transaction history, more reliable transaction submission, and improved hardware-wallet signing.

### Fixes and improvements

- Speed up **transaction-history navigation and pagination**, especially for large accounts.
- Sign **multiple accounts of the same Ledger wallet together**, reducing repeated transaction reviews.
- Show **Bluetooth discovery during signing** while waiting for a Ledger or OneKey device.
- Automatically load **transaction details for histories of up to 1,000 transactions**.
- Improve **history loading indicators** and remember the manual loading panel's expanded state.
- Keep **signed transactions available for retry** after timeouts or uncertain submission errors.
- Allow more time for **DApp transaction submissions** to complete.
- Clear **confirmed transactions from the send page** once all involved accounts refresh their balances.

Deployment status

> - ✓ available - eternl.io
> - ✓ available - beta.eternl.io
> - ✓ available - Eternl Extension
> - ✓ available - Eternl Beta
> - submitted - Android app
> - submitted - iOS app

## v2.3.3.1

Released — 26.11.2026  
(Changes since v2.3.2.5)

### Summary

- Made start-up much faster.

### Fixes and improvements

- Improved **startup and account-switching responsiveness**, especially with larger wallet collections.
- Load the **selected account's transaction history sooner** while other wallets are still initializing.
- Improved **transaction-history loading progress** with live download counts.
- Made **Pro license checks more efficient** especially during startup.

### Deployment status

> - ✓ available - eternl.io
> - ✓ available - beta.eternl.io
> - ✓ available - Eternl Extension
> - ✓ available - Eternl Beta
> - ✓ available - Android app
> - ✓ available - iOS app

## v2.3.2.5

Released — 24.11.2026
(Changes since v2.3.0.2)

### Important

This installation will resync all wallets, which might take a while initially, if you have a lot of accounts or your accounts have a lot of transactions.

### Reminder

You can save your Eternl data, including wallets, settings, transaction notes, addressbook entries, etc. via Settings > App Settings > Export Data

### Fixes and improvements

- Added support for the **Musashi and Dijkstra testnets**, including account synchronization, transaction history, and sending and receiving test ADA.
- Added **balance-first synchronization**. Account balances become ready while older transaction history continues loading in the background, with separate progress and an option to prioritize an account's history.
- Improved **wallet import and reopening**. Saved transactions appear while Eternl checks for updates, without background status messages shifting the account overview. Wallet totals remain stable during synchronization, and interrupted imports and incomplete account caches recover more reliably.
- Expanded **receive and change address discovery** to find funds beyond larger unused-address gaps. The first sync after opening the main wallet and a manual wallet resync use an extended scan; later syncs use the normal shorter scan. Custom addresses are preserved.
- Expanded **Sign with HUB** to transaction and message-signing requests from dApps, including browser-extension signing windows. A paired device can return the signature to the requesting dApp.
- Improved **Hub pairing and wallet sharing**, including QR transfers, reconnecting, online/offline status, editing shared accounts, unpairing and cancellation. Added temporary wallet-copy expiry information in wallet settings.
- Improved **mobile navigation**. Android Back closes the topmost overlay first. On iPhone, swipe down from a sheet's header or handle to dismiss it, or use a left-edge Back gesture. Dismissing password or signing dialogs cancels unfinished requests.
- Improved **Trezor connections** with connection progress, clearer errors, Retry and Cancel actions, and diagnostics without wallet data. Fixed Suite mobile permission and error handling after the Connect 10 upgrade.
- Fixed **Ledger message signing on mobile** and improved Bluetooth signing-window recovery in the extension. Preserved Keystone support for higher account numbers and multisignature accounts after its SDK update.
- Improved **Pro license recovery** during temporary service outages, within the license's offline allowance. Added a search for assigned business seats across an entity's receiving and change addresses. Licenses restored on another installation require activation there; existing local activations are preserved during upgrade.
- Added **BTC Direct checkout support** in Buy / Sell ADA where enabled by the provider service.
- Fixed **Open CryptoPay payment links** opening Eternl without reaching payment review. Links also wait until initial setup is complete and a wallet is available.
- Fixed **governance voting deadlines** so expired proposals leave active lists and voting choices promptly. Unavailable governance and staking statistics now display as unknown, and unranked stake pools remain selectable.
- Kept **Internal, received-transfer and Withdrawal badges** consistent before opening transaction details, after synchronization and when returning to history. Improved transaction-loading progress and allowed old pending-list entries to be dismissed after five minutes without stopping confirmed-transaction recovery.
- Improved **browser-extension background recovery** so overlapping dApp requests do not repeatedly restart the hidden wallet service or continue after their deadline.

Platform status:

> - ✓ available - eternl.io
> - ✓ available - beta.eternl.io
> - ✓ available - Eternl Extension
> - submitted - Eternl Beta
> - submitted - Android app
> - submitted - iOS app

## v2.3.0.2

Released - 05.11.2026
(Changes since v2.2.6.1, the previous 2.2.6 release now available on all platforms.)

### Fixes and improvements

- Fixed **confirmed transactions remaining Pending** after account synchronization, including transactions involving several accounts or replacing an account's outputs without changing its balance.
- Improved **consecutive dApp transactions and recovery after reopening Eternl.** Transactions can use pending outputs restored from an earlier session, while outputs already spent remain protected from being selected again. Completing a parent transaction preserves transactions that depend on it.
- Fixed missing **transaction history for reward-address watch wallets.**
- Improved **Portfolio scrolling on phones**, keeping asset names visible without covering their values. Made Discover and Wallet Profiler tables more compact and improved long column headings.
- Fixed **Analytics percentages disappearing on iOS.**

Platform status:

> - ✓ available - eternl.io
> - ✓ available - beta.eternl.io
> - ✓ available - Eternl Extension
> - ✓ available - Eternl Beta
> - ✓ available - Andoid app
> - submitted - iOS app

## v2.2.6.1

Released - 26.10.2026
(Changes since v2.2.0.10, including the changes previously released only in browser extension v2.2.1.2.)

### Changes

- Made transaction import under Send → Transaction options free again, including file import and pasted transactions, with no Pro subscription required. This leaves a way for manually sharing multi-sig transactions for multi-sig wallet that preexisted in Eternl before Pro was introduced.
- Expanded CIP-0113 programmable-token support to the official deployments on Cardano mainnet, Preprod and Preview.
- Added clearer programmable-token details and transaction reviews, showing transfer requirements, administrator controls, holder movements and membership changes, with issuer verification files for supported transfers.
- Reworked transaction history with improved search and filters, resumable downloads, clearer progress and CSV exports for complete years or filtered results.
- Expanded UTxO filtering with asset names, tickers, identifiers, token types and amount ranges; applied filters and sorting remain active when switching accounts.
- Added Eternl Analytics Discover leaderboard controls for ticker search, favorites, quick sorting and column visibility.
- Added token hover cards in transaction lists with prices, price changes, market cap, current holdings and an Analytics shortcut.
- Added clearer wallet and account deletion controls, with protection for account zero and the last account.

Native programmable-token transfers remain experimental, require enabling the transfer setting and depend on support for the token's rules.

### Fixes and improvements

- Improved pending-transaction recovery, including USDCx bridge transfers, so temporary errors or closed signing windows do not lose track of accepted transactions.
- Fixed open transaction details remaining Pending or appearing Expired after confirmation, and made pending-removal controls consistent across Send and Transactions.
- Improved background synchronization and history-loading speed while keeping transaction cards, progress and pagination stable during refreshes.
- Made transaction and UTxO filters more predictable, with consistent Apply/Cancel behavior and checks that prevent incomplete transaction-history CSV exports.
- Improved programmable-token balances, transaction labels and refresh behavior across accounts and networks, and expanded signing support for recognized token operations.
- Improved automatic collateral selection for smart-contract transactions and made Send errors and verification-file controls clearer.
- Fixed transaction signing through native dApp links and Eternl Hub, and continued signing directly after successful biometric unlock.
- Added clearer Ledger compatibility errors and fixed Byron-address validation on test networks.
- Fixed testnet asset details incorrectly opening the Pro dialog and made the Analytics swap widget follow network availability.
- Fixed missing swap icons, restored square NFT hover previews and displayed unavailable token price changes correctly.
- Improved narrow-screen navigation, transaction-detail tabs, token-holder pagination and notification-counter positioning.
- Prevented password-manager autofill from interfering with global search or transaction signing.
- Improved staking deposit refunds and withdrawal compatibility, and preserved emoji and other Unicode text when decrypting saved data.
- Restricted Reporting beta to Cardano mainnet and stopped reporting jobs safely when switching networks.
- Updated translations, hardware-wallet integrations and mobile dependencies while preserving existing wallet and recovery-phrase compatibility.

Platform status:

> - ✓ available - eternl.io
> - ✓ available - beta.eternl.io
> - ✓ available - Eternl Extension
> - submitted - Eternl Beta Extension
> - submitted - Android app
> - submitted - iOS app

## v2.2.1.2

Released - 06.10.2026
(Changes since v2.2.0.13.)

### Changes

- Updated CIP-0113 programmable-token support to the final official deployments on Cardano mainnet, Preprod, and Preview. CIP-0113 settings are now available on all three networks; mainnet automatically uses the official deployment, while testnets retain version selection.
- Added clearer transaction badges for supported programmable-token operations: Membership added, Membership removed, and Holder status changed, alongside CIP-0113. These labels appear consistently during signing review, while pending, and in transaction history, and apply automatically to tokens using the recognized modules.
- Updated programmable-token terminology from substandard to module and improved recognition of supported membership transactions that previously fell back to a generic Contract badge.

Native programmable-token transfers remain experimental, require enabling the transfer setting, and depend on support for the token's rules. Balances and transaction labels remain available with native transfers disabled.

### Fixes and improvements

Added clearer Ledger compatibility errors before opening the device when a transaction contains an unsupported asset ordering or collateral-return address.
Fixed Byron-address network detection, including Send validation for Preprod and Preview recipients.
The Analytics token-page swap widget now respects the active network's swap availability.

> - won't submit yet - eternl.io
> - won't submit yet - beta.eternl.io
> -        submitted - Eternl Extension
> - won't submit yet - Eternl Beta Extension
> - won't submit yet - Android app
> - won't submit yet - iOS app

We just wanted to provide the final CIP-0113 deployment for a showcase at TOKEN2049.

## v2.2.0.13

Released - 21.09.2026
(Changes since v2.1.7.1.)

### Changes

- Added Eternl Analytics on Cardano mainnet: Discover market leaderboards, token charts, Wallet Profiler, and Multichart. Includes token favorites, technical indicators, saved chart settings, and wallet trade history.
- Expanded Portfolio with value history, allocation summaries, liquidity positions, and price-change charts. Analytics and Portfolio require the corresponding Pro or feature-grant access.
- Added a Media library for audio and video NFTs across your wallets, with search, a persistent player, playback queue, shuffle, repeat, and custom IPFS gateways. Offline downloads are available on supported desktop browsers.
- Added DFX Open CryptoPay (beta): scan a supported merchant QR code, review the quote and merchant details, choose a funding account, and pay with ADA on Cardano mainnet. Payment progress and recovery details are saved; DFX payment status and Cardano block confirmation are displayed separately.
- Added optional password protection for individual wallet JSON exports.
- Added native dApp connections through CIP-0186 deep links, including transaction signing, data signing, and transaction submission through Eternl's approval flows.
- Added DRep delegation links (CIP-0162) that open the delegation picker for the requested DRep.
- Added CIP-0113 programmable-token support on Preview testnet, including asset balances, transaction review, and supported native transfers. Native transfers require the experimental setting and are disabled by default.

### Fixes and improvements

- Improved wallet imports: compatible accounts can be merged while preserving existing data and selection, duplicate imports are skipped, and failed replacements attempt to restore the original wallet. Imported wallets and groups expand automatically.
- An active PIN session now continues when switching networks, without extending its original expiry.
- Improved Pro company-seat discovery and activation, including licenses held on additional receiving addresses. Reduced repeated license checks and improved recovery from temporary service failures.
- Fixed browser-extension authentication following the wrong entity and restored eligible Beta Analytics access in extension windows.
- Improved startup progress, background account loading, and asset-list responsiveness. Media discovery runs when the library or its settings are opened; missing-duration scans are started explicitly.
- Fixed dApp signing results being lost when a completed signing window closes.
- Fixed Cardano links with encoded destinations or query strings, refreshed delegation-picker filters when opening links, and kept the QR scanner open after rejected input.
- Fixed missing translations in extension popups and disabled autocorrect in the dApp browser address field.
- Fixed compact ADA formatting and copying full values from compact number displays.
- Restored epoch-progress percentages in the header tooltip and Chain Stats.
- Improved Analytics token labels, chart settings, Multichart search and layout, mobile navigation, and error feedback.
- Fixed an iOS secure-storage initialization failure.

> - ✓ available - eternl.io
> - ✓ available - beta.eternl.io
> - ✓ available - Eternl Extension
> - ✓ available - Eternl Beta Extension
> - submitted - Android app
> - submitted - iOS app

## v2.1.7.1

Released 05.09.2026:
(Changes since v2.1.6.5.)

### Changes

- Startup time is significantly reduced.
- Multi-Sig notifications show clearer signing and submission status.
- Multi-Sig transactions can be submitted once enough signatures are collected, while optional signing and sharing remain available.
- Send options and Add recipient now appear above the recipient list.

### Fixes

- Multi-Sig signatures and reference scripts are verified consistently.
- Transaction badges update correctly after another wallet signs or submits.
- Transactions remain viewable when input details cannot be loaded.
- Selected inputs stay in sync and no longer carry over into unrelated Send transactions.
- Fixed ADA sends failing on token-heavy wallets when smaller inputs can fund the payment.
- Fixed No account set errors when switching dApp accounts within the same wallet.
- Fixed Ledger signing for transactions with mixed CBOR set tags.
- Fixed staking transactions on Apex Fusion Prime and other Babbage networks.
- Fixed larger USDCx bridge withdrawals and transaction validation.

> - ✓ available - eternl.io
> - won't submit - beta.eternl.io
> - ✓ available - Eternl Extension
> - won't submit - Eternl Beta Extension
> - submitted - Android app
> - submitted - iOS app

## v2.1.6.5

Released 19.08.2026
(Changes since v2.1.5.0.)

### New Features

- Optional ISO date and time formatting.
- Ledger Cardano app 8 can submit multiple DRep votes in one transaction while app 7 wallets keep their established signing flow.

### Changes

- Terms documents can be accepted while reading.
- Pool chooser shows the current delegation.
- Pending transactions stay sorted and removable.
- Trezor verifies the connected wallet before signing.
- Single-choice explorer links open without prompts.
- Mobile visitors see app-store download buttons.
- Fiat prices stay hidden outside Cardano mainnet.

### Fixes

- Legacy version one wallet backups import again.
- SteelSwap orders can be cancelled.
- Fixed transaction input resolution on pasting cbor for singing.
- Partial UTxO resolution no longer loses inputs.
- UTC and Bosnian date formatting corrected.
- Mobile CIP-99 claims now work reliably.
- Imported mobile wallets synchronize immediately.
- Mobile feature-gated menus appear immediately.

> - ✓ available - eternl.io
> - ✓ available - beta.eternl.io
> - ✓ available - Eternl Extension
> - submitted - Eternl Beta Extension
> - submitted - Android app
> - submitted - iOS app

## v2.1.5.0

Released 10.07.2026
(Changes since v2.1.4.1)

### Ledger Signing Hotfix

- Fixed ordinary Send transactions being rejected during Ledger signing with Tx missing resolved input UTxO lists.

---

> - ✓ available - eternl.io
> - ✓ available - beta.eternl.io
> - ✓ available - Eternl Extension
> - ✓ available - Eternl Beta Extension
> - ✓ available - Android app
> - ✓ submitted - iOS app

## v2.1.4.1

Released 09.07.2026:
(Changes since v2.1.3.3)

### New Features

### Explorer Choice

- Added a first-run blockchain explorer picker for explorer links.
- Added per-network explorer-choice confirmation storage in eternl-core.
- Added support for choosing an explorer for one link type or applying the same provider to all compatible link types.
- Updated explorer links so unconfirmed explorer types prompt the user before opening the link.
- Updated Explorer settings to reflect the explicit choice flow instead of silently persisting defaults.

### Wallet Safety

- Added a mnemonic wallet warning for seed-phrase wallets holding more than the USD threshold.
- Added a warning banner to wallet cards and compact wallet list rows.
- Added a security warning modal with options to hide the warning for the current wallet or for all wallets.

### Eternl Hub

- Allowed wallet-to-wallet Hub connections to be created without selecting or sharing a wallet.
- Updated empty-wallet transfer handling so a new paired instance returns to the add-wallet setup flow instead of timing out.

### Governance Vote Drafts

- Added selection checkboxes for stored vote drafts so users can submit only selected pending votes.
- Added a clear action for stored vote drafts.
- Updated standalone vote creation so it submits the current vote draft instead of every pending vote draft by default.

### Reporting V2 (work in progress)

- Added the Reporting V2 reports workspace with dedicated Reports, Ledger, DATEV, Raw Data, and Settings areas.
- Added DATEV export generation for accounting periods, including booking CSV output, SuSa-style summaries, and account-sheet PDF exports.
- Added ledger snapshot generation, account projection, report-file management, and export settings for entity/year-specific reporting workspaces.
- Added Kraken trade ingestion and normalization for Reporting V2 projections.
- Added legacy report migration helpers so older reporting artifacts can be incorporated into the new workspace layout.
- Added reward-history download support and reward-history workspace files.
- Added account-list and account-settings UI for Reporting V2 so accounts can be reviewed and configured inside the reporting flow.
- Made the Reporting V2 navigation toggle persistent through local storage while the feature remains beta-gated.

---

### Fixes

- Fixed dApp-supplied Conway transaction signing where witness-set merging could change the signed transaction body hash.
- Fixed multi-transaction signTx sessions where later transactions depended on outputs from earlier session transactions.
- Fixed Hub connection-only pairing so sharing zero wallets is a valid transfer state.
- Fixed fresh paired instances returning to setup when no wallets are shared.
- Fixed governance action display when the vote references an action that is not available in the local action list.
- Fixed missing governance action metadata in the signTx popup.
- Fixed pending vote submission so selected vote drafts can be submitted without unintentionally including unrelated drafts.

---

### Improvements

- Signing and DApp transactions
- Fixed the voting.cardanofoundation.org signing path by preserving transaction body hashes when witness-set signatures are added.
- Added session UTxO hydration for signTx batches, so later transactions in the same signing session can resolve outputs created by earlier session transactions.
- Improved Keystone hash-signing finalization by carrying the device transaction hash through the signed-transaction result.
- Improved vote-draft submission requests so the send page can receive a targeted governance action list.

---

> - ✓ available - eternl.io
> - ✓ available - beta.eternl.io
> - ✓ available - Eternl Extension
> - not submitted - Eternl Beta Extension
> - not submitted - Android app
> - not submitted - iOS app

## v2.1.3.3

Released - 01.07.2026
(Changes since v2.1.1.0)

### New Features

- HTML NFT and media viewing
- Added a live HTML NFT viewer in asset details.
- Added a sandboxed browser-extension page for rendering HTML NFTs safely.
- Added a dedicated Media tab in asset details, with fullscreen option.
- Improved media source detection, metadata parsing, and media player behavior for images, music, and HTML-backed assets.

### Browser extension CIP-30 reliability

- Added browser-extension health checks for service worker, content script, DOM script, and offscreen page connectivity.
- Added reinjection and readiness handling for content/DOM script communication.
- Extended user input request lifetime for signTx and signData to 5 minutes.
- Added pending transaction submission handling through the offscreen page.
- Fixed auto-submit settings in the extension signTx popup.

### Eternl Hub

- Adjusted the Hub wallet sharing toggle placement.
- Improved basic-mode Hub connection handling.
- Added remote-sign device selection improvements so the signTx flow can choose the intended paired device more clearly.

### Developer tools

- Added developer mode support and a DevTools visual-effects benchmark page.
- Added a developer badge and related home/theme setting support.
- Expanded glass/theme surface styling used by the visual effects benchmark.

---

### Improvements

### Signing and diagnostics

- Added a signer credential hint when a transaction hash mismatch occurs, so the UI can show which device has signed.
- Added return-witness-set helpers and tests for CIP-30 signing flows.
- Added more verbose CIP-30 logging.
- Added hardware wallet firmware metadata plus request/response payloads to the signing debug download.
- Improved CIP-30 signTx status overlay and debug download behavior.
- Added license app ID handling and Apple license flow adjustments.
- Prevented test networks from starting Pro purchase flows.
- Added toast notifications when license server requests fail.

### DApp account and sync readiness

- Tightened dApp account readiness in eternl-core so offscreen account exposure waits for loaded UTxOs.
- Added CIP-30 refresh waiting for fresh or loaded account UTxOs before UTxO-sensitive methods continue.
- Fixed the dApp account availability flag in the offscreen page.
- Fixed offscreen sync/isSyncLeader handling.
- Added a dApp browser bridge helper for improved external account and bridge diagnostics.

### Balance and transaction cache behavior

- Fixed a balance calculation issue where pending transactions already marked on-chain could still add to balances.
- Hid expired signed transactions from the submit-ready list while keeping invalid transactions available for review.
- Added a pending-transaction remove button on the send page.
- Added pending transaction timestamps so consumers can delay manual removal of newly submitted pending transactions.
- Added package-level filtering so transaction builds ignore UTxO candidates already consumed by cached submitted, pending, or on-chain transactions.
- Preserved fixed transaction CBOR during witness-only mutations so CIP-30 signing keeps incoming witness-set encoding details.
- Fixed reward withdrawal input selection when withdrawals cover the requested lovelace but a real UTxO input is still required, including token-only input scenarios.

### Address book

- Repaired existing IndexedDB address book databases when the address book store or networkId index is missing.
- Cleared stale cached address book DB handles after transaction setup failures.

### Fixes

- Fixed extension CIP-30 connection health checks and script readiness.
- Fixed pending transaction submission through the offscreen page.
- Fixed dApp account exposure when UTxOs have not loaded yet.
- Fixed offscreen sync-leader behavior during dApp account sync.
- Fixed transaction balance inflation from already-synced pending transactions.
- Fixed expired signed transaction handling on the send page.
- Fixed pending transaction removal timing by tracking when transactions enter the pending list.
- Fixed withdrawal transaction building when all selected inputs contain tokens.
- Fixed transaction hash mismatch diagnostics to identify the signing wallet.
- Fixed fixed-transaction witness-set merging again so witness-only updates do not normalize away caller-provided CBOR details.
- Fixed address book IndexedDB upgrade/repair edge cases.
- Fixed fresh-app Eternl backup imports that include multi-sig data.
- Fixed resource generation for the HTML/media viewer.
- Fixed Pro purchase availability on test networks.
- Fixed license server failures being silent by surfacing toast notifications.

---

> - ✓ available - eternl.io
> - ✓ available - beta.eternl.io
> - ✓ available - Eternl Extension
> - ✓ available - Eternl Beta Extension
> - ✓ available - Android app
> - ✓ available - iOS app

---

## v2.1.2.0

Released - 27.06.2026:

### Browser extension connection handling

- Added a health check and recovery attempts for lost dApp connections.
- Added logging for further investigations why some users report lost dApp connections.

> - not submitted - eternl.io
> - not submitted - beta.eternl.io
> - ✓ available - Eternl Extension
> - not submitted - Eternl Beta Extension
> - not submitted - Android app
> - not submitted - iOS app

---

## v2.1.1.0

Released - 26.06.2026

### New Features

- Send page and transaction handling
- Added visible "building" transaction items while send-page transactions are being built.
- Added delete buttons for transactions shown in send-page transaction lists.
- Added support for importing transaction CBOR as a Transaction option.
- Improved MAX and max coin calculations for large, asset-heavy accounts and multiple-output transactions.
- Bound account Smart Asset Management settings into the send-page transaction options.
- Improved DRep and pool chooser rendering in the send flow.

### Governance and DRep flows

- Added an "Update DRep compensation" transaction option.
- Reworked the DRep vote list so vote modals hydrate from on-chain data first, local draft data second, - and default not-voted state last.
- Removed the old governance voting system and old vote modal flow.
- Added smaller DRep display cards used by send/governance transaction sections.

### Address book import

- Added address book import support for Eternl backups.
- Added address badges to address book entries and receive-list entries.
- Removed the address-book verify-address button.
- Preserved and updated existing address book IndexedDB records after upgrading from legacy Dexie-backed storage.

---

### Improvements

- Transaction building and signing
- Preserved external transaction CBOR witness-set structure when signing, caching, and submitting fixed transactions.
- Added raw CBOR witness-set merge support in @eternl/cbor so vkey/bootstrap witnesses can be injected without re-encoding redeemers, datums, scripts, transaction body, or auxiliary data.
- Improved script integrity hash diagnostics and validation for decoded transactions with Plutus witness datums.
- Improved partial UTxO collection for asset-heavy wallets with Smart Asset Management both enabled and disabled.
- Improved collect-UTxO max-size checks by using signed transaction size estimates and trimming oversized builds.

### Hardware wallets

- Fixed a Ledger CIP-30 signTx transaction-hash mismatch.
- Applied the same signing-path fix to OneKey.
- Updated Trezor integration for Trezor Suite 26.6.1 pairing changes.
- Fixed signTx popup countdown behavior.

### App reset, cache reset, and storage cleanup

- Fixed app reset and cache reset settings.
- Added explicit reset helpers for local IndexedDB state, including Hub data, governance proposal/vote drafts, JPG Store recovery scans, translations, TOS acceptance, transaction notes, entity lists, guard recovery data, and stored transaction cache data.
- Improved Hub reset cleanup through local Hub IndexedDB cleanup.

### UI polish

- Replaced transaction remove badges with clearer footer buttons.
- Added more obvious buttons in affected transaction and modal surfaces.
- Fine-tuned asset list sizes and SignTxConfirm checkbox/open-button layout.
- Fixed autofocus behavior during modal animations so input focus no longer shifts sliding modal containers.
- Applied the full selected theme earlier during load.
- Fixed seed phrase input handling (4 characters + Enter + autofocus next input field).
- Fixed wallet delete button behavior.
- Fixed AccountName handling.

### Transaction list behavior

- Show pending transactions only for the selected account in transaction lists.
- Force account sync once a pending transaction is registered on-chain.
- Improved pending transaction cache handling after on-chain registration.

> - ✓ available - [eternl.io](https://eternl.io)
> - ✓ available - [beta.eternl.io](https://beta.eternl.io)
> - ✓ available - Eternl Extension
> - ✓ available - Eternl Beta Extension
> - ✓ available - Android app
> - submitted - iOS app

---

## v2.1.0.72

Released - 23.06.2026

### New Features

### Eternl Hub - connect your wallets across devices

- Pair Eternl instances across devices (browser, mobile) with a simple PIN - no keys ever leave your device.
- Sign on another device: when a paired device is online, a transaction can be signed remotely from the signing window.
- Connect dApps through the Hub, with a clear consent screen showing exactly what a dApp may access - grant or deny per connection, remembered for next time.
- Live connection status (offline / awaiting / connected) for every paired device and dApp, with reliable detection when the other device goes to background or closes.
- Up to 10 pairings; wallet-to-wallet pairing is a Pro feature. Resetting the app cleanly notifies and removes all pairings.

### Eternl Pro

- New Pro plans with an upgrade flow inside the app and a Pro badge wherever premium features appear.
- Pro features include wallet-to-wallet Hub pairing, advanced search, the Bridges page, and advanced governance tools.
- A mainnet Pro license also unlocks Pro on testnets.
- Seat management for team/business plans.

### Global Search

- Search your entire wallet from one bar: wallets, accounts, assets, transactions, addresses, DReps, governance proposals - even settings, jumping straight to the right panel.
- Smart result details: why a transaction matched, highlighted terms, and quoted-phrase search.

### Entities - organize your wallets

- Group wallets into named profiles (e.g. "Personal", "Business").
- Wallet list, groups, and last-used account are remembered per entity; themes can differ per entity.
- Existing wallets are automatically placed into a default "Personal" entity.

### Themes

- Select one of three themes: Classic, Standard, Monochrome.
- Each entity can set its own theme.
More to come...

### Bridges - USDCx to Ethereum (Pro)

- New Bridges page with USDCx Cardano → Ethereum support.
- Guided bridge flow with recipient address validation and a history view showing progress until finality, plus a manual recovery option for edge cases.

### Governance & DRep

- Submit all pending votes in a single transaction.
- Create and submit on-chain governance action proposals directly from the wallet.
- New treasury donation transaction type.
- Smarter reward withdrawals: if your DRep delegation is missing or inactive, the wallet can automatically add an abstain delegation (or the needed prerequisite transaction) so withdrawals never get blocked.
- Stake key registration without delegation as a standalone option.
- DRep re-registration prefills your previous metadata; redesigned Votes section with filtering; resizable proposal viewer.
- All-new voting flow, with drafts, metadata pinning and validation, sign as author or vote with no metadata, all-in-one.
- All-new Votes section as a DRep. See a compact list of your votes with filter and status.
- Improved metadata rendering for proposals, in-app reference documents view.

### Redesigned Send page

- Select multiple accounts to fund a single transaction, and choose which account receives the change.
- Collect/consolidate UTxOs from all selected accounts in one go.
- Token fragmentation tools: consolidate or split token UTxOs.
- Withdraw rewards from all selected accounts in one transaction.
- Custom transaction TTL is back.
- Transactions are now built in the background - the app stays responsive even for complex builds.
- We removed WASM CSL and replaced it with our own CBOR library in TypeScript

### Developer tools

- New draggable DevTools panel: address/credential converters, asset inspector, UTxO explorer, transaction viewer, and signing utilities and more.

---

### Improvements

#### Hardware wallets

- Ledger, OneKey, Trezor Safe 7 with Bluetooth on mobile.
- OneKey now uses WebUSB on desktop (no more OneKey Bridge).
- On-device address verification with clear success/error feedback.

#### Transaction viewer

- Draggable and resizable details window.
- New Raw, Script, and Certificates views; governance votes and treasury withdrawals displayed correctly.
- Attach custom notes/metadata to any transaction; nicer metadata display.
- Submit errors are shown directly in the viewer.

#### Wallet management & backup

- Drag-and-drop ordering of wallets and groups, preserved across backup export/import.
- Backups now include Entities; importing legacy v2.0.x backups is supported.

#### dApp connections (CIP-30)

- Unified consent screen for browser-extension and Hub dApp connections.
- More accurate UTxO reporting to dApps and various signing-flow fixes.

#### Settings

- Reorganized into logical sections, fully searchable.
- "Clear cache" now genuinely clears caches while keeping your settings intact.

#### Sync & stability

- First wallet sync no longer freezes the interface; sync progress is displayed more accurately.
- Wallet restore runs in the background - no more UI freeze during key derivation.

#### Staking

- Reward history visible from the start of staking; warnings for unmet pledge and oversaturated pools.
- Build delegation transactions on the send page, including DRep delegation in a single transaction.

#### General

- Draggable modals, can be attached left, right, bottom, detached.
- Price of day data on transactions are now accurate.

#### All-in-one Data Export / Import

- Wallets
- Application Settings
- Address Book
- Transaction Notes
- Notifications
- Entities
- Password protected

#### Other

- Mnemonic verification on password reset; selectable recovery-phrase length on restore.
- Eternl logo embedded in QR codes.
- ADA price chart with improved data source; chart hidden on test networks.
- Terms of Service update without requiring an app release.
- Improved language, number, and currency formatting.
- Reference-script UTxO auto-lock, can be unlocked (made spendable in the settings).

---

#### Changes

- Action Cart removed - the Send button now goes directly to the redesigned Send page instead of the multi-step cart.
- Hub enabled by default - controlled by a settings toggle.
- Faster account discovery using the account stake key.
- Increased account limit per wallet from 30 to 100. (There you go Jenny...)
- Fixed deep-linking (CIP-0013, CIP-0099, CIP-0157, CIP-0158)

---

#### Under the Hood

- Removed the legacy Cardano Serialization Library (CSL) - the heavy WASM library is fully replaced by Eternl's own lightweight libraries, making the app noticeably smaller and faster to load.
- 30+ rounds of startup optimizations: lazy-loading of rarely-used parts, smaller assets, faster boot.
- Heavy work (transaction building, key derivation, search indexing) moved off the main thread for a smoother UI.
- Modernized build tooling and Hub networking stack; hardened dependency supply chain.

---

#### Availability

> - ✓ available - [eternl.io](https://eternl.io)
> - ✓ available - [beta.eternl.io](https://beta.eternl.io)
> - ✓ available - Eternl Extension
> - ✓ available - Eternl Beta Extension
> - ✓ available - Android app
> - submitted - iOS app

---

## v2.1.0.50 (Beta)

released 10.06.2026:

---

### New Features

#### Eternl Hub - connect your wallets across devices

- Pair Eternl instances across devices (browser, mobile) with a simple PIN - no keys ever leave your device.
- Sign on another device: when a paired device is online, a transaction can be signed remotely from the signing window.
- Connect dApps through the Hub, with a clear consent screen showing exactly what a dApp may access - grant or deny per connection, remembered for next time.
- Live connection status (offline / awaiting / connected) for every paired device and dApp, with reliable detection when the other device goes to background or closes.
- Up to 10 pairings; wallet-to-wallet pairing is a Pro feature. Resetting the app cleanly notifies and removes all pairings.

#### Eternl Pro

- New Pro plans with an upgrade flow inside the app and a Pro badge wherever premium features appear.
- Pro features include wallet-to-wallet Hub pairing, advanced search, the Bridges page, and advanced governance tools.
- A mainnet Pro license also unlocks Pro on testnets.
- Seat management for team/business plans.
  
#### Global Search

- Search your entire wallet from one bar: wallets, accounts, assets, transactions, addresses, DReps, governance proposals - even settings, jumping straight to the right panel.
- Smart result details: why a transaction matched, highlighted terms, and quoted-phrase search.

#### #Entities - organize your wallets

- Group wallets into named profiles (e.g. "Personal", "Business").
- Wallet list, groups, and last-used account are remembered per entity; themes can differ per entity.
- Existing wallets are automatically placed into a default "Personal" entity.

#### Themes

- Select one of three themes: Classic, Standard, Monochrome.
- Each entity can set its own theme.
More to come...

#### Bridges - USDCx to Ethereum (Pro)

- New Bridges page with USDCx Cardano → Ethereum support.
- Guided bridge flow with recipient address validation and a history view showing progress until finality, plus a manual recovery option for edge cases.

#### Governance & DRep

- Submit all pending votes in a single transaction.
- Create and submit on-chain governance action proposals directly from the wallet.
- New treasury donation transaction type.
- Smarter reward withdrawals: if your DRep delegation is missing or inactive, the wallet can automatically add an abstain delegation (or the needed prerequisite transaction) so withdrawals never get blocked.
- Stake key registration without delegation as a standalone option.
- DRep re-registration prefills your previous metadata; redesigned Votes section with filtering; resizable proposal viewer.
- All-new voting flow, with drafts, metadata pinning and validation, sign as author or vote with no metadata, all-in-one.
- All-new Votes section as a DRep. See a compact list of your votes with filter and status.
- Improved metadata rendering for proposals, in-app reference documents view.

#### Redesigned Send page

- Select multiple accounts to fund a single transaction, and choose which account receives the change.
- Collect/consolidate UTxOs from all selected accounts in one go.
- Token fragmentation tools: consolidate or split token UTxOs.
- Withdraw rewards from all selected accounts in one transaction.
- Custom transaction TTL is back.
- Transactions are now built in the background - the app stays responsive even for complex builds.
- We removed WASM CSL and replaced it with our own CBOR library in TypeScript

#### Developer tools

- New draggable DevTools panel: address/credential converters, asset inspector, UTxO explorer, transaction viewer, and signing utilities and more

---

### Improvements

#### Hardware wallets

- Ledger Bluetooth on mobile.
- OneKey now uses WebUSB on desktop (no more OneKey Bridge) and Bluetooth on mobile.
- On-device address verification with clear success/error feedback.

#### Transaction viewer

- Draggable and resizable details window.
- New Raw, Script, and Certificates views; governance votes and treasury withdrawals displayed correctly.
- Attach custom notes/metadata to any transaction; nicer metadata display.
- Submit errors are shown directly in the viewer.

#### Wallet management & backup

- Drag-and-drop ordering of wallets and groups, preserved across backup export/import.
- Backups now include Entities; importing legacy v2.0.x backups is supported.

#### dApp connections (CIP-30)

- Unified consent screen for browser-extension and Hub dApp connections.
- More accurate UTxO reporting to dApps and various signing-flow fixes.

#### Settings

- Reorganized into logical sections, fully searchable.
- "Clear cache" now genuinely clears caches while keeping your settings intact.

#### Sync & stability

- First wallet sync no longer freezes the interface; sync progress is displayed more accurately.
- Wallet restore runs in the background - no more UI freeze during key derivation.

#### Staking

- Reward history visible from the start of staking; warnings for unmet pledge and oversaturated pools.
- Build delegation transactions on the send page, including DRep delegation in a single transaction.

#### General

- Draggable modals, can be attached left, right, bottom, detached.
- Price of day data on transactions are now accurate.

#### All-in-one Data Export / Import

- Wallets
- Application Settings
- Address Book
- Transaction Notes
- Notifications
- Entities
- Password protected

#### Other

- Mnemonic verification on password reset; selectable recovery-phrase length on restore.
- Eternl logo embedded in QR codes.
- ADA price chart with improved data source; chart hidden on test networks.
- Terms of Service update without requiring an app release.
- Improved language, number, and currency formatting.
- Reference-script UTxO auto-lock, can be unlocked (made spendable in the settings).

---

### Changes

- Action Cart removed - the Send button now goes directly to the redesigned Send page instead of the multi-step cart.
- Hub enabled by default - controlled by a settings toggle.
- Faster account discovery using the account stake key.
- Increased account limit per wallet from 30 to 100. (There you go Jenny...)
- Fixed deep-linking (CIP-0013, CIP-0099, CIP-0157, CIP-0158)

---

### Under the Hood

- Removed the legacy Cardano Serialization Library (CSL) - the heavy WASM library is fully replaced by Eternl's own lightweight libraries, making the app noticeably smaller and faster to load.
- 30+ rounds of startup optimizations: lazy-loading of rarely-used parts, smaller assets, faster boot.
- Heavy work (transaction building, key derivation, search indexing) moved off the main thread for a smoother UI.
- Modernized build tooling and Hub networking stack; hardened dependency supply chain.

---

### Availability

+ ![Cross or unavailable icon: not submitted](/assets/icons/CheckmarkCircle02.svg) not submitted - eternl.io 
+ ![Check mark icon: available](/assets/icons/CheckmarkCircle02.svg) available - beta.eternl.io
+ ![Cross or unavailable icon: not submitted](/assets/icons/CheckmarkCircle02.svg) not submitted - Eternl Extension
+ ![Check mark icon: available](/assets/icons/CheckmarkCircle02.svg) available - Eternl Beta Extension
+ ![Cross or unavailable icon: not submitted](/assets/icons/CheckmarkCircle02.svg) not submitted - Android app
+ ![Cross or unavailable icon: not submitted](/assets/icons/CheckmarkCircle02.svg) not submitted - iOS app

---

## v2.0.16.0

released 16.12.2025

### Changed

+ Updated second checkbox text on the ToS acceptance overlay to read: "I agree to the immediate start of the service and acknowledge that I waive my 14-day cooling-off period (for the ToS)."

### Fixed

+ Signing with spending password: Shift key not working properly.

Thanks to @stakepool_ for reporting it.

### Availability

+ ![Check](/assets/icons/CheckmarkCircle02.svg) available - eternl.io
+ ![Check](/assets/icons/CheckmarkCircle02.svg) available - beta.eternl.io
+ ![Check](/assets/icons/CheckmarkCircle02.svg) available - Eternl Extension
+ ![Check](/assets/icons/CheckmarkCircle02.svg) not submitted - Eternl Beta Extension
+ ![Check](/assets/icons/CheckmarkCircle02.svg) pending - Android app
+ ![Check](/assets/icons/CheckmarkCircle02.svg) pending - iOS app

---

## v2.0.15.0

released 14.12.2025

### Fixed

+ Granting initial dapp access resulting in "account changed" error
+ User slippage setting in MonsterSwap being used to build final transactions
+ Extension popups not opening on multiple screens setups
+ Delegate button not showing when stake pool is retired
+ Cancel orders using minswap aggregator via MonsterSwap
+ Trying to submit a tx after signing with the first account when more accounts need to sign

### Availability

+ ![Check](/assets/icons/CheckmarkCircle02.svg) available - eternl.io
+ ![Check](/assets/icons/CheckmarkCircle02.svg) available - beta.eternl.io
+ ![Check](/assets/icons/CheckmarkCircle02.svg) available - Eternl Extension
+ ![Check](/assets/icons/CheckmarkCircle02.svg) not submitted - Eternl Beta Extension
+ ![Check](/assets/icons/CheckmarkCircle02.svg) submitted - Android app
+ ![Check](/assets/icons/CheckmarkCircle02.svg) submitted - iOS app

## v2.0.14.1

released 29.10.2025

### MonsterSwap

+ Added support for the MinSwap aggregator

### Updated

+ Smart contract badges

### Fixed

+ After submitting a transaction the app didn't switch to the transaction list
+ Selecting autocomplete wallet group name preventing loading the app
+ Midnight not using an unused address on sm.midnight.gd
+ Dapp Browser with a url /path opening without the path after app restart
+ Optimized Multi-Sig backend (sharing of partially signed transactions)
+ Import issue with custom Multi-Sig scripts (e.g. Summon Platform scripts)

### Availability

+ ![Check](/assets/icons/CheckmarkCircle02.svg) available - eternl.io
+ ![Check](/assets/icons/CheckmarkCircle02.svg) available - beta.eternl.io
+ ![Check](/assets/icons/CheckmarkCircle02.svg) available - Eternl Extension
+ ![Check](/assets/icons/CheckmarkCircle02.svg) available - Eternl Beta Extension
+ ![Check](/assets/icons/CheckmarkCircle02.svg) not submitted - Android app
+ ![Check](/assets/icons/CheckmarkCircle02.svg) not submitted - iOS app

FYI: Mobile apps won't be updated until next week or next release

## v2.0.13.4

released 15.10.2025

### Added

+ Tx Viewer: "Show Details" will reveal "Spent by" on outputs, navigate to that transaction through the context menu, similar to inputs.

### Changed

+ Warning/Info for spending refScripts or inline datums in transaction.

### Updated

+ Smart Contract badges (e.g. Strike, CSwap, Splash)
+ Trezor signData support (device firmware isn't available yet to the general public)
+ OneKey SDK

### Fixed

+ Addressbook handling.
+ Transaction building for cases: 2 UTxOs, Send All, fee was deducted, when it was already covered.
+ DRep status/info when de-registered
+ Account DRep delegation status; When the DRep de-registered, the previous delegation was considered instead.
+ Trezor: Staking pool update transactions
+ Transaction date filter

---

#### Availability

+ ![Check mark icon: available](/assets/icons/CheckmarkCircle02.svg) available - eternl.io
+ ![Check mark icon: available](/assets/icons/CheckmarkCircle02.svg) available - beta.eternl.io
+ ![Check mark icon: available](/assets/icons/CheckmarkCircle02.svg) available - Eternl Extension
+ ![Check mark icon: available](/assets/icons/CheckmarkCircle02.svg) available - Eternl Beta Extension
+ ![Cross or unavailable icon: not submitted](/assets/icons/CheckmarkCircle02.svg) not submitted - Android app
+ ![Cross or unavailable icon: not submitted](/assets/icons/CheckmarkCircle02.svg) not submitted - iOS app

## v2.0.12.5

released 04.09.2025

### Midnight Glacier Drop

+ Trezor: Claim your $NIGHT tokens using the "NULL Transaction signing" method.

### Backend

+ Translations are now their own microservice decoupeling them from the syncing backend.

### Send Page

+ Address input is now an auto-complete input field: Enter wallet names or address book labels to quickly select your own or stored wallets/accounts.
+ Put "Select account", "Select from addressbook" and "QR code" to a context menu.
+ Added the option to add inline datums and RefScripts to an output on the send page.
+ Added warnings when spending UTxOs with attached datums or RefScripts.
+ IMPORTANT: If you want to not spend UTxOs with datums or RefScripts, make sure to lock them on the UTxO List page.

### Changed

+ Support to allow signing of transactions with unknown inputs and expired TTL (added warnings).
+ Asset filter: Use ; to filter for multiple assets at once, e.g. "tappy4278; tappy3709". Hit ENTER to lock in those assets and search for additional assets.
+ Added treasury withdrawals to the rewards chart.
+ Improved OneKey hardware wallet support.
+ Added more details about withdrawal and parameter governance actions.
+ Added warning to pool deletation, if please isn't met or low ROS.
+ Changed account public key export to acct\_xvk1 only, but also added wallet multi-sig acct\_shared\_xvk1.
+ Added filter and pagination for Ada Handles on the Account Name setting.
+ Added a source for token registry data.

### Fixed

+ Delegate button, if delegated to a retired pool.
+ Custom submit endpoints returning status other than 200.
+ Minor number formatter issues.
+ SAM mode: Put a custom SAM address as first address returned by getUsedAddresses().
+ Some tx building issues after removing previously added assets.
+ DRep card (with no available data) in tx viewer.

### Availability

+ ![Check](/assets/icons/CheckmarkCircle02.svg) eternl.io: not submitted
+ ![Check](/assets/icons/CheckmarkCircle02.svg) available - beta.eternl.io
+ ![Check](/assets/icons/CheckmarkCircle02.svg) Eternl extension: not submitted
+ ![Check](/assets/icons/CheckmarkCircle02.svg) Eternl Beta ext: awaiting approval
+ ![Check](/assets/icons/CheckmarkCircle02.svg) Android: not submitted
+ ![Check](/assets/icons/CheckmarkCircle02.svg) iOS: not submitted

## v2.0.11.2

released 06.08.2025

### Midnight Glacier Drop

+ Trezor: Claim your $NIGHT tokens using the "NULL Transaction signing" method.

### Backend

+ Translations are now their own microservice decoupeling them from the syncing backend.

### Send Page

+ Address input is now an auto-complete input field: Enter wallet names or address book labels to quickly select your own or stored wallets/accounts.
+ Put "Select account", "Select from addressbook" and "QR code" to a context menu.
+ Added the option to add inline datums and RefScripts to an output on the send page.
+ Added warnings when spending UTxOs with attached datums or RefScripts.
+ IMPORTANT: If you want to not spend UTxOs with datums or RefScripts, make sure to lock them on the UTxO List page.

### Changed

+ Support to allow signing of transactions with unknown inputs and expired TTL (added warnings).
+ Asset filter: Use ; to filter for multiple assets at once, e.g. "tappy4278; tappy3709". Hit ENTER to lock in those assets and search for additional assets.
+ Added treasury withdrawals to the rewards chart.
+ Improved OneKey hardware wallet support.
+ Added more details about withdrawal and parameter governance actions.
+ Added warning to pool deletation, if please isn't met or low ROS.
+ Changed account public key export to acct\_xvk1 only, but also added wallet multi-sig acct\_shared\_xvk1.
+ Added filter and pagination for Ada Handles on the Account Name setting.
+ Added a source for token registry data.

### Fixed

+ Delegate button, if delegated to a retired pool.
+ Custom submit endpoints returning status other than 200.
+ Minor number formatter issues.
+ SAM mode: Put a custom SAM address as first address returned by getUsedAddresses().
+ Some tx building issues after removing previously added assets.
+ DRep card (with no available data) in tx viewer.

### Availability

+ ![Check](/assets/icons/CheckmarkCircle02.svg) eternl.io: - not submitted
+ ![Check](/assets/icons/CheckmarkCircle02.svg) available - beta.eternl.io
+ ![Check](/assets/icons/CheckmarkCircle02.svg) Eternl extension: - not submitted
+ ![Check](/assets/icons/CheckmarkCircle02.svg) Eternl Beta ext: - awaiting approval
+ ![Check](/assets/icons/CheckmarkCircle02.svg) Android: - not submitted
+ ![Check](/assets/icons/CheckmarkCircle02.svg) iOS: - not submitted

## v2.0.10.5

Released 05.08.2025

### Governance

Bulk voting (first iteration) on proposals is here. DReps can now prepare their votes and cast them in a single transaction.

For DReps using Ledger devices, you can only cast a single vote per transaction. As a workaround, you could get a Keystone device, enter your Ledger seed phrase, change derivation on the Keystone device to Ledger and use that to cast all your votes in a single transaction.

### Web URIs

Eternl now supports URLs in the form of web+cardano://

This includes CIP-0013, CIP-0099, CIP-0157, CIP-0158

Simple payment requests, POO claims, advanced payment requests (prefilling the Send page with values for ADA, token, and comments) and opening the DApp Browser with a given URL. You can try it out using the new QR-Scanner option in the header or main menu.

### Apex Fusion

+ Added support for the new Vector testnet.

<mark style="color:$info;">Please note: AF uses the same address prefix on Prime mainnet and Vector testnet (same as Cardano mainnet).</mark>

### Added

+ Ada Handle resolution of decentralized minted handles (DeMi)
+ Failed transaction status (very rare on-chain)
+ Export/Import wallet as QR code: makes it easy to transfer wallets from one device to another, e.g. from Desktop to mobile. Keep in mind, that for 'hot wallets' the encrypted (by spending password) private key is also shared.
+ Added CSwap to MonsterSwap
+ Added a bottom banner to get more user participation for governance.

### Changed

+ Transaction list filter: Enter a token name (hit ENTER), enter another token name (hit ENTER) to filter for multiple tokens at the same time.
+ Added context menus where we had multiple options, e.g. copy address
+ Added hardware device info to debug export
+ Trezor v9.6.2
+ Updated Catalyst info page
+ Forced DApp Account setting now prominently visible on accounts and wallets.
+ Forced DApp Accouned can now be set in the three dot context menu.

### iOS

+ DApp Browser entries removed. User need to enter the URLs themselfes.

### Fixed

+ Decimal settings applied globally
+ Catalyst registration
+ \[object Object] in notifications where it should read 'ADA'.
+ Wayland X11 multiple screens popup
+ GrapheneOS added missing \[meta-data] tag
+ Pin on mobile (biometrics)
+ Transaction viewer on utxo list
+ UI issues on multi-sig creation

### Availability

+ ![Check](/assets/icons/CheckmarkCircle02.svg) eternl.io: available
+ ![Check](/assets/icons/CheckmarkCircle02.svg) beta.eternl.io: available
+ ![Check](/assets/icons/CheckmarkCircle02.svg) Eternl extension: submitted, awaiting approval
+ ![Check](/assets/icons/CheckmarkCircle02.svg) Eternl Beta ext: not submitted
+ ![Check](/assets/icons/CheckmarkCircle02.svg) Android: not submitted
+ ![Check](/assets/icons/CheckmarkCircle02.svg) iOS: not submitted

## v2.0.9

Released 26.06.2025&#x20;

Eternl Beta published to Chrome Webstore - beta.eternl.io is up-to-date

SidePanels have too many issues, we are going back to popups for dapp interactions.

### Multi-Sig

+ advanced script creation using a node graph
+ page to see the script details
+ improved Multi-Sig wallet import, including exports from Roundtable and raw native script cbor / CSL json
+ optional encrypted metadata for the on-chain wallet registration

### Added

+ wallet list (switch on in Pro Mode settings)
+ various TxViewer additions and fixes
+ Addressbook search
+ Bulk export of wallets (see App Settings)
+ Pool certs support for HW owner.

### Changed

+ Switching from SidePanel to popups for dapp connections
+ DApp Browser entries now load from the repository again
+ Disablec Beta welcome message modal

### Fixed

+ Address pasting (now trims new lines and spaces properly)
+ App PIN/password can be any string now (not limited to 4 digits)
+ Redirect after PIN entry
+ account ADA Handle on send page
+ locale number formating
+ issues with layout/ui
+ translations

Eternl Update v2.0.9 beta

## v2.0.8

released 30.04.2025

### Added

+ DRep key for CLI wallet
+ Governance information in tx details

### Changed

+ FileUpload is clickable
+ separate mint/burn tx details
+ load language files from backend
+ hide 0 ADA smart contract withdrawal badge

### Fixed

+ asset policy search in tx history
+ drep list sorting
+ Android bottom navigation padding
+ biometrics can be disabled
+ compact decimal numbers
+ return valid empty witness set instead of empty string
+ next unused address in non SAM
+ issues with layout/ui
+ issues with hw wallet
+ translations (coin names ADA vs APEX)

Eternl Update v2.0.8

## v2.0.7

released 17.04.2025

### Added

+ Added back the submit button on pending tx, if Eternl doesn't know whether a tx was submitted or not
+ Allow expired tx signing through cip-30 for fake login signData replacement
+ TxViewer, under e.g. /txviewer/mainnet/

### Fixed

+ DRep multi-sig registration
+ issues with layout/ui
+ issues with multi-sig + hw wallets
+ translations

Eternl Update v2.0.7

## v2.0.6

released 12.04.2025

### Added

+ CSV export for transactions (click "more")
+ DApp Browser entries: TapTools, Wingriders
+ DApp connector button (see Pro Mode settings)

### Fixed

+ issues/workarounds with sidepanel connection
+ issues with layout
+ translations
+ MonsterSwap cancel logic

Eternl Update v2.0.6

## v2.0.5

> Eternl v2 is here!
released 08.04.2025

### Highlights

+ All new UI!
+ 30+ languages, e.g. Arabic, Bengali, Chinese, French, Hindi, Japanese, Russian, Spanish, and Vietnamese and many more
+ MonsterSwap (aggregator or aggregators, including SteelSwap and DexHunter)
+ Portfolio overview
+ Multi-Sig wallet support, including on-chain wallet registration and transaction sharing - (advanced script creation follows soon)
+ Enhanced Ada Handle functionality
+ OneKey hardware wallet support
+ Simplified Catalyst secion

We thank the Cardano community for their unwavering support and valuable feedback.

This update reflects our commitment to quality and user-focused development.

And this is just the beginning. Eternl v2 now stands on a solid foundation for continuous improvement.

Eternl Update v2.0.5

## v1.12.20.1

released 18.12.2024

### Changed

+ Added: CSL v13.2.0 lib
+ Loading CSL dynamically for each network, v13.2 for already forked networks and 12.1.1 for mainnet and AF.
+ Better handing of errors of aggregator apis.
+ DApp Browser now trys to re-establish the connection with a dapp that redirects/reloads the entire embedded page. Since that behavior is not recommended, this might fails still.
+ Governance page has more info and links to various external sites
+ Added tempo.vote to the DApp Browser
+ Removed in-wallet swap on iOS app, because of Apple blocking the update for the hard fork

### Fixed

+ Ledger/Trezor building of conway tx
+ Apex Fusion minUtxoValue
+ Initial tx hash load (was removing tx of past 1 hour)
+ Wrong local storage value (switching between v1 and v2)
+ Workers not asking for a new backend server every 5 minutes

### Misc

+ Helped finding an issue with the node's ledger code, which resulted in node v10.1.3 to be released

(This changelog includes all changes from 1.12.17 to 1.12.20)

Eternl Update v .1.12.20.1

## v1.12.16

released 15.10.2024

(Available as extension and on eternl.io)

### Changes

+ CIP30: added experimental.getForcedUnusedAddresses() requested by a dApp. Will return an unused address even when Single Address Mode is enabled.
+ Catalyst 500 ADA requirement lowered to 25 ADA (text only, there is not threshold for registration).

### Fixes

+ Fixed: signData with CIP129

Eternl Update v .1.12.16

## v1.12.15

released 10.09.2024

(all apps awaiting approval)

### Fixes

Fixed: drep\_script delegation.

Eternl Update v .1.12.15

## v1.12.14

released 04.09.2024

### Hotfix

+ Fixed: Trezor popup being blocked in the extension

Eternl Update v .1.12.14

## v1.12.13.4

released 04.09.2024

### Fixed

+ Wallet balance reported 0 (edge case in extension)
+ Extension reporting old utxos (no active background sync)
+ Ledger signData: long payloads are now hashed using blake2b224 and signature header set to hashed: true
+ Ledger and Trezor: added Conway transaction cbor flag
+ In-wallet swaps using MuesliSwap

### Changes

+ CSL: updated to v12.1.0-beta.1
+ CMS: Emurgo message library, custom, supports hashed payloads, see PR: https://github.com/Emurgo/message-signing/pull/16
+ CIP105 drepId now shown above CIP129 ids.
+ Added option to de-register as DRep in the wallet settings

Currently available on eternl.io and beta.eternl.io.\
Extension uploaded to the Webstore (awaiting approval)\
iOS and Android apps uploaded to the stores (awaiting approval

Eternl Update v .1.12.13.4

## v1.12.12

released 25.08.2024

(currently only Eternl Beta and beta.eternl.io)

Fixed some smaller issues.

### Fixed

+ signData returning only payment part of a base address in the header
+ signing for Frankenaddress with Ledger
+ Conway requiredSigners handling

### Changes

+ CSL: updated to v12.0.0-beta.9
+ Implemented CIP129 (drep prefixes)
+ Added Apex Fusion Prime and Vector testnets to production version

Eternl Update v .1.12.12

## v1.12.9.4

released 08.08.2024

This release will also be available on iOS and Android.

### Fixed

+ signData implementations for Keystone, Ledger and mnemonic wallets

Eternl Update v .1.12.9.4

---

## v1.12.8.7

released 06.08.2024

This release will also be available on iOS and Android.

### Keystone

+ Added: Catalyst registration
+ Added: signData message signing support
+ Added: Conway support

### Ledger

+ Added: signData message signing support
+ Added: Conway support

### Trezor

+ Added: (limited) Conway support; Trezor will only support delegating to a drep.

### Conway

+ Stake registration certificate with explicit deposit
+ Voting related tx changes

### Other Changes

+ Updated: CSL -> 12.0.0-beta.3
+ Updated: Trezor Connect -> 9.3.0
+ Added: governance info to transaction view
+ Added: failed state for failed smart contract transactions

### Fixed

+ Transaction is\_valid flag from cbor
+ Really large numbers in utxos/tx preview
+ Empty governance page on Preview
+ CSV export date not wrapped in ""
+ Set collateral button shown even when collateral is present

### Apex Fusion

+ Support for current testnets
+ Added vector1\_ and vector\_test1 address prefixes
+ Added Apex currency symbol Â

Eternl Update v .1.12.8.7

---

## v1.12.6

released 26.06.2024

### Added

+ visuals on Tx preview for governance actions
+ webp media type in asset details
+ more provider options for in-wallet swap
+ badge for failed smart contract transactions

### Changed

+ Updated Keystone SDK to v0.7.2
+ Updated Trezor to v9.2.5-beta.1 (including governance voting)

### Fixed

+ DRep validation key length.
+ Partial signing flag taken into account already signed keys
+ Missing Voltaire actions to Ledger signing.

Eternl Update v .1.12.6

## v1.12.5

released 23.05.2024

### Added

Transaction filter (needs complete wallet resync, see Wallet Settings > Wallet Sync):

+ asset finterprints, e.g. asset1m4u92ke6820pkk07m8qmmguye02ewr8g6tezr0
+ comma seperation for addresses and finterprints, e.g. asset1m4u92ke6820pkk07m8qmmguye02ewr8g6tezr0,asset1lgultx63fukjlhsncmwp235pcnh4fh988phh7f

### Changed

+ Disabled persisted data in Brave (not allowed anymore)

### Fixed

+ Rewards mismatch after epoch boundary

#### Browser extension

+ Switching networkId didn't update epoch params.
+ Switching networkId didn't update chain tip.
+ Switching networkId didn't update dappAccount if it was the same seed on both networks.

Eternl Update v .1.12.5

## v1.12.4

released 15.05.2024

### Fixed

+ registering new stake keys
+ visual bug where deposits took inputs into account
+ Ledger: withdrawals of script stake keys
+ Trezor: withdrawals of script stake keys

Eternl Update v .1.12.4

## v1.12.3.17

released 05.05.2024

### Improved

+ Utxo handling for cip30
+ Asset info will refresh by opening the details (removed the manual update button)

### Added

+ More on/off-ramp options (e.g. Transak)
+ Unstoppable Domains: .clay address resolution

### Fixed

+ Input and tx building for very large token amounts
+ Add additional accounts for Keystone
+ getBalance not working for 0 utxos + 1 collateral
+ getBalance excluding minUtxoValue of all tokens (now includes this ADA amount again)
+ Catalyst voting registration
+ Trezor delegation
+ Trezor script bytes on outputs
+ signTx not considering pending outputs
+ Automatic account discovery
+ Infinite loading of data when two eternl tabs were open
+ Localstorage not updating for some global settings
+ In-wallet swap (DexHunter reverse swap)

Eternl Update v .1.12.3.17

## v1.12.3.16 Beta

released 24.04.2024

### Currently Live On

+ Browser extension "Eternl Beta"
+ https://beta.eternl.io/

### Improved

+ UTxO handling for CIP30
+ Asset info will refresh by opening the details (removed the manual update button)

### Added

+ More on/off-ramp options

### Fixed

+ Input and tx building for very large token amounts
+ Add additional accounts for Keystone
+ getBalance not working for 0 utxos + 1 collateral
+ getBalance excluding minUtxoValue of all tokens (now includes this ADA amount again)
+ Catalyst voting registration
+ Trezor delegation
+ Trezor script bytes on outputs
+ signTx not considering pending outputs
+ Automatic account discovery
+ Infinite loading of data when two eternl tabs were open
+ Localstorage not updating for some global settings
+ In-wallet swap (DexHunter reverse swap)

Eternl Update v .1.12.3.16

## v1.12.2

released 27.03.2024

### Fixed

+ Ledger WebUSB connection on Android Chrome
+ Trezor delegation
+ signTx not considering pending outputs
+ Automatic account discovery
+ infinite loading of data when two Eternl tabs were open

Eternl Update v .1.12.2

## v1.12.1

released 25.03.2024

### Changes

+ Ledger: connection type changed from WebUSB to WebHID with fallback WebUSB. Connections now work better on Chromium based browser.
+ Removed the overlay when signing with Ledger to be able to see the actual transaction details.
+ Parsing required\_signers manually to work around dapps which put duplicates in that field

### Fixed

+ Milkomeda transaction metadata missing
+ CSV export button not working
+ Wallet Resync failed when less than 15 seconds passed since the last sync
+ Some syncing edge cases
+ Deleting accounts / wallets
+ tx fee parsing edge case

Eternl Update v .1.12.1

## v1.12.0

released 20.03.2024

+ ### Currently no new iOS/Android app release

### Changes

+ Faster syncing, better performance
+ Eternl Guard: scam warnings
+ Updated SanchoNet support
+ New cip30 connector
+ Lots of fixes and UI updates

And many more internal code changes in preparation for Eternl v2.Eternl Update v .1.12.0

## v1.12.0 Beta

released 10.03.2024

Today, we introduce Eternl Beta, a new browser extension used for testing upcoming features and changes and collecting feedback.

We invite all dApp developers and interested Cardano users to assist in testing v1.12.0 and smoothing out any rough edges.

[Eternl Beta](https://chromewebstore.google.com/detail/eternl-beta/aafgiaaomjbkmgainbdgjpcndnodkajp?hl=de)

### Main Features

+ New CIP30 (dApp connector) implementation. Please help us test it.
+ "Eternl Guard" marks scam tokens in your wallet
+ Improved performance and faster syncing
+ Updated SanchoNet support

## v1.11.18

released 23.12.2023

### Changes

+ Collateral set back to 5 ADA (from 3 ADA) as requested by dapps

### Fixed Issues

+ Spending password reset via pw reset and seed phrase validation

Eternl Update v .1.11.18

## v1.11.17

released 05.12.2023

### Changes

+ Improved submit transaction errors

### Fixed Issues

+ Sync workers connecting to mainnet instead of selected testnet
+ Fee calculation for some Keystone transactions
+ Collateral UTxO state handling
+ Open orders page list
+ Automatic change output splitting

Eternl Update v .1.11.17

## v1.11.15 / 16

released 29.11.2023

### Keystone Hardware Wallet Integration

Eternl now supports the Keystone hardware wallet, enhancing security through QR code communication. Keystone's open-source software allows firmware updates via microSD, enabling offline functionality for heightened security. Consider purchasing your Keystone device through our affiliate link to support our work:\
https://keyst.one/?rfsn=7717950.1c87691\&utm\_source=refersion\&utm\_medium=affiliate\&utm\_campaign=7717950.1c87691

### Dexhunter Integration

Dexhunter has been integrated into Eternl's in-wallet swap feature, complementing Muesliswap. This integration includes Dexhunter's order splitting feature (get more tokens by smaller price impact on liquidity pools).

### Changes

+ Added support for SanchoNet, the governance testnet (excluding governance actions, this will be implemented at a later time).
+ Added quick access links to dApps on the summary page, including direct access to ADAmail and ADA Handle minting within Eternl.
+ Added support for cip30 extensions: cip103 (signTxs) for multiple transaction signing, and cip104 (getAccountPub) allowing dApps access to public account keys upon user consent.
+ Changed the metadata display during signing for user clarity.
+ Backend improvements to reduce latency.
+ Reduced the minimum collateral value from 5 ADA to 3 ADA.
+ Updated collateral handling: Collateral UTXOs will be automatically used in transactions if they are the only ones available, resolving issues in newly funded accounts for staking delegation.

### Fixed Issues

+ Fixed (.16): Accounts with over 5000 transaction can now synchronize again.

> Note: A complete wallet resync might be necessary (refer to account settings).

+ Fixed string sorting, now utilizing en-US for Nordic languages.
+ Various improvements to Cardano Connect functionality.
+ Fixed an issued with "Collect UTxOs", where it wouldn't build transactions when it was indeed possible.

### Upcoming

The next minor update, v1.12.0, focuses on enhancing app stability and performance. Once that version is delivered, the next big update should be Eternl v2 in Q1/2024.

Eternl Update v .1.11.16

## v1.11.13

released 25.08.2023

### Changes

+ Improved pending transactions, which were sometimes falsely reported as invalid when in fact they ended up on chain.

### Fixed Issues

+ Fixed: delegating might fail sometimes

Eternl Update v .1.11.13

## v1.11.12

released 23.08.2023

### Fixed Issues

+ Fixed: getUtxos() returning an empty array after one swap

Eternl Update v .1.11.12

## v1.11.11

released 22.08.2023

### Fixed Issues

+ Fixed: Send button being active even with empty address field, sending to the Eternl fee address instead

Eternl Update v .1.11.11

## v1.11.10

released 21.08.2023

### Changes/Additions

+ Added: Collect UTxOs, up to 10 transactions at a time (but needs wider testing)

### Fixed Issues

+ Fixed: regression in utxo cache (filtering out too many utxos)
+ Fixed: rewards chart not loading
+ Fixed: Ledger/Trezor Frankenaddress handling
+ Fixed: not connected status
+ Fixed: small UI issues

Eternl Update v.1.11.10

## v1.11.9

released 17.08.2023

(Available on eternl.io and sumitted to the Webstore, awaiting approval by Google)

### Changes/Additions

+ Optimized: Transaction building (using in-memory utxo cache, cancel tx build for new tx build requests etc.)
+ Added: Multi tx sign support as well as CIP30 signTxs() (beta)

### Fixed Issues

+ Fixed: swap cancal for collateral on address index other than 0
+ Fixed: reward info not always loading correctly on re-delegation within epoch.
+ Fixed: cip30 account changed error (but need wider testing)

Eternl Update v.1.11.9

## v1.11.8

released 08.08.2023

(Android awaiting approval by Google)

### Fixed Issues

+ Fixed issues
+ Fixed: Testnets chainTip and epochParams
+ Fixed: Testnets explorer links

Eternl Update v.1.11.8

## v1.11.7

released 07.08.2023

### Changes/Additions

1. No Connection was caused by the client device time setting being in the future. For older version, check your time settings first. This version includes a time sync with the backend to prevent local settings getting in the way of syncing.
2. In v1.11.0 we introduced sockets for syncing to reduce the overhead of constantly establishing connections to the backend. This is now rolled back to normal HTTP calls as sockets didn't work for ALL users.

### Fixed Issues

+ Fixed: Utxos with attached plutusData preventing getUtxos by DApps.

Eternl Update v.1.11.7

## v1.11.6

released 03.08.2023

(Work in progress, just documenting changes)

Fixed issues\
Fixed: tx building null pointer in edge cases\
Fixed: tx building: trezor empty token bundle issue\
Fixed: milkomeda send token issue\
Fixed: Plutus Contract in tx details view\
Prevent auto-withdrawal, if a withdrawal is pending

Eternl Update v.1.11.6

## v1.11.5

released 03.08.2023

(Work in progress, just documenting changes)

### Fixed Issues

+ Fixed: multi-sig on roundtable
+ Fixed: collateral outputs wrong format for ledger/trezor
+ Fixed: cip30 return only wallet owned witnesses
+ Fixed: set isConfirmed in SignTxConfirm for import tx
+ Fixed: redeemer inputList sorted canonically
+ Fixed: false flag error of tx mismatch

Eternl Update v.1.11.5

## v1.11.4

released 02.08.2023

### Changes

+ Changes: optimized submitTx (cip30) to reflect account balances sooner.\
  (We encourage all dapps to (also) submit transactions through the cip30 endpoint, so Eternl can reflect pending transactions).

### Fixed Issues

+ Tested and fixed more dapp transaction using Ledger/Trezor.

Still investigating optimizations of the new socket based connections.

Eternl Update v.1.11.4

## v1.11.3

released 01.08.2023

### Fixed Issues

+ Fixed: send to Byron addresses with Ledger/Trezor

Improved Asset handling (loading decimals on swap/details)

Eternl Update v.1.11.3

## v1.11.2

released 31.07.2023

### Fixed Issues

+ Fixed: signData returning empty results
+ Fixed: some account settings not being honord when importing or migrating

Eternl Update v.1.11.2

## v1.11.1

released 29.07.2023

### Fixed Issues

+ Fixed: socket connection wss
+ Fixed: Voting register button
+ Fixed: Send to Byron addresses and Byron address display in tx history
+ Fixed: Liquid transaction signing problem

Eternl Update v.1.11.1

## v1.11.0

released 29.07.2023

Currently in review: Browser extension, iOS app, Android app

This overhaul was necessary to lay the foundation for Eternl v2.\
Now that this milestone is reached, we can focus on the new design of v2.

### Changes/Additions

Smart Chaining!
Any transaction submitted through Eternl will now be considered when signing additional transactions, allowing for chaining of multiple transactions at the same time. Please note: This only works when they're not (only) submitted through a DApps own endpoint.

Connect everything!\
Eternl allows DApps to connect using CardanoConnect (CIP-45 - P2P) and WalletConnect!\
We invite all DApps to implement CardanoConnect to offer a decentralized connection solution on #Cardano.

Assets\
Eternl now has new logic for storing token data and fetching their details on-demand. We also added support for CIP-68 tokens!

Send UI\
This new Send page replaces the old TxBuilder, allowing you to send to multiple recipients. Resolving ADA Handles also got an overhaul, integrating it more seamlessly.

Transactions\
The details of transactions are now loaded on demand. Pending transactions have been merged into the transaction list to have everything going on in one place.

Address Book\
Before, we used to have wallet specific and a global address book. To make this feature more accessible and easier to use, it has now been merged into one app-wide address book, giving you easier access.

Settings\
Wallet and account settings have been split into their own sections, making what setting applies to an account more transparent. Some settings have been removed, e.g., pending transaction auto-removal, as this is now handled automatically.

A huge thank you goes out to the whole team. This milestone is paramount! With this out of the way, we will focus our efforts on the new design. Stay tuned!

Also:

+ Removed locking wallets individually. We will add an app PIN code to v2 though.
+ New settings: Transaction History Sync. Enable it to be able to export CSV and use advanced filtering on the Tx History page.
+ Removed ADAHandle allowlist/blocklist (use address book instead)

### Known Issues

+ Clicking Register on the Voting page does not open a transaction to sign

Eternl Update v.1.11.0

## v1.10.10

released 07.06.2023

### Bugfixes

+ Fixed ADA Handle resolution not allowing to send transaction.
+ Fixed Transaction export button alignment

Eternl Update v.1.10.10

## v1.10.9

released 07.06.2023

### Bugfixes

+ Fixed slippage settings buttons in Safari
+ Fixed signData address in protected header

### Known Issues

Entering an ADA Handle on the Send page will not enable the Next button.\
Workaround: copy the resolved address into the input field, hit next.

Eternl Update v.1.10.9

## v1.10.8

released 06.06.2023

### Changes/Additions

+ Added voting center back to allow registrations for the special voting event.
+ Added hardware wallet deviceId for newly paired devices (checks for correct connected HW)
+ Merged swap page and open orders page. (note: only cancel swaps made in Eternl using the Eternl open orders list to auto-retrieve the frontend fee)
+ Added sync time for manual syncs
+ Moved wallet identifier from header to summary page

### Bugfixes

+ Fixed new address book entry modal on send page
+ Fixed hardware wallet certificate edge case
+ Fixed reset of collateral transaction

Eternl Update v.1.10.8

## v1.10.7

released 17.03.2023

### Changes/Additions

+ Added voting center back to allow registrations for the special voting event.
+ Added hardware wallet deviceId for newly paired devices (checks for correct connected HW)
+ Merged swap page and open orders page. (note: only cancel swaps made in Eternl using the Eternl open orders list to auto-retrieve the frontend fee)
+ Added sync time for manual syncs
+ Moved wallet identifier from header to summary page

### Bugfixes

+ Fixed new address book entry modal on send page
+ Fixed hardware wallet certificate edge case
+ Fixed reset of collateral transaction

Eternl Update v.1.10.7

---

## v1.10.6

released 27.02.2023

### Changes/Additions

+ Removed ccvault namespace for cip30 api
+ Further optimized backend communication

### Links

Eternl Update v.1.10.6

---

## v1.10.5

released 26.02.2023

### Changes/Additions

+ This release prepares for communication optimisations with the backend.
+ New modal component

### Bugfixes

+ Fixed token name in details modal header

### Links

Eternl Update v.1.10.5

---

## v1.10.4

released 17.02.2023

### Bugfixes

+ Fixed ADA Handle address input

### Links

Eternl Update v.1.10.4

---

## v1.10.3

released 16.02.2023

### Changes/Additions

+ Account limit is still 24, but you can now enter any valid account index.
+ Account index 0 is now optional (account can be deleted)
+ Updated Ledger lib to v6.0.0
+ Updated Trezor lib to v9.0.6
+ Announcements are now pulled from wiki entries to make it easier to add news.

### Bugfixes

+ Fixed Trezor signing in dapp mode

### Links

Eternl Update v.1.10.3

---

## v1.10.2

released 25.01.2023

### Changes/Additions

+ Added option to select a DEX / pool even on the instant Swap page
+ Added option to additionally filter transactions by time of day
+ Added option to change the spending password using your recovery seed phrase
+ Changed token name parser to TextDecoder
+ Hiding Catalyst Voting Center until the Fund 10 update
+ Moved wallet sync button to the header
+ Moved balance visibility button to the header
+ Changed min swappable value to 1 for non-divisible tokens
+ Removed Trezor smart contract warning

### Links

Eternl Update v.1.10.2

---

## v1.10.1

released 02.01.2023

### Bugfixes

+ Fixed switch of input field focus on swap page in Safari
+ Fixed some edge cases with swap order cancellation
+ Fixed \_ctx.t is not a function error when signing tx that use up locked UTxOs
+ Fixed Limit Orders for IWS
+ Fixed remove token on send page
+ Fixed token collection pagination reset on add/remove

### Links

Eternl Update v.1.10.1

---

## v1.10.0

released 31.12.2022

### Important

+ **In-wallet Swap:** Exchange tokens right in your wallet (in collaboration with MuesliSwap)
+ **Changed:** “Send All” now sends all tokens, rewards, collateral and locked UTxOs

### Changes/Additions

+ Added Small NFT icon cache to speed up token list loading
+ Added explorer link option: adastat.net
+ Added a warning for when a dapp tries to spend a locked utxo
+ Added Wingriders price info for tokens
+ Moved Staking Vault menu link to settings page
+ Updated Trezor connect to v9.0.5
+ Changed number formating to omit unnecessary decimals
+ Changed dapp tx sign page to be in line with internal sign page
+ Swapped button order on TxBuilder to prevent input losses
+ Changed all replaceAll occurances to replace + regex (old os support)

### Bugfixes

+ Eternl will not be injected into miro(.)com, no need to deactivate it anymore

### Links

Eternl Update v.1.10.0

---

## v1.9.10

released 06.12.2022

### Bugfixes

+ Fixed Ledger & Trezor transactions parsing (tx hash mismatch error)

### Links

Eternl Update v.1.9.10

---

## v1.9.9

released 04.12.2022

### Changes/Additions

+ Changed ‘Pair’ to ‘Hardware Wallet’ on Add Wallet
+ Optimized transaction preview loading

### Bugfixes

+ Fixed Ledger + Trezor Plutus transactions
+ Fixed TxBuilder adds multiple Tx after clicking Build Tx
+ Fixed TxBuilder auto-submit disabled
+ Fixed missing space on Receive page
+ Fixed missing label on Account List

### Links

Eternl Update v.1.9.9

---

## v1.9.8

released 27.11.2022

### Important

+ **iOS 16 introduced Safari changes which lead to a complete app reload while zooming. Users of iOS >=16 should update to at least iOS 16.1.1 to reduce the amount of app reloads while zooming.**

### Changes/Additions

+ Added support for nftcdn.io (beta test) for faster image loading and less bandwidth usage
+ Added support for importing transaction text files to sign and submit
+ Changed Shareslake coin name to RUSD (from RED) to make it clear, that it is a stablecoin
+ Changed Controlled stake: now displaying internal and external stake
+ Added support for all three Trezor key derivations as they changed the default
+ Added labels to the mobile wallet menu icons

### Bugfixes

+ Optimized token list filtering again, asset names now need a full match to prevent false positives
+ Fixed address book overflow / scrollbar
+ Fixed Plutus v2 parsing for Trezor and Ledger transactions

### Links

Eternl Update v.1.9.8

---

## v1.9.7

released 06.12.2022

### Bugfixes

+ Fixed token list filtering
+ Fixed token details metadata list
+ Fixed ADA Handle resolved address explorer link

### Links

Eternl Update v.1.9.7

---

## v1.9.6

released 03.11.2022

### Changes/Additions

+ Trezor: Upgraded to connect v9 and added Vasil support
+ Ledger: Added WebHID back as a fallback when WebUSB is not available
+ Added Arweave URL support for token details
+ Optimized asset metadata loading
+ Improved token list filtering
+ Improved smart contract visualisation in tx details
+ Switched to new PreProd network genesis files
+ Switched to new PreView network genesis files
+ Removed explorer links to AdaPools, added Cexplorer (Mainnet, Preprod, Preview)
+ Removed explorer links to Cardanoscan Testnet, added Cardanoscan Preprod, Preview

### Bugfixes

+ Delegation transaction utxo management
+ Visual issue with TxBuilder second output page
+ Explorer links config is again available in the extension

### Links

Eternl Update v.1.9.6

---

## v1.9.5

released 27.09.2022

### Changes/Additions

+ Ledger: The device will now disconnect once all requested operations are done.
+ Use UTC time now persists after refresh.

### Bugfixes

+ Transaction shows as failed, but goes through anyway
+ Ledger: USB connection issues.

### Links

Eternl Update v.1.9.5

---

## v1.9.4

released 27.09.2022

### Changes/Additions

+ LedgerJS v5.1.0/Cardano app v5.0.0 support for Babbage features
+ Removed Ledger Transport settings, made it a simpel USB/Bluetooth toggle
+ signData shows a table of content for JSON payloads as well as the raw data
+ Search on the token list is now more precise
+ Disable Token Fragmentation and Collect UTxOs buttons while building transactions
+ Removed visited DApp Browser entries, DB is now showing only available entries
+ Removed Taptools charts for tokens, because of API changes
+ Increased number of tokens in a category from 10 to 12
+ CIP30: txCbor is now decoded to extract the txBody to get the correct txHash. CSL will currently not honor the incoming cbor.

### Bugfixes

+ Ledger: includeNetworkId bool set if needed
+ Ledger: Catalyst voting registration: metadata with reward address instead of change address, which causes txHash missmatch
+ Fixed URL input for DApp Browser on staging and beta
+ Limit loading of contract labels to once
+ Fixed JSON not parsable in metadata, because it’s a number only

### Links

Eternl Update v.1.9.4

---

## v1.9.3

released 16.09.2022

### Bugfixes

+ Fixed: Error while selecting a different wallet/account for inter wallet transfers.
+ Fixed: Display of account names for the inter wallet transfer selection.

### Links

Eternl Update v.1.9.3

---

## v1.9.2

released 15.09.2022

### Important

+ “Buy ADA” button that opens a fiat on-ramp (powered by guardarian.com, KYC mandatory)\*\*
+ \*ne-click buttons for Token Fragmentation or Collecting UTxOs.

### Changes/Additions

+ Added: “Buy ADA” button that opens a fiat on-ramp (powered by guardarian.com, KYC mandatory)
+ Added: “Token Fragmentation” button to TxBuilder, a one-click button to clean up UTxOs
+ Added: “Collect UTxOs” button to TxBuilder: Have a wallet with 50.000 small UTxOs? Click this button to combine those all in one go. It’s magic.
+ Added: account names (edit on Account > Account List)
+ Added: special badges for well-known smart contracts\
  (powered by [https://github.com/Cardano-Fans/crfa-offchain-data-registry](https://github.com/Cardano-Fans/crfa-offchain-data-registry))
+ Added: price chart for ADA (small chart icon in the top bar)
+ Added: price chart for tokens available on DEXes (thanks to taptools.io)
+ Added: public account key export now with xpub, acct\_vk, acct\_xvk prefixes
+ Added: setting ‘manual sync’ to prevent automatic syncing (better performance for larger wallets)
+ Added: Blockfrost token metadata for Preview and PreProd
+ Added: QR code scanner for account key import
+ Changed: DApp connection popup has more info.
+ Changed: DApp Browser now has a separate ‘Mints’ section, as well as favorites.
+ Changed: internal addresses can now be used for SAM custom addresses
+ Changed: New wallets default to true for token fragmentation, advanced UTxO management, and collateral
+ Changed: Removed deprecated Ledger transports, only webUSB and webBluetooth are available. (BT is only supported on desktop)

### Bugfixes

+ Fixed: token lists show on Guild and Shareslake, as well as PreProd and Preview
+ Fixed: ADA price is now visible when the wallet balance is hidden
+ Fixed: QR code scanner on the website.

### Links

Eternl Update v.1.9.2

---

## v1.9.1

released 24.08.2022

### Bugfixes

+ Fixed: minUTxO calculation
+ Fixed: Next button is now disabled if no unsigned transaction could be built

### Links

Eternl Update v.1.9.1

---

## v1.9.0

released 22.08.2022

### Important

+ Staking Vault: New locks are disabled as SV will be phased out.

### Changes/Additions

+ Removed: Cardano Testnet (legacy)
+ Added: Cardano Preprod network (Testnet, 5d epochs)
+ Added: Cardano Preview network (Testnet, 2h epochs)
+ Added: Notification for PWA updates
+ Added: Simple UTF8 decoding of signData payload
+ Updated: CSL/EMS (renamed to CMS (cardano-message-signing))

### Bugfixes

+ Fixed: auto-clear pending TXs from the UI

### Links

Eternl Update v.1.9.0

---

## v1.8.3

released 28.07.2022

### Important

Added PWA support to eternl.io

+ Add Eternl to your home screen (mobile) or installed browser apps (desktop)

PWA is the most complete experience on mobile devices, especially on iOS.

### Changes/Additions

+ Token prices: In each detail overlay (average/floor) prices are pulled from dexes and marketplaces
+ Transaction notes: Add local notes to any transaction, export wallet as json file to preserve the notes, also exported in CSV file.
+ Pending Transactions: auto cleanup added to app settings/preferences.
+ Custom submit endpoint is now available in all app versions, but endpoints need proper CORS headers set for the web app.
+ Eternl now remembers the last active account of a wallet. Switching to another wallet and back will go back to the last active account of that wallet.

### Bugfixes

+ Fixed: white spaces in wallet/group names
+ Fixed: Delegation certificate not resetting for new transactions
+ Fixed: Deregistration page not going back to Settings (on cancel)
+ Fixed: SAM custom address not being honored in inter wallet transfers
+ Fixed: SAM custom address, not clearable using the (X) button
+ Fixed: Reloading Eternl while on the wallet settings page
+ Fixed: minor text issues
+ Fixed: persistent data option removed from Android app (not available on Android)

### Links

Eternl Update v.1.8.3

---

## v1.8.2

released 20.07.2022

### Bugfixes

+ Fixed: signData for DAppBrowser wasn't able to send response via postMessage

### Links

Eternl Update v.1.8.2

---

## v1.8.1

released 20.07.2022

### “babbage”

(Apps submitted, awaiting approval)

### Changes/Additions

+ Added support Babbage protocol changes: reference scripts, reference inputs, inline datum, collateral outputs, etc.
+ Added ‘Tx Builder’ to Send page: Add multiple outputs, select specific inputs, custom metadata, and more.
+ NFT/Token images are no longer cached in DB to reduce the amount of storage needed by the app – Added to preferences: Reset application cache (excluding wallets)
+ Added to preferences: Reset application (deletes wallets)
+ Added ‘Add all tokens on page’ button to send UI
+ Updated ADAHandle support to reflect Verified Partner standards
+ Added click on formatted numbers to copy to clipboard
+ CSL updated to v11.0.0-rc6 – Added red color scheme for Shareslake

### Important

+ **Android app:** Set allowBackup to false to prevent wallet data syncing to the cloud.
+ **iOS app:** We removed the DApp Browser from the app to be able to push an update to the App Store. We will keep fighting with Apple after this update went through.

### Bugfixes

+ Fixed some formatting bugs regarding amounts

### Links

Eternl Update v.1.8.1

---

## v1.7.8

released 14.06.2022

### Fixes

+ Token decimals on list cards
+ Trezor mint support

(Apple is still reviewing v.1.7.3)

### Links

Eternl Update v.1.7.8

---

## v1.7.7

released 13.06.2022

### Highlights

+ Shareslake network: [https://www.shareslake.com/](https://www.shareslake.com/)
+ Locked UTxOs: Excludes UTxOs from spending within Eternl
+ Localization of numbers/dates: Set a preference for your locale

### Changes/Additions

+ Modal for switching between Networks (Mainnet, Testnet, Guild, Shareslake)
+ Mint/Burn displayed transaction preview
+ Improved Catalyst Voting registration: QR code now saved locally.
+ ADA Handle: Sending to a handle Eternl now shows the NFT as well.
+ Milkomeda: More warnings when sending to a Milkomeda address.
+ Staking Vault: Added rewards/rewards paid badges to make it clearer that rewards have been paid.

### Fixes

+ undefined arguments from DApps

### Known Issues

+ Format for date/time is in UTC instead of local time zone

(Apple is still reviewing v.1.7.3)

### Links

Eternl Update v.1.7.7

---

Eternl Update v.1.7.4Eternl Updates v.1.7.1 / v.1.7.2Eternl Update v.1.7.0
