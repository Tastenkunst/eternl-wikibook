# Staking ADA in Eternl

Staking on Cardano allows you to delegate your ADA to a stake pool and earn staking rewards while keeping full control over your funds.

Your ADA never leaves your wallet during staking and remains spendable at any time.

***

## The Staking Dashboard

The staking dashboard displays:

* Current staking status
* Reward history
* Available rewards
* Estimated rewards
* Your stake key
* Stake pool management options

![Staking Dashboard](/assets/pictures/staking_dashboard.jpg)

***

## Delegate to a Stake Pool

Registering an account for staking requires a refundable deposit and a transaction fee. Changing to another stake pool does not require another deposit while the account remains registered, but it does require a transaction fee.

Each stake pool displays useful information such as:

| Field      | Description                        |
| ---------- | ---------------------------------- |
| Saturation | Shows how close the pool is to its saturation point; rewards per ADA may decrease above that point |
| Pledge     | ADA committed by the pool operator |
| Fees       | Pool operating fees                |
| ROS        | Estimated Return on Stake          |

:::info
**TITANstaking** and **TITANstaking #2** are stake pools operated by the Eternl team. Consider delegating to one of them.
:::

:::warning
**Be aware:** If your account has no governance delegation or is delegated to an inactive DRep, Eternl automatically adds a governance delegation to the staking transaction with the default setting **Always Abstain**. With **Always Abstain**, you do not delegate your voting power to a DRep (Delegated Representative). If you do not want to abstain, change this selection before signing.
:::

:::info
The Eternl team also participates in Cardano governance through the **Eternl DRep Committee**. If you would like to support its work, consider delegating your voting power to it.
:::

