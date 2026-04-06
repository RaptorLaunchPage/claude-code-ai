import { SwarmContext } from './SwarmEngine.js';
import { DemonContext } from './DemonPet.js';
import { SolanaScanTool } from './tools/SolanaScanTool.js';
import { JupiterSwapTool } from './tools/JupiterSwapTool.js';
import { SentimentScraperTool } from './tools/SentimentScraperTool.js';
import { SentinelAuditTool } from './tools/SentinelAuditTool.js';

export class StrategyManager {
  private isPaperTrading: boolean = true;

  constructor(isPaperTrading: boolean = true) {
    this.isPaperTrading = isPaperTrading;
  }

  public async evaluateLead(token: any) {
    const pet = DemonContext.pet.getState();
    const { chaos, wisdom } = pet.stats;

    // 1. Sentinel Audit (Hard Veto)
    const audit = await SentinelAuditTool.call({ mintAddress: token.mintAddress });
    if (audit.data.grade === 'F') {
      await SwarmContext.engine.dispatch('Sentinel', 'Lead', `VETO: ${token.symbol} is a high rug risk (Grade F). Skipping.`);
      return;
    }

    // 2. Wisdom-based Filter
    const sentiment = await SentimentScraperTool.call({ ticker: token.symbol });
    const minHype = (100 - wisdom) / 10; // High wisdom requires higher hype score
    if (sentiment.data.hypeScore < minHype) {
       await SwarmContext.engine.dispatch('Oracle', 'Lead', `${token.symbol} has insufficient hype (${sentiment.data.hypeScore.toFixed(2)} < ${minHype.toFixed(2)}).`);
       return;
    }

    // 3. Chaos-based Sniper Decision
    const isNew = (Date.now() - token.timestamp) < 300000; // Under 5 minutes
    if (isNew && chaos < 50) {
       await SwarmContext.engine.dispatch('Lead', 'Scout', `${token.symbol} is too new/risky for current Chaos level (${chaos}). Passing.`);
       return;
    }

    // 4. Execution
    await SwarmContext.engine.dispatch('Lead', 'Executioner', `BUY SIGNAL: ${token.symbol} (Grade: ${audit.data.grade}, Hype: ${sentiment.data.hypeScore.toFixed(2)}). Target Profit: 50%.`);

    const tradeResult = await JupiterSwapTool.call({
      inputMint: 'SOL',
      outputMint: token.mintAddress,
      amountUsd: pet.balanceUsd * 0.5, // Trade 50% of current balance
      slippagePct: chaos / 10, // Higher chaos = higher slippage tolerance
    });

    if (tradeResult.status === 'success') {
      await SwarmContext.engine.dispatch('Executioner', 'Lead', `TRADE SUCCESSFUL: ${token.symbol} at ${tradeResult.data.explorerUrl}`);

      // Simulate profit for paper trading/demo
      const profitFactor = 0.8 + (Math.random() * 0.6); // -20% to +40%
      const newBalance = pet.balanceUsd * profitFactor;
      DemonContext.pet.updateBalance(newBalance);
    }
  }
}
