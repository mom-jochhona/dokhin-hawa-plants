import { writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { pits } from "../demo/js/data.js";
import { plantTypes } from "./plant-types.js";
import { plantPurposes } from "./plant-purposes.js";
import {
  PLANT_PURPOSES,
  PLANT_TYPES,
  STATUS,
  STATUS_STYLES,
  schema,
} from "./data-schema.js";

function normalizePit(pit) {
  const type = plantTypes[pit.id];
  const purposes = plantPurposes[pit.id];

  if (!type) throw new Error(`Missing plant type for pit "${pit.id}"`);
  if (!Object.hasOwn(plantPurposes, pit.id)) {
    throw new Error(`Missing plant purposes for pit "${pit.id}"`);
  }
  if (!Object.values(PLANT_TYPES).includes(type)) {
    throw new Error(`Unknown plant type "${type}" for pit "${pit.id}"`);
  }

  for (const purpose of purposes) {
    if (!Object.values(PLANT_PURPOSES).includes(purpose)) {
      throw new Error(`Unknown plant purpose "${purpose}" for pit "${pit.id}"`);
    }
  }

  const normalized = { ...pit };
  for (const [field, definition] of Object.entries(schema.fields)) {
    if (
      !Object.hasOwn(normalized, field) &&
      Object.hasOwn(definition, "default")
    ) {
      normalized[field] =
        typeof definition.default === "object"
          ? structuredClone(definition.default)
          : definition.default;
    }
  }

  normalized.type = type;
  normalized.purposes = purposes;
  return normalized;
}

export function generateData(sourcePits) {
  const normalizedPits = sourcePits.map(normalizePit);
  const definitions = [
    ["STATUS", STATUS],
    ["STATUS_STYLES", STATUS_STYLES],
    ["PLANT_TYPES", PLANT_TYPES],
    ["PLANT_PURPOSES", PLANT_PURPOSES],
  ];

  const exports = definitions
    .map(
      ([name, value]) =>
        `export const ${name} = ${JSON.stringify(value, null, 2)};\n`,
    )
    .join("\n");

  return `${exports}\nexport const pits = ${JSON.stringify(normalizedPits, null, 2)};\n`;
}

export async function updateData() {
  await writeFile(
    new URL("../demo/js/data.js", import.meta.url),
    generateData(pits),
    "utf-8",
  );
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  await updateData();
}
