# Staking & Rewards

Staking on Cardano is liquid, meaning your ADA never leave your wallet and are never locked. However, the protocol follows specific rules regarding timing and governance that can be confusing.

### Where are my rewards?
* **Problem:** You started staking, but you don't see any rewards yet.
* **Explanation:** Cardano uses an epoch-based snapshot system. First rewards typically arrive after about 15–20 days, depending on when you delegated. If the pool does not earn rewards for its delegators in the relevant epoch, they may arrive later.
* **Pool changes:** When you switch pools, it takes several epochs for the change to be reflected in your rewards. In the meantime, you may still receive rewards from your previous pool. Switching pools does not itself interrupt staking.

For more about timing and rewards, see [How Staking Works](/crypto-and-cardano-basics/cardano-basics/how-staking-works.md#epochs-and-rewards).

### Why is 2 ADA "missing" from my balance?
* **Problem:** Your balance decreased when you started staking for the first time.
* **Explanation:** Registering your stake key requires a refundable deposit, currently **2 ADA** on Cardano mainnet, as well as a transaction fee.
* **Solution:** The deposit is returned when you deregister your stake key. Deregistration also requires a transaction and its associated fee. See [Unstake an Account](/using-eternl/staking/staking-in-eternl.md#unstake-an-account).

### Cannot Withdraw Rewards (DRep Delegation)
* **Problem:** You try to withdraw/claim your staking rewards, but the transaction fails or the button is inactive.
* **Cause:** A governance delegation is required to withdraw rewards. In Eternl, a selected DRep (Delegated Representative) must also be active.
* **Solution:** 
    * Navigate to the Governance section.
    * Delegate to an active DRep, or choose **Always Abstain** or **Always No Confidence**.
    * Review and sign the delegation transaction before withdrawing your rewards.

For more information, see [Governance Requirement for Reward Withdrawals](/using-eternl/staking/staking-in-eternl.md#important-governance-requirement-for-reward-withdrawals).

### Switched Pools - Old Pool is still showing
* **Problem:** You switched your delegation to a new pool, but Eternl still shows the old pool name.
* **What to check:** Make sure the delegation transaction was submitted and confirmed, and that your account is synchronized. Check that the intended account is selected.
* **Note:** A pool change takes time to be reflected in rewards because of the epoch-based snapshot system. This is separate from the display of your latest delegation.

For the delegation steps, see [Staking in Eternl](/using-eternl/staking/staking-in-eternl.md#delegate-to-a-stake-pool).
