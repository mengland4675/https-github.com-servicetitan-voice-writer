import { defineAgent } from "@grok/agent-sdk";

export default defineAgent({
  // ServiceTitan's admin settings block grok-4.7. Composer is the
  // documented Cursor model that still runs under that block.
  model: "composer-2.5",
});
