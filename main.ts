import { mkdirSync, writeFileSync } from "node:fs";

const text = `1. Turn off the heat and don't stir; stirring mashes grains and spreads the burnt taste.
2. Slide a spoon edge under the top rice, lift it into a clean bowl, stop above the scorched base.
3. Lay a dry towel over the pot, set the lid on, steam 5 minutes to draw out the smell.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
