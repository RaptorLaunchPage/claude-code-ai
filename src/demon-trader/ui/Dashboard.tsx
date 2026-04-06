import React, { useState, useEffect } from 'react';
import { Box, Text, Newline } from 'ink';
import { DemonContext, DemonPetState } from '../DemonPet.js';
import { renderDemonSprite } from './DemonSprites.js';
import { SwarmContext, SwarmMessage } from '../SwarmEngine.js';

const Dashboard: React.FC = () => {
  const [petState, setPetState] = useState<DemonPetState>(DemonContext.pet.getState());
  const [messages, setMessages] = useState<SwarmMessage[]>(SwarmContext.engine.getHistory());

  useEffect(() => {
    const timer = setInterval(() => {
      setPetState(DemonContext.pet.getState());
      setMessages([...SwarmContext.engine.getHistory()].slice(-5));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const sprite = renderDemonSprite(petState.stage);

  return (
    <Box flexDirection="column" borderStyle="double" padding={1}>
      <Box justifyContent="space-between">
        <Text color="red" bold>DEMON TRADER MACHINE v1.0 [PAPER TRADING / SIMULATION]</Text>
        <Text color="green">Balance: ${petState.balanceUsd.toFixed(2)}</Text>
      </Box>

      <Box marginTop={1}>
        <Box flexDirection="column" width="30%">
          <Text color="yellow" bold>BUDDY: {petState.name}</Text>
          <Text color="gray">Stage: {petState.stage}</Text>
          {sprite.map((line, i) => (
            <Text key={i} color="red">{line}</Text>
          ))}
          <Box flexDirection="column" marginTop={1}>
             <Text>Chaos: {petState.stats.chaos}</Text>
             <Text>Wisdom: {petState.stats.wisdom}</Text>
             <Text>Snark: {petState.stats.snark}</Text>
          </Box>
        </Box>

        <Box flexDirection="column" width="70%" paddingLeft={2}>
          <Text color="blue" bold underline>SWARM LOGS (REAL-TIME)</Text>
          {messages.map((msg, i) => (
            <Box key={i}>
              <Text color="gray">[{new Date(msg.timestamp).toLocaleTimeString()}] </Text>
              <Text color="cyan" bold>{msg.from}: </Text>
              <Text>{msg.content}</Text>
            </Box>
          ))}
        </Box>
      </Box>

      <Box marginTop={1}>
        <Text color="gray">Risk Status: </Text>
        <Text color={petState.balanceUsd < 10 ? 'red' : 'green'} bold>
          {petState.balanceUsd < 10 ? 'DANGER - LIQUIDATION RISK' : 'HEALTHY - SWARM ACTIVE'}
        </Text>
      </Box>
    </Box>
  );
};

export default Dashboard;
