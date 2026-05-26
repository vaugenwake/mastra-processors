# Mastra Processors bug

## Outline

### Problem
When using a `BatchPartsProcessor` in combination with a `stopWhen` condition on an Agent it has been observed that if the stop condition stops the agent on a "non-text" part the final queued part is not returned in the stream.

## Running

**Broken example:**
```BASH
git clone https://github.com/vaugenwake/mastra-processors.git
cd mastra-processors
pnpm install
pnpm dev
# In a seporate terminal
pnpm test
```

**Working example:**
- Remove the `BatchPartsProcessor` - Tool result is returned as expected