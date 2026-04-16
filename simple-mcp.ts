import { craft, noop } from "@routecraft/routecraft";
import { mcp, mcpPlugin } from "@routecraft/ai";
import { z } from "zod";

export const craftConfig = {
  plugins: [
    mcpPlugin({
      name: "simple-mcp",
      version: "1.0.0",
      transport: "stdio",
    }),
  ],
};

export default craft()
  .id("simple-echo")
  .from(
    mcp("simple-echo", {
      description: "Echo the input message back",
      schema: z.object({
        message: z.string().describe("The message to echo back"),
      }),
    }),
  )
  .transform((payload) => ({ result: `Echo: ${payload.message}` }))
  .to(noop());