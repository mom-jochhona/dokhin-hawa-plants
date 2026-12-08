import { URL, pathToFileURL } from "node:url";
import { writeFile } from "node:fs/promises";
import { pits } from "../demo/js/data.js";
import { plantTypes } from "./plant-types.js";

const statusDefinitions = `export const STATUS = {
  HEALTHY: "healthy",
  WEAK: "weak",
  EMPTY: "empty",
};

export const STATUS_STYLES = {
  [STATUS.HEALTHY]: { fill: "#32b900", stroke: "#17212b" },
  [STATUS.WEAK]: { fill: "#ff0000", stroke: "#17212b" },
  [STATUS.EMPTY]: { fill: "#ffffff", stroke: "#17212b" },
};

export const PLANT_TYPES = {
  BIG_TREE: "Big Tree",
  MEDIUM_TREE: "Medium Tree",
  SMALL_TREE: "Small Tree",
  SHRUB: "Shrub",
  HERB: "Herb",
  GROUND_COVER: "Ground Cover",
  CLIMBER: "Climber",
  ROOT_LAYER: "Root Layer",
  TALL_GRASS: "Tall Grass",
  PALM: "Palm",
  UNKNOWN: "Unknown",
};

`;

const comment = `
// Plant data schema:
//
// pits: [
//   {
//     id: 'R1-1',
//     plantationDate: '20261123',
//     status: STATUS.HEALTHY,
//     type: PLANT_TYPES.BIG_TREE,
//     location: {
//       section: 'R1',
//       position: 1
//     },
//     name: {
//       common: 'Common Name',
//       scientific: 'Scientific Name'
//     },
//     coordinates: { x: 100, y: 200 },
//     photos: ['photo1.jpg', 'photo2.jpg'],
//     overrides: {
//       fill: '#ffb000',
//       stroke: '#ff0000'
//     },
//     remark: {
//       title: 'Remark Title',
//       titleColor: '#ff0000',
//       text: 'This is a remark about the pit.'
//     },
//     observation: {
//       '20261123': 'New shoots appeared.'
//     }
//   }
// ]
//
// Notes:
// - status is one of STATUS.HEALTHY, STATUS.WEAK, or STATUS.EMPTY.
// - Empty pits do not have a name.
// - overrides is optional and can contain fill, stroke, or both.
// - remark and observation are optional.
//`;

export function generateData(sourcePits) {
  const normalizedPits = sourcePits.map((pit) => {
    const type = plantTypes[pit.id];
    if (!type) throw new Error(`Missing plant type for pit "${pit.id}"`);
    return {
      ...pit,
      plantationDate: pit.plantationDate ?? "",
      observation: pit.observation ?? {},
      type,
    };
  });

  return `${statusDefinitions}${comment}
 
export const pits = ${JSON.stringify(normalizedPits, null, 2)
    .replaceAll('"status": "healthy"', '"status": STATUS.HEALTHY')
    .replaceAll('"status": "weak"', '"status": STATUS.WEAK')
    .replaceAll('"status": "empty"', '"status": STATUS.EMPTY')
    .replaceAll('"type": "Big Tree"', '"type": PLANT_TYPES.BIG_TREE')
    .replaceAll('"type": "Medium Tree"', '"type": PLANT_TYPES.MEDIUM_TREE')
    .replaceAll('"type": "Small Tree"', '"type": PLANT_TYPES.SMALL_TREE')
    .replaceAll('"type": "Shrub"', '"type": PLANT_TYPES.SHRUB')
    .replaceAll('"type": "Herb"', '"type": PLANT_TYPES.HERB')
    .replaceAll('"type": "Ground Cover"', '"type": PLANT_TYPES.GROUND_COVER')
    .replaceAll('"type": "Climber"', '"type": PLANT_TYPES.CLIMBER')
    .replaceAll('"type": "Root Layer"', '"type": PLANT_TYPES.ROOT_LAYER')
    .replaceAll('"type": "Tall Grass"', '"type": PLANT_TYPES.TALL_GRASS')
    .replaceAll('"type": "Palm"', '"type": PLANT_TYPES.PALM')
    .replaceAll('"type": "Unknown"', '"type": PLANT_TYPES.UNKNOWN')};
`;
}

export async function writeData(sourcePits, outputUrl) {
  await writeFile(outputUrl, generateData(sourcePits), "utf-8");
}

export async function updateSchema() {
  await writeData(pits, new URL("../demo/js/data.js", import.meta.url));
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  await updateSchema();
}
