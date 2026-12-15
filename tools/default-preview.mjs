// Draws the image the generator itself shares with (src/before-ai/app/og.png): node tools/default-preview.mjs
// An example card, not anyone's: a mix of fields so more people see theirs, and a way in where the address goes.
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { W, H, paint, still } from "../src/before-ai/app/art.mjs";
import { decode, titleFor } from "../src/before-ai/app/link.mjs";
import { createSvgSurface } from "../server/svg-surface.mjs";

const at = (path) => fileURLToPath(new URL(path, import.meta.url));
const font = { fontFiles: [at("../server/fonts/Geist-Medium.otf"), at("../server/fonts/Geist-SemiBold.otf")], loadSystemFonts: false, defaultFontFamily: "Geist" };
const card = decode(new URLSearchParams({
  n: "You", gh: "17287d", so: "18981.14.70.104", npm: "17300000000", lc: "483d", dr: "12400", wpm: "125",
  g: "OHgrQAF0WxVISZ0sY4eIpigAADoqE6oMrE6lnByBKF54gqMcV1ZwSFUAFU8EUkh7nT5WFJ-RWJ0zelJckABOFDhYglF2qAKjJ6VQPiYnoEstSKqEE50DXGyIWhRIA5wkCEgMMis2AEqXB4UHVQEzfhaZJQNySQYBYRJ0cQ",
}));

const { surface, png } = createSvgSurface(W, H, font);
const write = surface.fillText;
surface.fillText = (text, x, y) => {
  if (text !== "dthree.me/before-ai") return write(text, x, y);
  surface.save();
  surface.font = "600 27px Geist"; surface.letterSpacing = "-0.3px";
  const say = "Make yours", width = surface.measureText(say).width + 44, left = W - 60 - width, top = 88 - 46 * 0.355 - 27;
  surface.fillStyle = "#f5f5f3"; surface.beginPath(); surface.roundRect(left, top, width, 54, 13); surface.fill();
  surface.fillStyle = "#0c0d0f"; write(say, left + 22, top + 27 + 27 * 0.355);
  surface.restore();
};
paint(surface, still(surface, { ...card, title: titleFor(card.name) }), (path) => path);
writeFileSync(at("../src/before-ai/app/og.png"), await png());
