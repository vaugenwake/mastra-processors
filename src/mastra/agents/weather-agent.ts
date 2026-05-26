import { Agent } from '@mastra/core/agent';
import { Memory } from '@mastra/memory';
import { weatherTool } from '../tools/weather-tool';
import { hasToolCall, stepCountIs } from 'ai';
import { BatchPartsProcessor } from '@mastra/core/processors';

export const weatherAgent = new Agent({
  id: 'weather-agent',
  name: 'Weather Agent',
  instructions: `You are an agent that follows the users instructions.`,
  model: 'openai/gpt-5.4-nano',
  defaultOptions: {
    stopWhen: [hasToolCall('weatherTool'), stepCountIs(3)]
  },
  outputProcessors: [new BatchPartsProcessor({batchSize: 10})],
  tools: { weatherTool },
  memory: new Memory(),
});
