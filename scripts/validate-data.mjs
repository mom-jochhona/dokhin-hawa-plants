import { pits } from "../demo/js/data.js";
import { STATUS } from "../demo/js/data.js";

const validStatuses = Object.values(STATUS);
const errors = [];

function check(condition, message) {
  if (!condition) errors.push(message);
}

check(pits.length === 152, `Expected 152 pits, found ${pits.length}`);

const ids = new Set();

for (const pit of pits) {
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
  pits.filter((pit) => pit.status === STATUS.EMPTY).length === 8,
  "Expected exactly 8 empty pits",
);

check(
  pits.filter((pit) => pit.status === STATUS.WEAK).length === 6,
  "Expected exactly 6 weak pits",
);

if (errors.length) {
  console.error(`Validation failed with ${errors.length} error(s):`);
  errors.forEach((error) => console.error(`- ${error}`));
  process.exitCode = 1;
} else {
  console.log(`Validated ${pits.length} pits successfully.`);
  console.log(`Statuses: ${validStatuses.join(", ")}`);
}
