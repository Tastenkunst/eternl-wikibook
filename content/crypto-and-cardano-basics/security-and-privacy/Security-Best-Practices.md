# Security Best Practices and Common Mistakes

Protecting your cryptocurrency assets begins with understanding how to properly handle and store your credentials. In a decentralized system, you act as your own bank: because **transactions are irreversible** and **cannot be undone by any authority**, the safety of your funds depends entirely on your security practices. This guide combines essential principles with specific tips for Eternl Wallet to help you avoid both technical breaches and human error.

---

## The Golden Rule: Your Seed Phrase

A seed phrase (usually 12, 15, or 24 words) is the master key to your wallet. It can be used to restore access to your wallet and control your funds. Depending on the wallet, additional information, such as a passphrase, may also be needed for recovery.

### Never Store Your Seed Phrase Digitally

Any digital record can be breached, leaked, or intercepted. Avoid the following:

* **Screenshots or Photos:** Storing images on phones exposes them to malware, cloud service breaches, and unauthorized physical access.

* **Cloud Storage:** Do not use Google Drive, iCloud, or Dropbox.

* **Communication Apps:** Avoid email drafts, note-taking apps, or messaging services.

---

:::warning
Safer Alternative: Write the seed phrase **on a physical medium** and store it securely offline.
:::

### Best Practices for Physical Storage

Since your seed phrase must never touch a digital environment, its physical record is the foundation of your security. To ensure your backup remains durable and protected from being damaged, misplaced, accidentally discarded, or accessed by unauthorized persons, follow these principles:

* **Offline Storage:** Store your phrase offline to reduce the risk of it being exposed through hacking or malware.

* **Physical Writing:** Write it on paper, but be aware that ink can fade or become unreadable over time.

* **Metal Backups:** For long-term security, use stainless steel plates or "cryptosteel." These are resistant to fire, water, and corrosion.

* **Redundancy:** Maintain multiple copies in different secure locations (e.g., a safe or locked drawer) so that a single incident like a fire or theft does not destroy your only access.

---

## Using Wallets Securely

### Hot Wallets vs. Cold Wallets

#### Software Wallets and Hardware Wallets

A **software wallet** stores and uses private keys on a computer or phone. For example, when you create a wallet directly in Eternl, its private keys are encrypted and stored locally. You use the spending password to authorize transactions.

A **hardware wallet** is a separate device that stores private keys and signs transactions. You can connect it to Eternl to manage your wallet and prepare transactions. The hardware wallet is designed to confirm and sign transactions without transferring its private keys to Eternl.

Hardware wallets communicate with Eternl in different ways. Some connect to a computer or phone, while others exchange information using QR codes. In both cases, the aim is to keep the private keys isolated from the connected device and online threats.

#### Hot Wallets and Cold Wallets

The terms **hot wallet** and **cold wallet** describe how private keys are stored and used:

* A **hot wallet** stores and uses its private keys on a device that connects to the internet, such as a computer or phone.
* A **cold wallet** keeps its private keys isolated from internet-connected devices. A hardware wallet is a common way to do this: even when it communicates with a computer or phone, it is designed to keep the keys isolated from that device.

Software and hardware describe the type of wallet, while hot and cold describe how the private keys are kept. They are closely related terms, but not exact synonyms: for example, software can also be used to manage keys on a device kept offline.

:::warning
Regardless of the wallet type, keep your **seed phrase** private and store it securely offline. Anyone who obtains it can gain control of your wallet. If you lose it and no longer have access to your wallet or another way to restore it, you may permanently lose access to your assets.
:::

| Feature | Hot Wallet | Hardware Wallet |
|:--------|:-----------|:----------------|
| Private keys | Stored and used on a device that connects to the internet. | Stored and used on the hardware device, which is designed to keep them isolated from the connected computer or phone. |
| Security | More exposed to online threats, such as malware on the device. | Provides additional protection by isolating the keys, but you still need to verify transactions and protect your seed phrase. |
| Convenience | Transactions can be authorized directly on the computer or phone. | Transactions require confirmation on the hardware device. |
| Cost | Software wallets are often free. | Requires purchasing a hardware device. |

### Using Eternl with Hardware Wallets

Eternl supports hardware wallets such as Ledger, Trezor, and Keystone. A hardware wallet offers additional protection for your private keys, but you should still verify transaction details on the device before confirming.

A hardware wallet cannot protect you if you share your seed phrase or approve a malicious transaction. Be cautious of unexpected messages, websites, and anyone claiming to offer support, and never share your seed phrase.

:::info
For larger holdings, consider using a hardware wallet for additional protection.
:::

### Strong Spending Passwords

If you use a hot wallet, set a strong, unique spending password. This password is required to authorize transactions, though it remains more vulnerable to digital threats than a hardware wallet.

:::warning
Be aware: Passwords remain vulnerable to digital threats.
:::

## Device & Software Security

### Defend Against Malware

Malware and keyloggers can intercept your spending passwords or monitor your screen.

Use reputable antivirus software.

Keep your operating system, browser, and Eternl software up to date.

Avoid clicking suspicious links or popups.

### Two-Factor Authentication (2FA)

Always enable 2FA on your exchange accounts and related online services. This requires a second form of verification (like a code from an authenticator app) in addition to your password.

### Avoid Keeping Funds on Exchanges

"Not your keys, not your crypto." Exchanges (like FTX or Mt. Gox) can be hacked or face liquidity crises. Use personal wallets for long-term storage to maintain full control of your assets.

### Verify Contacts and Connections

Phishing: Be wary of anyone contacting you on social media. No legitimate company or employee will ever ask for your seed phrase.

VPN: Use a reliable Virtual Private Network (VPN) to hide your online activity, especially on public Wi-Fi, but ensure the provider does not keep logs.

## Transaction Security & Human Error
The decentralized nature of blockchain means you act as your own bank. Every action is final, and there is no safety net for mistakes.

* **Irreversibility:** Once a transaction is submitted to the blockchain, it cannot be canceled, reversed, or "clawed back." No central authority or support team can undo a transfer sent to the wrong address or a malicious actor.

* **Double-Check Everything:** Always verify the recipient's address character by character. Malicious software can sometimes swap addresses in your clipboard (Clipboard Hijacking).

* **Test Transactions:** When sending large amounts, consider sending a small "test" amount first to ensure the destination is correct and the funds arrive as expected.

---

:::info
Vigilance is key. Simple human errors and minor oversights are often more costly than sophisticated cyberattacks. Always double-check your practices and stay informed through official tutorials and guides.
:::
