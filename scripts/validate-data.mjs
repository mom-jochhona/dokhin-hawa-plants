import { pathToFileURL } from "node:url";
import { pits, PLANT_TYPES, STATUS } from "../demo/js/data.js";

const validStatuses = Object.values(STATUS);
const validTypes = Object.values(PLANT_TYPES);

export function validateData(sourcePits) {
  const errors = [];

  function check(condition, message) {
    if (!condition) errors.push(message);
  }

  check(
    sourcePits.length === 152,
    `Expected 152 pits, found ${sourcePits.length}`,
  );

  const ids = new Set();

  for (const pit of sourcePits) {
    const label = pit.id ?? "(unknown id)";

    check(Boolean(pit.id), `${label}: missing id`);
    check(!ids.has(pit.id), `${label}: duplicate id`);
    ids.add(pit.id);

    check(
      pit.coordinates && typeof pit.coordinates === "object",
      `${label}: missing or invalid coordinates`,
    );

    check(
      validStatuses.includes(pit.status),
      `${label}: invalid status "${pit.status}"`,
    );

    check(
      validTypes.includes(pit.type),
      `${label}: invalid type "${pit.type}"`,
    );

    check(
      pit.location &&
        typeof pit.location.section === "string" &&
        Number.isInteger(pit.location.position),
      `${label}: invalid location`,
    );

    if (pit.status === STATUS.EMPTY) {
      check(!("name" in pit), `${label}: empty pit should not have a name`);
    } else {
      check(
        pit.name &&
          typeof pit.name.common === "string" &&
          typeof pit.name.scientific === "string",
        `${label}: missing or invalid name`,
      );
    }

    if ("remark" in pit) {
      check(
        pit.remark &&
          typeof pit.remark === "object" &&
          typeof pit.remark.title === "string" &&
          typeof pit.remark.titleColor === "string" &&
          typeof pit.remark.text === "string",
        `${label}: invalid remark`,
      );
    }

    check(!("section" in pit), `${label}: legacy section field`);
    check(!("position" in pit), `${label}: legacy position field`);
    check(!("remarks" in pit), `${label}: legacy remarks field`);

    if (pit.overrides) {
      check(
        Object.keys(pit.overrides).every((key) =>
          ["fill", "stroke"].includes(key),
        ),
        `${label}: unexpected override property`,
      );

      check(
        Object.keys(pit.overrides).length > 0,
        `${label}: empty overrides object`,
      );
    }
  }

  check(
    sourcePits.filter((pit) => pit.status === STATUS.EMPTY).length === 8,
    "Expected exactly 8 empty pits",
  );

  check(
    sourcePits.filter((pit) => pit.status === STATUS.WEAK).length === 4,
    "Expected exactly 4 weak pits",
  );

  return errors;
}

function runValidation() {
  const errors = validateData(pits);

  if (errors.length) {
    console.error(`Validation failed with ${errors.length} error(s):`);
    errors.forEach((error) => console.error(`- ${error}`));
    process.exitCode = 1;
    return;
  }

  console.log(`Validated ${pits.length} pits successfully.`);
  console.log(`Statuses: ${validStatuses.join(", ")}`);
  console.log(`Plant types: ${validTypes.join(", ")}`);
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  runValidation();
}
