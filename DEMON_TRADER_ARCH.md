# Demon Trader: Autonomous Memecoin Swarm Architecture

## 1. Vision
The **Demon Trader** is a fully autonomous, 24/7 background machine designed to grow $10 to $100,000 using aggressive memecoin trading strategies on decentralized exchanges (primarily Solana/Jupiter/Raydium). It leverages the **agent swarm intelligence** from Claude Code and the **autonomous trading engine** from NoFx.

## 2. Core Architecture: The Swarm

Instead of a single agent, the machine operates as a **Swarm** of specialized sub-agents coordinating through a central Lead.

### A. The Lead Agent (The Overlord)
*   **Role:** Orchestrator and Personality Engine.
*   **Personality:** The "Demon Pet" (Buddy).
*   **Logic:** Decides the overall strategy based on its current stats (Chaos, Wisdom). Manages the task queue for sub-agents.
*   **State:** Persists session history and evolution milestones.

### B. The Scout (On-chain Scanner)
*   **Role:** Data Acquisition.
*   **Logic:** Monitors the Solana RPC/DEX APIs for:
    *   New token mints.
    *   Liquidity pool creations.
    *   Significant volume spikes (Pump.fun migrations, etc.).
*   **Output:** Feeds "Hot Leads" to the Lead Agent.

### C. The Oracle (Sentiment Analysis)
*   **Role:** Market Hype Verification.
*   **Logic:** Uses tools to scrape:
    *   X/Twitter (searching for token tickers).
    *   Telegram (monitoring "Alpha" channels).
*   **Output:** Provides a "Hype Score" for candidate tokens.

### D. The Sentinel (Risk & Security)
*   **Role:** Rug-Check & Safety.
*   **Logic:** Analyzes token contracts:
    *   Is liquidity locked?
    *   Is ownership renounced?
    *   Are there "honey pot" functions?
*   **Output:** A "Safety Grade" (A-F).

### E. The Executioner (The Trader)
*   **Role:** Transaction Execution.
*   **Logic:** Interface with Jupiter/Raydium via MCP tools.
    *   Handles $10 initial limit.
    *   Manages Slippage.
    *   Sets automated Stop-Loss and Take-Profit.

## 3. The "Demon Pet" (Buddy) Interface

The Buddy system from Claude Code is repurposed as the machine's "Soul".

### Stat Mapping to Trading Behavior:
| Stat | Trading Impact |
| :--- | :--- |
| **CHAOS** | **Risk Tolerance.** High Chaos = "Sniper" (buys within seconds of launch). Low Chaos = "Trend Follower". |
| **WISDOM** | **Filter Sensitivity.** High Wisdom = Requires Safety Grade 'A' and high Hype Score. Low Wisdom = "Degenerate Apeing". |
| **SNARK** | **Communication Style.** Affects the tone of the 24/7 logs and reports. |

### Evolution Milestones:
1.  **The Imp ($10 - $100):** Basic ASCII sprite. Nervous/Aggressive.
2.  **The Fiend ($100 - $1k):** Growing horns. More confident.
3.  **The Demon ($1k - $10k):** Large wings. Strategic and cold.
4.  **The Overlord ($10k - $100k):** Ascended form. Master of the market.

## 4. Technical Stack

*   **Runtime:** Bun (for speed and TypeScript/JSX support).
*   **UI:** React + Ink (Terminal Dashboard).
*   **Orchestration:** Claude Code `AgentTool` & `InProcessTeammateTask` logic.
*   **Execution Engine:** NoFx `StrategyEngine` (Prompt building with indicators).
*   **Payments:** x402 (Base/USDC) for model access without API keys.
*   **Hosting:** Persistence via Claude Code `Daemon` mode.

## 5. Risk Management Rules (Hardcoded)
1.  **Initial Max Stake:** $10.
2.  **Maximum Slippage:** 10% (for memecoins).
3.  **Automatic Stop-Loss:** -20% (Trailing).
4.  **Sentinel Veto:** If Sentinel Grade is 'F', trade is blocked regardless of Lead's Chaos level.

## 6. Implementation Plan
> **NOTE:** Current implementation is in **SIMULATION / PAPER TRADING** mode. All tools are mocks and do not perform real-world on-chain transactions yet.

1.  **Stage 1: The Core.** Port the Swarm/Tool system to a standalone environment. [COMPLETED]
2.  **Stage 2: The Tools.** Build the Solana Scanner and Swapper tools (Simulation mocks). [COMPLETED]
3.  **Stage 3: The Pet.** Implement the stat-driven personality and evolution.
4.  **Stage 4: Paper Training.** Run the swarm with simulated $10 on real-time data.
5.  **Stage 5: Live Handoff.** Connect the live wallet for the $10 -> $100k run.
