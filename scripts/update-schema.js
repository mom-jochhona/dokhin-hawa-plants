import { writeFile } from "node:fs/promises";
import { pits } from "../js/data.js";

pits.forEach(pit => {
  // Add or update schema fields here.
  pit.plantationDate ??= "";
  pit.observation ??= {};
});

const data = `export const pits = ${JSON.stringify(pits, null, 2)};\n`;

await writeFile(new URL("../js/data.js", import.meta.url), data);
