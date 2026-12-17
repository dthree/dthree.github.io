// Draws the image the generator itself shares with (src/before-ai/app/og.png): node tools/default-preview.mjs
// An example card, not anyone's, with a mix of fields so more people see theirs.
import { writeFileSync } from "node:fs";
import { readCard, renderCard } from "../server/before-ai.mjs";

const card = readCard(new URLSearchParams({
  n: "You", r: "0", f: "r", gh: "17287d", so: "18981.14.70.104", npm: "17300000000", lc: "483d", dr: "12400", wpm: "125",
  g: "OHgrQAF0WxVISZ0sY4eIpigAADoqE6oMrE6lnByBKF54gqMcV1ZwSFUAFU8EUkh7nT5WFJ-RWJ0zelJckABOFDhYglF2qAKjJ6VQPiYnoEstSKqEE50DXGyIWhRIA5wkCEgMMis2AEqXB4UHVQEzfhaZJQNySQYBYRJ0cQ",
}));
writeFileSync(new URL("../src/before-ai/app/og.png", import.meta.url), await renderCard(card));
