import { SwarmContext } from './SwarmEngine.js';
import { StrategyManager } from './StrategyManager.js';
import { SolanaScanTool } from './tools/SolanaScanTool.js';

export class DaemonManager {
  private isRunning: boolean = false;
  private intervalId?: NodeJS.Timeout;
  private tickRateMs: number = 60000; // 1 minute per tick
  private strategy: StrategyManager;

  constructor(tickRateMs?: number, isPaperTrading: boolean = true) {
    if (tickRateMs) this.tickRateMs = tickRateMs;
    this.strategy = new StrategyManager(isPaperTrading);
  }

  public async start() {
    if (this.isRunning) return;
    this.isRunning = true;
    console.log('[Daemon] Starting Demon Trader Machine...');

    // Initial Tick
    await this.tick();

    // Set interval for continuous background work
    this.intervalId = setInterval(async () => {
      await this.tick();
    }, this.tickRateMs);
  }

  private async tick() {
    console.log(`[Daemon] Tick: ${new Date().toISOString()}`);

    // 1. Scout Scanning
    await SwarmContext.engine.dispatch('Scout', 'Lead', 'Scanning for new Solana memecoin mints and liquidity spikes...');
    const scanResult = await SolanaScanTool.call({ minLiquidityUsd: 1000 });

    // 2. Coordinate with Lead Agent & Strategy
    if (scanResult.status === 'success' && scanResult.data.length > 0) {
      for (const token of scanResult.data) {
        await this.strategy.evaluateLead(token);
      }
    } else {
      await SwarmContext.engine.dispatch('Lead', 'All', 'No significant opportunities found this tick. Sleeping.');
    }
  }

  public stop() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
    this.isRunning = false;
    console.log('[Daemon] Stopping Demon Trader Machine...');
  }
}
