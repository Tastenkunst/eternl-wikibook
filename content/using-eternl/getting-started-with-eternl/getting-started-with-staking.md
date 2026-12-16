# Getting Started With Staking

Staking allows you to participate in securing Cardano by delegating your ADA to a stake pool. In return, you can earn ADA rewards. Staking is set up separately for each account. Your ADA stays under your control and remains available to spend; it is not sent to the pool or locked by staking.

## Delegate to a Stake Pool

Registering an account for staking requires a refundable deposit and a transaction fee. Changing to another stake pool does not require another deposit while the account remains registered, but it does require a transaction fee.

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

## Staking Rewards

Rewards do not arrive immediately. The first rewards typically arrive after about 15 to 20 days, depending on when you delegate during the epoch. If the pool does not earn rewards for its delegators in the relevant epoch, the first rewards may arrive later. Reward amounts can vary.

Your rewards depend on factors including the amount of ADA delegated and the pool's performance, fees, and saturation. For more information, see [How Staking Works](/crypto-and-cardano-basics/cardano-basics/how-staking-works.md).

Eternl includes unwithdrawn rewards in the displayed total balance of your account, but they must be withdrawn to become spendable. For more about the different balances, see [Understanding Balances](/using-eternl/understanding-balances.md).

## Governance Delegation and Reward Withdrawal

ADA holders can participate in governance by delegating their voting power to a **DRep** (Delegated Representative), who votes on governance actions on their behalf. This is separate from delegation to a stake pool. For more about DReps and governance, see [Governance & Catalyst](/crypto-and-cardano-basics/cardano-basics/governance-and-catalyst.md#how-to-participate).

To withdraw rewards, your account also needs a governance delegation. In Eternl, you can delegate to an active DRep or choose **Always Abstain** or **Always No Confidence**. Rewards can continue to accumulate before you make this choice.

You can change your governance delegation at any time on the **Governance** page. Doing so requires an on-chain transaction, which incurs a network fee. For instructions, see [Delegate to a DRep](/using-eternl/governance/drep.md#delegate-to-a-drep).

Eternl's **Auto Withdrawal** is enabled by default. When possible, it includes available rewards in another transaction from the account, which can reduce the total fees compared with a separate withdrawal. If the account has no governance delegation or its DRep is inactive, Eternl may prepare an additional governance delegation transaction with **Always Abstain** selected. You can change that choice before signing. Auto Withdrawal can be changed in Account Settings. For more details, see [Auto Withdrawal](/using-eternl/staking/staking-in-eternl.md#auto-withdrawal).

For more about managing rewards and unstaking, see [Staking in Eternl](/using-eternl/staking/staking-in-eternl.md).
