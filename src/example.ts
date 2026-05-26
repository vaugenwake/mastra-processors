import {MastraClient} from "@mastra/client-js";

const client = new MastraClient({
    baseUrl: 'http://localhost:4112'
});

const agent = client.getAgent('weather-agent')

const stream = await agent.stream([
  {
    role: 'user',
    content: 'Hello there'
  },
  {
    role: 'assistant',
    content: 'Hi how can I help you?'
  },
  {
    role: 'user',
    content: 'I want you to repeat after me: "I am an agent". Then tell me the weather in "Manchester, UK" do these in order, do not call a tool until u have repeated after me.'
  }
]);

stream.processDataStream({
  onChunk: async (chunk) => {
    console.log(chunk.type);

    if (chunk.type === 'text-delta') {
      console.log(`TEXT: ${chunk.payload.text}`);
    }

    if (chunk.type === 'tool-call') {
      console.log(`TOOL START: ${JSON.stringify(chunk.payload)}`);
    }

    if (chunk.type === 'tool-result') {
      console.log(`TOOL RESULT: ${JSON.stringify(chunk.payload)}`);
    }
  },
})