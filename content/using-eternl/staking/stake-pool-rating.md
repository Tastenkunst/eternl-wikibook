---
description: How Eternl rates stake pools.
icon: coins
---

# Stake Pool Rating

Cardano is a blockchain platform that allows users to stake their ADA cryptocurrency in stake pools to earn rewards. Understanding the parameters of a Cardano stake pool is essential for both pool operators and delegators.

The idea behind the staking pools is that the pools process the transactions of the network. Those transactions are packed within blocks that form the actual blockchain. Once a stake pool node produces a block, this block is distributed to the network. Now the other nodes verify the block to ensure it only contains valid transactions. Once the block is validated, it is added to the blockchain. For doing so they earn rewards. Those are distributed between the wallets staking their ADA on those pools.

Let’s first have a look at the parameters displayed in Eternl’s staking section for each pool:

## Saturation

* **Saturation** describes a pool's delegated stake in relation to its saturation point.

Each stake pool has an optimal size, and when it reaches this size, it is considered saturated. Delegating more ADA to a saturated pool will not increase the rewards; in fact, it may reduce them. This is because the rewards are shared among all delegators, and an oversaturated pool dilutes these rewards.

### Pledge

* **Pledge** is the amount of ADA that a stake pool operator commits to their own pool.

The pledge shows the operator’s confidence and commitment to the pool. A higher pledge can make the pool more attractive to delegators because it indicates that the operator has a significant stake in the pool’s success. It can also positively affect the pool's ranking and rewards.

### Fees

* **Fees** are the costs that a stake pool operator charges for managing the pool.

There are two main types of fees:

#### Fixed Fee \ \[₳]

A set amount of ADA that is taken from the pool's rewards before they are distributed to delegators. This is typically used to cover the operational costs of running the pool. The network sets a minimum fixed cost; a pool operator can choose a higher amount.

#### Variable Fee (Margin) \ \[%]

A percentage of the remaining rewards after the fixed fee is deducted. This is the operator’s profit margin.

### Luck

**Luck** reflects the randomness involved in selecting stake pools to produce blocks. A pool's share of the active stake influences how often it is expected to be selected, but the actual number of opportunities can vary, especially over shorter periods. This is separate from how reliably the pool produces its assigned blocks.

### Return on Stake (RoS)

* **Return on Stake (RoS)** expresses staking rewards as an annualized percentage of the delegated ADA. It can help delegators estimate what they might earn from a pool.

Eternl displays a moving average based on the past 12 epochs. This provides a useful indication, although future rewards can differ from past results.

> **Example**
>
> Imagine a stake pool with the following parameters:
>
> * **Pledge:** 100,000 ADA
> * **Fixed Fee:** 170 ADA per epoch
> * **Variable Fee:** 2%
> * **Saturation Point:** 64 million ADA
> * **RoS (12-epoch average):** 2%

***

> In this example, the pool's RoS of approximately 2% provides an indication of its annualized return, not a guarantee of future rewards. The pool operator takes 170 ADA as a fixed fee and 2% of the remaining rewards as a variable fee.

***

> By understanding these parameters, users can make informed decisions about which stake pool to delegate their ADA to and what to expect in terms of returns and costs.

## How Eternl Determines the Order of Displayed Pools Under "Staking"

Eternl uses a comprehensive approach to sort, score, rank, and incentivize or penalize certain types of staking pools. Here’s how it works:

### 1. Initial Sorting by Pledge

Pools are first sorted by their pledge amount, but only if their margin is below 1%, the pledge is fulfilled, and exceeds 50 ADA. Pools not meeting these criteria are moved to the end of the list.

### 2. Scoring Based on Pledge

* The maximum pledge of all eligible pools is identified.
* Each pool’s score is set to zero if the pledge is not fulfilled or is below 50 ADA.
* Scores are then normalized by dividing each pool’s pledge by the maximum pledge.

### 3. Median Normalization and Extra Points Calculation

* The desired number of pools is around 500.
* The 250th pool in the sorted list is used as the median.
* Each pool’s score is adjusted to match the median pool’s score.
* Additional points are awarded to pools starting from the top, with `250 - current rank` points added.

### 4. Saturation Level Adjustment

* Pools are ranked higher if they are decently saturated but not almost full.
* Pools with saturation levels over 95% are penalized.
* Oversaturated pools, those with fixed costs over 340 ADA, or margins over 1%, are also penalized.

### 5. Bonus and Additional Weighting

* Pools that have minted more than 10 blocks receive a bonus.
* Additional weight is added based on the RoS over the last 12 epochs.

### 6. Single vs. Multi-Pool Operators

* The best pool of a multi-pool setup has its score adjusted to be no higher than the lowest score among the top 48 single pool operators, ensuring it does not rank above 49.
* Subsequent pools in the multi-pool setup receive even lower scores based on the best-ranking pool in the setup.

### 7. Final Sorting

After all calculations, the pools are sorted by their final scores to determine the display order.

> This method ensures that highly pledged, well-staked, and efficient single-operator pools with low margins are incentivized and prominently displayed.
