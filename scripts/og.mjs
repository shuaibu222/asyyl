// Makes public/og.png, the share image, in the site's look: grey, a very big black title
// (the home page title) in Barlow Condensed, a 3px black line, and the logo in a white box.
// Letters are drawn as shapes with opentype.js, so the image looks the same on every computer.
import sharp from "sharp";
import opentype from "opentype.js";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const homeSource = await readFile(new URL("../content/home.ts", import.meta.url), "utf8");
const headlineMatch = homeSource.match(/hero:\s*\{[\s\S]*?headline:\s*"([^"]+)"/);
if (!headlineMatch) throw new Error("Could not read the home hero headline");

const font = opentype.parse((await readFile(new URL("../assets/fonts/BarlowCondensed-Bold.ttf", import.meta.url))).buffer);
const text = (value, x, baseline, size) => font.getPath(value, x, baseline, size).toPathData(1);

// One word per line: the titles are 1 to 3 words.
const size = 190;
const words = headlineMatch[1].split(" ");
const title = words.map((word, index) => text(word, 66, 210 + index * 172, size)).join(" ");

const mark = (await readFile(new URL("../public/brand/asyyl-mark.svg", import.meta.url), "utf8"))
  .match(/<path[^>]*\/>/g)
  .join("")
  .replaceAll("#111318", "#111111");

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#d9d9d9"/>
  <path d="${title}" fill="#111111"/>
  <rect x="72" y="486" width="1056" height="3" fill="#111111"/>
  <rect x="72" y="518" width="220" height="72" fill="#ffffff"/>
  <g transform="translate(94 531) scale(0.575)">${mark}</g>
  <path d="${text("Asyyl", 156, 568, 40)}" fill="#111111"/>
</svg>`;

const outputPath = fileURLToPath(new URL("../public/og.png", import.meta.url));
await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(outputPath);

const metadata = await sharp(outputPath).metadata();
if (metadata.width !== 1200 || metadata.height !== 630) throw new Error("OG image dimensions are incorrect");
console.log(`Generated public/og.png (${metadata.width}x${metadata.height})`);
