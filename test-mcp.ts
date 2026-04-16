import { craft, log, noop } from "@routecraft/routecraft";
import { mcp } from "@routecraft/ai";
import { z } from "zod";

export const craftConfig = {
  plugins: [
    mcpPlugin({
      name: "test-mcp",
      version: "1.0.0",
      transport: "stdio",
    }),
  ],
};

import { mcpPlugin } from "@routecraft/ai";

export default craft()
  .id("test-echo")
  .from(
    mcp("test-echo", {
      description: "Echo the input message",
      schema: z.object({
        message: z.string().describe("The message to echo"),
      }),
    }),
  )
  .transform((payload) => ({ result: `Echo: ${payload.message}` }))
  .to(noop());