import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = `Kitchen Perfumery: Inspired-by La Vie Est Belle (50.00 g)
You need: precision scale, glass bottle, spray bottle.
Top: blackcurrant oil 0.60 g, pear oil 0.90 g
Heart: iris/orris oil 0.80 g, jasmine absolute 1.20 g, orange blossom oil 0.70 g
Base: praline accord 1.80 g, vanilla oil 2.50 g, patchouli oil 0.60 g, tonka oil 0.90 g
Perfumer's alcohol 40.00 g
Total: 50.00 g (10.00 g scent oils + 40.00 g alcohol)
1. Weigh oils into the bottle, taring between each; swirl 1 minute.
2. Add the alcohol, cap, and shake gently for 30 seconds.
3. Label and date it. Macerate in a dark cupboard 14 days, shaking daily, then rest 2 days.
4. Pour into the spray bottle; spray lightly.
Safety: Patch-test on your inner elbow and wait 24 hours before wearing; stop if irritation occurs.
`;

if (text.length > 800) {
  throw new Error(`Entry too long: ${text.length} characters (max 800)`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`${text.length} characters`);
