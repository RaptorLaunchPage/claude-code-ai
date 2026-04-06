import { randomUUID } from 'crypto';
import { z } from 'zod';

export type AgentRole = 'Lead' | 'Scout' | 'Oracle' | 'Sentinel' | 'Executioner';

export interface SwarmMessage {
  id: string;
  from: AgentRole;
  to: AgentRole | 'All';
  content: string;
  timestamp: number;
  metadata?: Record<string, any>;
}

export interface AgentState {
  role: AgentRole;
  status: 'idle' | 'working' | 'error';
  lastAction?: string;
}

export class SwarmEngine {
  private agents: Map<AgentRole, AgentState> = new Map();
  private messageHistory: SwarmMessage[] = [];

  constructor() {
    this.initializeSwarm();
  }

  private initializeSwarm() {
    const roles: AgentRole[] = ['Lead', 'Scout', 'Oracle', 'Sentinel', 'Executioner'];
    roles.forEach(role => {
      this.agents.set(role, { role, status: 'idle' });
    });
  }

  public async dispatch(from: AgentRole, to: AgentRole | 'All', content: string, metadata?: Record<string, any>) {
    const message: SwarmMessage = {
      id: randomUUID(),
      from,
      to,
      content,
      timestamp: Date.now(),
      metadata,
    };
    this.messageHistory.push(message);
    console.log(`[Swarm] ${from} -> ${to}: ${content.substring(0, 100)}${content.length > 100 ? '...' : ''}`);
    return message;
  }

  public getAgentState(role: AgentRole): AgentState | undefined {
    return this.agents.get(role);
  }

  public updateAgentState(role: AgentRole, update: Partial<AgentState>) {
    const current = this.agents.get(role);
    if (current) {
      this.agents.set(role, { ...current, ...update });
    }
  }

  public getHistory() {
    return this.messageHistory;
  }
}

export const SwarmContext = {
  engine: new SwarmEngine(),
};