1. Click **Staking** in the sidebar.
2. Make sure the account you want to delegate is selected in the wallet list.
3. Click **Stake** to open the list of available stake pools. If the account is already delegated, click **Open pool list** instead.
4. Find the pool you want to delegate to. You can search for a pool by its name or ticker. (Eternl operates the pools **TITANstaking** and **TITANstaking #2**.)
5. Click **Delegate** on that pool.
6. Eternl opens the Send page with a transaction prepared for your delegation. If your account has no governance delegation or its DRep is inactive, Eternl automatically adds a governance delegation with **Always Abstain** selected. To choose a DRep (Delegated Representative) instead, see [Choose a DRep](#choose-a-drep) below before continuing.
7. Review the selected stake pool and, if shown, the governance delegation. Click **Sign Now**.
8. Review the transaction. You can optionally click Open Details to see more information. If everything is correct, **Sign** the transaction using your spending password or hardware wallet.

[[carousel title="Delegate to a Stake Pool" steps=true start=1]]
### Click "Staking" in the sidebar
![Delegate to a Stake Pool - Step 1](/assets/pictures/getting_started-staking-0.jpg)

### Check the selected account
![Delegate to a Stake Pool - Step 2](/assets/pictures/getting_started-staking-1.jpg)

### Click "Stake"
![Delegate to a Stake Pool - Step 3](/assets/pictures/getting_started-staking-2.jpg)

### Find the pool you want to delegate to. You can search for a pool by its name or ticker.
![Delegate to a Stake Pool - Step 4](/assets/pictures/getting_started-staking-3.jpg)

### Click "Delegate" on that pool
![Delegate to a Stake Pool - Step 5](/assets/pictures/getting_started-staking-4.jpg)

### Check the prepared transaction. Be aware: If your account has no governance delegation or its DRep is inactive, Eternl automatically adds Always Abstain. Choose a DRep instead if you want to participate in governance.
![Delegate to a Stake Pool - Step 6](/assets/pictures/getting_started-staking-5.jpg)

### Click "Sign Now"
![Delegate to a Stake Pool - Step 7](/assets/pictures/getting_started-staking-6.jpg)

### Sign the transaction with your spending password or hardware wallet
![Delegate to a Stake Pool - Step 8](/assets/pictures/getting_started-staking-7.jpg)

[[/carousel]]

Eternl adds this delegation because a governance delegation is required to withdraw staking rewards. You can change the selection before signing.

### Choose a DRep

To replace **Always Abstain** with a DRep in the prepared transaction:

1. Click **Choose** next to the governance delegation.
2. Find the DRep you want to delegate to. You can search for a DRep by name.
3. Optionally, click a DRep to view its details and voting history. Click **Delegate** for the DRep you want to choose.
4. Review your selection. You can optionally donate a percentage of your staking rewards to the DRep. Click **Delegate** to add the selection to the transaction, then continue with step 7 of [Delegate to a Stake Pool](#delegate-to-a-stake-pool) above.

[[carousel title="Choose a DRep" steps=true start=1]]
### Click "Choose" next to the governance delegation
![Choose a DRep - Step 1](/assets/pictures/getting_started-staking-drep-0.jpg)

### Find the DRep you want to delegate to. You can search for a DRep by name.
![Choose a DRep - Step 2](/assets/pictures/getting_started-staking-drep-1.jpg)

### Click "Delegate" for the DRep you want to choose.
![Choose a DRep - Step 3](/assets/pictures/getting_started-staking-drep-2.jpg)

### Review your selection and click "Delegate".
![Choose a DRep - Step 4](/assets/pictures/getting_started-staking-drep-3.jpg)

[[/carousel]]


## Important: Governance Requirement for Reward Withdrawals

Due to changes in the Cardano protocol introduced with on-chain governance, staking reward withdrawals require a governance delegation.

Rewards can continue accruing without one, but they cannot be withdrawn.

You can set a governance delegation by:

* Delegating to a DRep (Delegated Representative), or
* Selecting **Always Abstain** or **Always No Confidence**

The built-in options allow reward withdrawals without selecting a DRep.

Eternl checks whether the selected DRep is active when preparing a withdrawal. If the DRep is inactive, delegate to an active DRep or choose one of the built-in voting options to withdraw rewards.

:::success
You can change your governance delegation at any time on the **Governance** page. Doing so requires an on-chain transaction, which incurs a network fee. For instructions, see [Delegate to a DRep](/using-eternl/governance/drep.md#delegate-to-a-drep).
:::

***

## Staking Rewards

After you delegate for the first time, rewards typically start arriving after about 15 to 20 days, depending on when you delegate during the epoch. If the pool does not earn rewards for its delegators in the relevant epoch, the first rewards may arrive later. Reward amounts can vary.

For more about rewards and the factors that affect them, see [How Staking Works](/crypto-and-cardano-basics/cardano-basics/how-staking-works.md#epochs-and-rewards).

Unclaimed rewards remain in the reward account and contribute to the account's stake. They do not need to be manually compounded.

Rewards are stored separately from your spendable wallet balance until withdrawn.

:::warning
Reward withdrawals require a governance delegation.
:::

***

## Auto Withdrawal

Eternl's optional **Auto Withdrawal** feature is enabled by default. When possible, it includes available staking rewards in another transaction from the account.

For example, combining a reward withdrawal with a transfer means you do not need a separate transaction to withdraw the rewards. This can reduce the total transaction fees. You can change the setting in Account Settings.

:::warning
If rewards are available but the account has no governance delegation or its DRep is inactive, Eternl may prepare an additional prerequisite transaction with **Always Abstain** selected. You can choose a different governance delegation before signing. Review the prepared transactions, including their fees.
:::

***

## Manual Reward Withdrawal

If Auto Withdrawal is disabled, rewards can still be withdrawn manually.

To manually withdraw rewards:

1. Open the **Staking** page
2. Locate the **Unclaimed ADA** card
3. Click the **Claim rewards** button
4. Review and confirm the transaction

***

## Notes on Staking

* Rewards are distributed automatically by the Cardano protocol
* Your ADA always remains under your control
* Staking does not lock your funds
* You can change stake pools at any time. It takes several epochs for the change to be reflected in your rewards; rewards from the previous pool may continue in the meantime. See [How Staking Works](/crypto-and-cardano-basics/cardano-basics/how-staking-works.md#epochs-and-rewards) for details.

## Unstake an Account

To unstake an account, follow these steps:

1. Open the **three-dot menu** in the top bar
2. Select **Settings**
3. Open **Account Settings**
4. Click **Unstake Account**
5. Enable the **confirmation switch**
6. Click **De-register Account**
7. **Sign** the transaction

:::warning
Eternl automatically withdraws any currently available staking rewards as part of the de-registration transaction. However, pending rewards that have not yet been credited, including pending Catalyst rewards, will be lost.
:::

:::info
The account needs enough available ADA to pay the transaction fee.
:::
