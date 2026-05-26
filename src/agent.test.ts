import { MastraClient, RequestContext } from "@mastra/client-js";
import { BatchPartsProcessor } from "@mastra/core/processors";
import { ChunkType } from "@mastra/core/workflows";
import { afterAll, beforeAll, expect, test } from "vitest";

const agentId = "weather-agent";

const messages = [
  {
    role: "user",
    content: "Hello there",
  },
  {
    role: "assistant",
    content: "Hi how can I help you?",
  },
  {
    role: "user",
    content:
      'I want you to repeat after me: "I am an agent". Then tell me the weather in "Manchester, UK" do these in order, do not call a tool until u have repeated after me.',
  },
];

let client: MastraClient;

beforeAll(() => {
  client = new MastraClient({
    baseUrl: "http://localhost:4112",
  });
});

test("agent stream included tool output without batch processor", async () => {
  const chunks: ChunkType[] = [];

  const agent = client.getAgent(agentId);

  const stream = await agent.stream(messages);

  await stream.processDataStream({
    onChunk: async (chunk) => {
      chunks.push(chunk);
    },
  });

  expect(chunks.length).toBeGreaterThan(0)

  const hasToolResult = chunks.some(chunk => chunk.type === 'tool-result');

  expect(hasToolResult).toBeTruthy()
});
