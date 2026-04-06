export type DemonEvolutionStage = 'The Imp' | 'The Fiend' | 'The Demon' | 'The Overlord';

export interface DemonStats {
  chaos: number;   // 0-100: Risk tolerance (sniping newer tokens)
  wisdom: number;  // 0-100: Filter sensitivity (hype score requirements)
  snark: number;   // 0-100: Personality/tone
}

export interface DemonPetState {
  name: string;
  stage: DemonEvolutionStage;
  balanceUsd: number;
  stats: DemonStats;
  totalProfitUsd: number;
  numTrades: number;
}

export class DemonPet {
  private state: DemonPetState;

  constructor(name: string = 'Abyssal Swarm') {
    this.state = {
      name,
      stage: 'The Imp',
      balanceUsd: 10,
      stats: { chaos: 50, wisdom: 50, snark: 50 },
      totalProfitUsd: 0,
      numTrades: 0,
    };
  }

  public getState(): DemonPetState {
    return { ...this.state };
  }

  public updateBalance(newBalance: number) {
    const profit = newBalance - this.state.balanceUsd;
    this.state.totalProfitUsd += profit;
    this.state.balanceUsd = newBalance;
    this.state.numTrades += 1;
    this.evolve();
  }

  private evolve() {
    const balance = this.state.balanceUsd;
    let oldStage = this.state.stage;

    if (balance >= 10000) {
      this.state.stage = 'The Overlord';
      this.state.stats.wisdom = Math.min(100, this.state.stats.wisdom + 5);
    } else if (balance >= 1000) {
      this.state.stage = 'The Demon';
      this.state.stats.chaos = Math.max(10, this.state.stats.chaos - 5);
    } else if (balance >= 100) {
      this.state.stage = 'The Fiend';
    }

    if (oldStage !== this.state.stage) {
      console.log(`[Evolution] ${this.state.name} has evolved from ${oldStage} to ${this.state.stage}!`);
    }
  }

  public setStats(stats: Partial<DemonStats>) {
    this.state.stats = { ...this.state.stats, ...stats };
  }
}

export const DemonContext = {
  pet: new DemonPet(),
};
