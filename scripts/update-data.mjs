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

  const enumReferences = new Map();
  function enumReference(enumName, values, value) {
    const entry = Object.entries(values).find(
      ([, enumValue]) => enumValue === value,
    );
    if (!entry) {
      throw new Error(`Unknown ${enumName} value "${value}"`);
    }

    const [key] = entry;
    const marker = `__ENUM_REFERENCE_${enumName}_${key}__`;
    enumReferences.set(JSON.stringify(marker), `${enumName}.${key}`);
    return marker;
  }

  const serializablePits = normalizedPits.map((pit) => ({
    ...pit,
    status: enumReference("STATUS", STATUS, pit.status),
    type: enumReference("PLANT_TYPES", PLANT_TYPES, pit.type),
    purposes: pit.purposes.map((purpose) =>
      enumReference("PLANT_PURPOSES", PLANT_PURPOSES, purpose),
    ),
  }));

  let serializedPits = JSON.stringify(serializablePits, null, 2);
  for (const [marker, reference] of enumReferences) {
    serializedPits = serializedPits.replaceAll(marker, reference);
  }

  return `${exports}\nexport const pits = ${serializedPits};\n`;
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
