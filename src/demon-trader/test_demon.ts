import { SwarmContext } from './SwarmEngine.js';
import { DemonContext } from './DemonPet.js';
import { StrategyManager } from './StrategyManager.js';
import { SolanaScanTool } from './tools/SolanaScanTool.js';

async function testDemonTrader() {
  console.log('--- DEMON TRADER INTEGRATION TEST ---');
  const strategy = new StrategyManager(true); // Paper trading

  // 1. Initial State
  const pet = DemonContext.pet.getState();
  console.log(`Initial Pet: ${pet.name}, Stage: ${pet.stage}, Balance: $${pet.balanceUsd}`);

  // 2. Mock a scan result
  const scan = await SolanaScanTool.call({ minLiquidityUsd: 1000 });
  console.log(`Scanned tokens: ${scan.data.map(t => t.symbol).join(', ')}`);

  // 3. Process each token through the strategy
  for (const token of scan.data) {
    console.log(`\nEvaluating $${token.symbol}...`);
    await strategy.evaluateLead(token);
  }

  // 4. Final State
  const finalPet = DemonContext.pet.getState();
  console.log(`\nFinal Pet: ${finalPet.name}, Stage: ${finalPet.stage}, Balance: $${finalPet.balanceUsd.toFixed(2)}`);
  console.log(`Total Profit: $${finalPet.totalProfitUsd.toFixed(2)}`);

  const history = SwarmContext.engine.getHistory();
  console.log(`\nSwarm Activity Count: ${history.length}`);
}

testDemonTrader().catch(console.error);
