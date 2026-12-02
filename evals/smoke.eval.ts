import { defineEval, includes } from "@grok/agent-sdk/evals";

export default defineEval({
  tags: ["smoke"],
  description: "A ServiceTitan draft and a rewrite both return the piece.",
  cases: [
    {
      id: "draft",
      description: "A draft request returns the piece, not a lecture.",
      async test(t) {
        await t.send(
          "Draft a short email to an HVAC shop owner. Tell them their membership renewal report is ready in ServiceTitan.",
        );
        t.succeeded();
        t.check(t.reply, includes(/membership/i));
      },
    },
    {
      id: "rewrite",
      description: "A rewrite keeps the date and the decision.",
      async test(t) {
        await t.send(
          [
            "Rewrite this in our writer's voice. Keep the facts.",
            "",
            "Hey we are moving the pricebook update to March 3. Techs should not edit prices before then.",
          ].join("\n"),
        );
        t.succeeded();
        t.check(t.reply, includes(/March 3/));
        t.check(t.reply, includes(/price/i));
      },
    },
  ],
});
